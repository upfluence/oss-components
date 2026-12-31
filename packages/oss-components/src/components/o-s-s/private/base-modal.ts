import { action } from '@ember/object';
import { run } from '@ember/runloop';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';

import ModalBackground from '../../../utils/private/modal-background';

export interface BaseModalArgs {
  close(event: PointerEvent | KeyboardEvent | MouseEvent | Event): void;
  disableClickOutside?: boolean;
}

export default class BaseModal<T extends BaseModalArgs> extends Component<T> {
  declare private _elem: HTMLElement;
  declare private _parent: HTMLElement;
  declare protected initialTarget: HTMLElement | null;
  private prevBodyOverflow: string | null = null;
  private prevBodyPadding: string | null = null;
  private background = new ModalBackground(document.querySelectorAll('.oss-fullscreen-modal'));

  @action
  onDestroy(): void {
    this._parent?.remove();
    run(() => {
      document.removeEventListener('keyup', this.closeOnEscape);
      document.removeEventListener('mousedown', this.trackInitialTarget);
    });
    this.background.restore();
    if (this.prevBodyOverflow === null) return;
    document.body.style.overflow = this.prevBodyOverflow;
    document.body.style.paddingRight = this.prevBodyPadding ?? '';
  }

  @action
  initialize(elem: HTMLElement, enableListeners: boolean = true): void {
    if (enableListeners)
      run(() => {
        document.addEventListener('keyup', this.closeOnEscape);
        document.addEventListener('mousedown', this.trackInitialTarget);
      });

    elem.classList.add('show-modal');
    if (this.scrollbarVisible()) {
      this.prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      this.prevBodyPadding = document.body.style.paddingRight;
      document.body.style.paddingRight = '16px';
    }

    const focused = elem.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
    if (!isTesting() && elem.parentElement) {
      this._parent = elem.parentElement;
      document.body.append(this._parent);
    }
    this._elem = elem;
    this.background.disable(elem);
    this.takeFocus(elem, focused);
  }

  @action
  closeModal(event: PointerEvent | KeyboardEvent | MouseEvent | Event): void {
    this.args.close(event);
  }

  @action
  closeOnEscape(event: KeyboardEvent): void {
    // A full-screen modal is open above this one.
    if (event.key !== 'Escape' || this._elem.closest('[inert]')) return;

    event.stopPropagation();
    this.closeModal(event);
  }

  @action
  trackInitialTarget(event: MouseEvent): void {
    this.initialTarget = event.target as HTMLElement;
  }

  @action
  onClickOutside(_: any, event: Event): void {
    if (this.args.disableClickOutside) return;

    if (event.target === this.initialTarget) this.closeModal(event);
  }

  private takeFocus(elem: HTMLElement, focused: HTMLElement | null): void {
    if (!focused && !elem.hasAttribute('tabindex')) {
      elem.tabIndex = -1;
      elem.style.outline = 'none';
    }
    (focused ?? elem).focus({ preventScroll: true });
  }

  private scrollbarVisible(): boolean {
    return window.innerWidth > document.documentElement.clientWidth;
  }
}
