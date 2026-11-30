import { action } from '@ember/object';
import Component from '@glimmer/component';

import type { IntlService } from 'ember-intl';

import type { LinkType } from './link';

export const TOAST_TYPES: string[] = ['info', 'warning', 'error', 'success'];
const DEFAULT_TIMEOUT: number = 5000;
const CLEAR_ANIMATION_DURATION: number = 300;
const ICON_CLASSES: Record<ToastType, string> = {
  info: 'fa-info-circle',
  warning: 'fa-exclamation-circle',
  error: 'fa-exclamation-triangle',
  success: 'fa-check-circle'
};

export type ToastType = (typeof TOAST_TYPES)[number];
export type ToastBadge = { icon?: string; image?: string; text?: string };
export type ToastLink = { label: string; icon?: string; link?: LinkType; transitionTo?: string };

export interface OSSToastSignature {
  Args: {
    /** Type of the toast, sets its general look (colors, icon) */
    type: ToastType;
    /** The value of the title */
    title?: string | ReturnType<IntlService['t']>;
    /** The value of the subtitle */
    subtitle?: string | ReturnType<IntlService['t']>;
    /** Displays a badge instead of the type icon. Only one of image, icon or text is used, in that order */
    badge?: ToastBadge;
    /**
     * Displays an OSS::Link under the subtitle, with the same arguments. `transitionTo` goes through the router of the
     * toast service's owner, the host app when used from an engine
     */
    link?: ToastLink;
    /**
     * Duration in milliseconds before the toast clears itself, or "none" to keep it displayed
     * @default 5000
     */
    timeout?: number | 'none';
    /** Function called the first time the toast is clicked */
    onClick?(event: MouseEvent): void;
    /** Function called once the toast has been closed and its exit animation is over */
    onClear?(): void;
  };
  Element: HTMLDivElement;
}

export default class OSSToast extends Component<OSSToastSignature> {
  declare private DOMElement: HTMLDivElement;
  private counterAnimation?: Animation;
  private clearAnimation?: Animation;
  private clicked: boolean = false;
  private clearing: boolean = false;

  get iconClass(): string {
    return ICON_CLASSES[this.args.type] ?? ICON_CLASSES.info!;
  }

  get badge(): ToastBadge | undefined {
    const { image, icon, text } = this.args.badge ?? {};

    if (image) return { image };
    if (icon) return { icon };
    if (text) return { text };
    return undefined;
  }

  @action
  registerElement(element: HTMLDivElement): void {
    this.DOMElement = element;
  }

  @action
  startCounter(element: HTMLElement): void {
    if (this.args.timeout === 'none') return;

    this.counterAnimation = element.animate([{ width: '100%' }, { width: '0' }], {
      duration: typeof this.args.timeout === 'number' ? this.args.timeout : DEFAULT_TIMEOUT,
      fill: 'forwards',
      id: 'counter'
    });
    this.counterAnimation.addEventListener('finish', () => this.close());
  }

  @action
  pauseCounter(): void {
    if (this.clearing) return;
    this.counterAnimation?.pause();
  }

  @action
  resumeCounter(): void {
    if (this.clearing) return;
    this.counterAnimation?.play();
  }

  @action
  onToastClick(event: MouseEvent): void {
    if (!this.args.onClick || this.clicked) return;

    this.clicked = true;
    event.stopPropagation();
    this.args.onClick(event);
  }

  @action
  onLinkClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  @action
  close(event?: Event): void {
    event?.stopPropagation();
    if (this.clearing) return;

    this.clearing = true;
    if (this.counterAnimation?.playState === 'running') this.counterAnimation.pause();

    this.clearAnimation = this.DOMElement.animate(
      [
        { opacity: 1, transform: 'translate(0, 0)' },
        { opacity: 0, transform: 'translate(0, -30%)' }
      ],
      { duration: CLEAR_ANIMATION_DURATION, fill: 'forwards', id: 'destroy' }
    );
    this.clearAnimation.addEventListener('finish', () => this.args.onClear?.());
  }

  willDestroy(): void {
    this.counterAnimation?.cancel();
    this.clearAnimation?.cancel();
    super.willDestroy();
  }
}
