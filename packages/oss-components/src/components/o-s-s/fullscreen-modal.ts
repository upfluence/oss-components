import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import ModalBackground, { disableElement, enableElement } from '../../utils/private/modal-background';
import './fullscreen-modal.less';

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
  private background = this.createBackground();
  private closing = false;

  constructor(owner: Owner, args: OSSFullscreenModalArgs) {
    super(owner, args);

    assert('[component][OSS::FullscreenModal] The isOpen parameter is mandatory', typeof args.isOpen === 'boolean');
    assert('[component][OSS::FullscreenModal] The onClose function is mandatory', typeof args.onClose === 'function');
    this.isMounted = args.isOpen;
  }

  @action
  handleOpenState(_element: HTMLElement, [isOpen]: [boolean]): void {
    if (!isOpen) this.startExit();
    else if (this.isMounted) this.cancelExit();
    else {
      this.background = this.createBackground();
      this.isMounted = true;
    }
  }

  @action
  initializeFullscreen(element: HTMLElement): void {
    this.element = element;
    this.background.disable(element);
    document.addEventListener('keyup', this.closeOnEscape);
    this.focusModal();
  }

  @action
  handleAnimationEnd(event: AnimationEvent): void {
    if (event.target === this.element && event.animationName === 'oss-fullscreen-modal-slide-out') this.completeExit();
  }

  @action
  onDestroy(): void {
    document.removeEventListener('keyup', this.closeOnEscape);
    this.element = null;
    this.closing = false;
    this.background.restore();
  }

  private createBackground(): ModalBackground {
    const page = Array.from(this.portalTarget.children);
    return new ModalBackground(page.filter((element) => !element.querySelector(':scope > .toasts-container')));
  }

  private startExit(): void {
    if (!this.element || this.closing) return;
    this.closing = true;
    disableElement(this.element);
    // `animationend` is never fired when the page disables animations.
    if (this.element.getAnimations().length === 0) this.completeExit();
  }

  private cancelExit(): void {
    if (!this.element || !this.closing) return;
    this.closing = false;
    enableElement(this.element);
    this.focusModal();
  }

  private focusModal(): void {
    if (!this.element || this.element.contains(document.activeElement)) return;
    this.element.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-close-button"]')?.focus();
  }

  private completeExit(): void {
    if (this.args.isOpen) return;
    this.isMounted = false;
    scheduleOnce('afterRender', this, this.notifyAfterClose);
  }

  private notifyAfterClose(): void {
    if (!this.args.isOpen && !this.isMounted) this.args.onAfterClose?.();
  }

  // The browser moves the focus to the body when the focused element is removed from the modal.
  private closeOnEscape = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.args.isOpen || !this.element || this.element.inert) return;
    if (event.target === document.body || this.element.contains(event.target as Node)) this.args.onClose();
  };
}
