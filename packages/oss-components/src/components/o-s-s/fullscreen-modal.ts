import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import { focusedElement, isActiveFocusTrap, trapFocus } from '../../utils/private/focus-trap';
import './fullscreen-modal.less';

// Set by the other modals (OSS::Dialog, OSS::ModalDialog...) on their element once displayed.
const DIALOG_SELECTOR = '.show-modal';

export interface OSSFullscreenModalArgs {
  /** Whether the modal is open. The caller controls it: the modal never closes itself. */
  isOpen: boolean;
  /** Called when the user asks to close the modal, with the close button or Escape */
  onClose(): void;
  /** Called once the exit animation is over and the modal is removed from the page */
  onAfterClose?(): void;
}

export interface OSSFullscreenModalSignature {
  Args: OSSFullscreenModalArgs;
  Blocks: {
    /** Content of the header, displayed before the close button */
    header: [];
    /** Main content, scrollable when it is taller than the page */
    content: [];
    /** Content of the footer. The footer is only displayed when this block is passed. */
    footer: [];
  };
  Element: HTMLElement;
}

export default class OSSFullscreenModal extends Component<OSSFullscreenModalSignature> {
  @tracked isMounted: boolean;
  headerId = guidFor(this);
  portalTarget: HTMLElement = (isTesting() && document.getElementById('ember-testing')) || document.body;

  private element: HTMLElement | null = null;
  private releaseFocus?: () => void;
  private releaseDialogFocus?: () => void;
  private dialog: HTMLElement | null = null;
  private dialogsBelow: HTMLElement[] = [];
  // Saved before the modal is rendered, as its content can take the focus while rendering (autofocus).
  private returnFocusTo = focusedElement();
  private dialogObserver = new MutationObserver(() => this.syncDialogFocus());
  private escapePressed = false;
  private closing = false;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(owner: Owner, args: OSSFullscreenModalArgs) {
    super(owner, args);

    assert('[component][OSS::FullscreenModal] The isOpen parameter is mandatory', typeof args.isOpen === 'boolean');
    assert('[component][OSS::FullscreenModal] The onClose function is mandatory', typeof args.onClose === 'function');
    this.isMounted = args.isOpen;
  }

  @action
  handleOpenState(_element: HTMLElement, [isOpen]: [boolean]): void {
    if (isOpen) {
      this.clearCloseTimer();
      this.closing = false;
      if (!this.isMounted) this.returnFocusTo = focusedElement();
      this.isMounted = true;
      if (this.element) this.element.inert = false;
      scheduleOnce('afterRender', this, this.focusModal);
    } else if (this.isMounted) {
      this.closing = true;
      if (this.element) this.element.inert = true;
      scheduleOnce('afterRender', this, this.awaitExit);
    }
  }

  @action
  initializeFullscreen(element: HTMLElement): void {
    this.element = element;
    this.releaseFocus = trapFocus(element, this.returnFocusTo);
    this.dialogsBelow = this.findDialogs();
    this.dialogObserver.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('keydown', this.trackEscape);
    document.addEventListener('keyup', this.closeOnEscape, true);
    this.focusModal();
  }

  @action
  handleAnimationEnd(event: AnimationEvent): void {
    if (event.target === this.element && event.animationName === 'oss-fullscreen-modal-slide-out') this.completeExit();
  }

  @action
  onDestroy(): void {
    document.removeEventListener('keydown', this.trackEscape);
    document.removeEventListener('keyup', this.closeOnEscape, true);
    this.clearCloseTimer();
    this.dialogObserver.disconnect();
    this.releaseDialogFocus?.();
    this.releaseDialogFocus = undefined;
    this.dialog = null;
    this.releaseFocus?.();
    this.element = null;
  }

  private awaitExit(): void {
    if (!this.closing || !this.element) return;
    const style = window.getComputedStyle(this.element);
    const duration = Math.max(...style.animationDuration.split(',').map((value) => parseFloat(value) || 0));
    const delay = Math.max(...style.animationDelay.split(',').map((value) => parseFloat(value) || 0));
    if (style.animationName === 'none' || duration === 0) this.completeExit();
    else this.closeTimer = setTimeout(() => this.completeExit(), (duration + delay) * 1000 + 50);
  }

  private completeExit(): void {
    if (!this.closing || this.args.isOpen) return;
    this.clearCloseTimer();
    this.closing = false;
    this.isMounted = false;
    scheduleOnce('afterRender', this, this.notifyAfterClose);
  }

  private notifyAfterClose(): void {
    if (!this.args.isOpen && !this.isMounted) this.args.onAfterClose?.();
  }

  private clearCloseTimer(): void {
    if (this.closeTimer !== null) clearTimeout(this.closeTimer);
    this.closeTimer = null;
  }

  private focusModal(): void {
    if (!this.args.isOpen || !this.element || this.element.contains(document.activeElement)) return;
    this.element.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-close-button"]')?.focus();
  }

  private findDialogs(): HTMLElement[] {
    return Array.from(document.querySelectorAll<HTMLElement>(DIALOG_SELECTOR));
  }

  // The other modals don't manage focus: hand it to the one opened above this modal, and take it back when it closes.
  private syncDialogFocus(): void {
    if (!this.element || (!this.dialog && !isActiveFocusTrap(this.element))) return;

    let dialog: HTMLElement | null = null;
    const dialogs = this.findDialogs();

    for (let index = dialogs.length - 1; index >= 0; index--) {
      const element = dialogs[index];
      if (element && !this.dialogsBelow.includes(element)) {
        dialog = element;
        break;
      }
    }

    if (dialog === this.dialog) return;

    this.releaseDialogFocus?.();
    this.releaseDialogFocus = undefined;
    this.dialog = dialog;

    if (dialog) {
      this.releaseDialogFocus = trapFocus(dialog);
      if (dialog.contains(document.activeElement)) return;
      dialog.tabIndex = -1;
      dialog.style.outline = 'none';
      dialog.focus({ preventScroll: true });
    } else this.focusModal();
  }

  private trackEscape = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') this.escapePressed = !event.defaultPrevented && this.ownsKeyboardEvent(event);
  };

  // Closes on keyup, like the other modals: on keydown, a confirmation opened by `@onClose` would be dismissed by the
  // release of the same key. The key must also have been pressed in the modal, not in a dropdown or dialog above it.
  // Listens in the capture phase, so that a dialog below this modal doesn't close along with it.
  private closeOnEscape = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape') return;

    const shouldClose = this.escapePressed && this.ownsKeyboardEvent(event);
    this.escapePressed = false;
    if (!shouldClose) return;

    event.stopPropagation();
    this.args.onClose();
  };

  // The browser moves the focus to the body when the focused element is removed from the modal.
  private ownsKeyboardEvent(event: KeyboardEvent): boolean {
    return (
      this.args.isOpen &&
      this.element !== null &&
      isActiveFocusTrap(this.element) &&
      (event.target === document.body || this.element.contains(event.target as Node))
    );
  }
}
