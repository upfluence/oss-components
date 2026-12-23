import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSFullscreenModalArgs {
  isOpen: boolean;
  onClose: () => void;
  onAfterClose?: () => void;
}

export default class OSSFullscreenModal extends Component<OSSFullscreenModalArgs> {
  @tracked isMounted: boolean;
  headerId = guidFor(this);
  portalTarget: HTMLElement = (isTesting() && document.getElementById('ember-testing')) || document.body;

  private element: HTMLElement | null = null;
  private previouslyFocusedElement: HTMLElement | null = null;
  private previousBodyOverflow: string | null = null;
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
    this.previouslyFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', this.handleKeydown);
    this.focusModal();
  }

  @action
  handleAnimationEnd(event: AnimationEvent): void {
    if (event.target === this.element && event.animationName === 'oss-fullscreen-modal-slide-out') this.completeExit();
  }

  @action
  onDestroy(): void {
    document.removeEventListener('keydown', this.handleKeydown);
    this.clearCloseTimer();
    if (this.previousBodyOverflow !== null) {
      document.body.style.overflow = this.previousBodyOverflow;
      this.previousBodyOverflow = null;
    }
    this.previouslyFocusedElement?.focus({ preventScroll: true });
    this.previouslyFocusedElement = null;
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
    if (this.args.isOpen)
      this.element?.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-close-button"]')?.focus();
  }

  private handleKeydown = (event: KeyboardEvent): void => {
    if (!this.args.isOpen || !this.element || !this.element.contains(event.target as Node)) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.args.onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = Array.from(
      this.element.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => !element.closest('[inert]') && element.getClientRects().length > 0);
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (!first || !last) {
      event.preventDefault();
      this.element.focus();
    } else if (event.shiftKey && (document.activeElement === first || document.activeElement === this.element)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
}
