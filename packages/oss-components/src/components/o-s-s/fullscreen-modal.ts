import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSFullscreenModalArgs {
  isOpen: boolean;
  onClose: (event: PointerEvent | KeyboardEvent | MouseEvent | Event) => void;
  onAfterClose?: () => void;
}

export default class OSSFullscreenModal extends Component<OSSFullscreenModalArgs> {
  @tracked private exitInProgress = false;

  private element: HTMLElement | null = null;
  private previouslyFocusedElement: HTMLElement | null = null;
  private previousBodyOverflow: string | null = null;
  private previousBodyPaddingRight: string | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private previousIsOpen: boolean;

  constructor(owner: Owner, args: OSSFullscreenModalArgs) {
    super(owner, args);

    assert('[component][OSS::FullscreenModal] The isOpen parameter is mandatory', typeof args.isOpen === 'boolean');
    assert('[component][OSS::FullscreenModal] The onClose function is mandatory', typeof args.onClose === 'function');

    this.previousIsOpen = args.isOpen;
  }

  @action
  initialize(element: HTMLElement): void {
    this.element = element;
    document.addEventListener('keydown', this.handleKeydown);

    if (this.args.isOpen) {
      this.openModal();
    } else {
      this.setModalInert(true);
    }
  }

  @action
  handleOpenState(element: HTMLElement, isOpen: boolean): void {
    this.element = element;

    if (isOpen === this.previousIsOpen) return;

    this.previousIsOpen = isOpen;

    if (isOpen) {
      this.openModal();
    } else {
      this.startExit();
    }
  }

  @action
  closeModal(event: PointerEvent | KeyboardEvent | MouseEvent | Event): void {
    this.args.onClose(event);
  }

  @action
  handleAnimationEnd(event: AnimationEvent): void {
    if (event.animationName !== 'oss-fullscreen-modal-slide-out') return;
    if (this.args.isOpen) return;

    this.completeExit();
  }

  @action
  onDestroy(): void {
    document.removeEventListener('keydown', this.handleKeydown);
    this.clearCloseTimer();
    this.restoreBodyStyles();

    if (this.exitInProgress) {
      this.restoreFocus();
    }
  }

  private openModal(): void {
    if (this.closeTimer) {
      this.clearCloseTimer();
    }

    this.exitInProgress = false;
    this.previousIsOpen = true;
    this.setModalInert(false);

    if (!this.previousBodyOverflow && !this.previousBodyPaddingRight) {
      this.previouslyFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      this.previousBodyOverflow = document.body.style.overflow;
      this.previousBodyPaddingRight = document.body.style.paddingRight;
      document.body.style.overflow = 'hidden';
    }

    scheduleOnce('afterRender', this, this.focusModal);
  }

  private startExit(): void {
    this.exitInProgress = true;
    this.setModalInert(true);

    this.closeTimer = setTimeout(() => {
      this.completeExit();
    }, 300);
  }

  private completeExit(): void {
    if (!this.exitInProgress) return;

    this.clearCloseTimer();
    this.exitInProgress = false;
    this.restoreBodyStyles();
    this.restoreFocus();
    this.args.onAfterClose?.();
  }

  private clearCloseTimer(): void {
    if (!this.closeTimer) return;

    clearTimeout(this.closeTimer);
    this.closeTimer = null;
  }

  private restoreBodyStyles(): void {
    if (this.previousBodyOverflow === null) return;

    document.body.style.overflow = this.previousBodyOverflow;
    document.body.style.paddingRight = this.previousBodyPaddingRight ?? '';
    this.previousBodyOverflow = null;
    this.previousBodyPaddingRight = null;
  }

  private restoreFocus(): void {
    if (this.previouslyFocusedElement?.isConnected) {
      this.previouslyFocusedElement.focus({ preventScroll: true });
    }
  }

  private focusModal(): void {
    this.element
      ?.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-close-button"]')
      ?.focus({ preventScroll: true });
  }

  private setModalInert(inert: boolean): void {
    const panel = this.element?.querySelector<HTMLElement>('.oss-fullscreen-modal');
    if (panel) panel.inert = inert;
  }

  private handleKeydown = (event: KeyboardEvent): void => {
    if (!this.args.isOpen || this.exitInProgress) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closeModal(event);
      return;
    }

    if (event.key !== 'Tab' || !this.element) return;

    const focusableElements = Array.from(
      this.element.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => !element.closest('[inert]'));

    if (focusableElements.length === 0) {
      event.preventDefault();
      this.element.querySelector<HTMLElement>('.oss-fullscreen-modal')?.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (!firstElement || !lastElement) return;

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };
}
