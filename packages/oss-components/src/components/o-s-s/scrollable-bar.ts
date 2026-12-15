import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSScrollableBarArgs {
  /**
   * Updates the style of scroll buttons
   * @default 'button'
   */
  buttonStyle?: 'button' | 'icon';
  /**
   * Scrolls to and focuses the elements added at the end of the bar
   * @default true
   */
  focusNewElementOnEntry?: boolean;
  /**
   * Color of the edge fading gradients
   * @default 'default'
   */
  shadowColor?: 'default' | 'white';
}

export interface OSSScrollableBarSignature {
  Args: OSSScrollableBarArgs;
  Blocks: {
    /** The bar's items: call `setupFn` and `teardownFn` when each item is inserted and removed */
    content: [{ setupFn: (element: HTMLElement) => void; teardownFn: (element: HTMLElement) => void }];
  };
  Element: HTMLElement;
}

export default class OSSScrollableBar extends Component<OSSScrollableBarSignature> {
  @tracked filterEntries: IntersectionObserverEntry[] = [];

  scrollableBarId: string = guidFor(this);
  declare intersectionObserver: IntersectionObserver;

  constructor(owner: Owner, args: OSSScrollableBarArgs) {
    super(owner, args);

    this.intersectionObserver = new IntersectionObserver(this.intersectionObserverCallback.bind(this), {
      root: null,
      rootMargin: '0px',
      threshold: [0, 1]
    });
  }

  get isLeftScrollable(): boolean {
    if (this.filterEntries.length === 0 || this.getFilterNodes().length === 0) return false;
    const entry = this.filterEntries.find((f) => f.target === this.getFilterNodes()[0]);
    return entry !== undefined && entry.intersectionRatio < 1;
  }

  get isRightScrollable(): boolean {
    if (this.filterEntries.length === 0 || this.getFilterNodes().length === 0) return false;
    const entry = this.filterEntries.find((f) => f.target === this.getFilterNodes()[this.getFilterNodes().length - 1]);
    return entry !== undefined && entry.intersectionRatio < 1;
  }

  get buttonStyle(): string {
    return this.args.buttonStyle ?? 'button';
  }

  get focusNewElementOnEntry(): boolean {
    return this.args.focusNewElementOnEntry ?? true;
  }

  get innerContainerStyle(): string {
    const baseStyle = this.args.buttonStyle === 'icon' ? 'inner-container-icon' : 'inner-container-btn';
    let innerContainerStyle = 'inner-container';
    if (this.isLeftScrollable) innerContainerStyle += ` ${baseStyle}--scrollable-left`;

    if (this.isRightScrollable) innerContainerStyle += ` ${baseStyle}--scrollable-right`;

    return innerContainerStyle;
  }

  get computedClasses(): string {
    const classes = [];
    if (this.args.shadowColor) classes.push(`scrollable-bar-container--${this.args.shadowColor}`);

    return classes.join(' ');
  }

  private get containerElement(): HTMLElement | null {
    return document.querySelector(`#${this.scrollableBarId} .inner-container`) as HTMLElement;
  }

  private get scrollWidth(): number {
    return !this.containerElement ? 0 : this.containerElement.clientWidth / 3;
  }

  @action
  observeIntersection(element: HTMLElement): void {
    this.intersectionObserver.observe(element);
    if (this.focusNewElementOnEntry && this.containerElement)
      this.containerElement.scrollLeft = this.containerElement.scrollWidth;
  }

  @action
  unobserveIntersection(element: HTMLElement): void {
    this.filterEntries = this.filterEntries.filter((filterEntry) => filterEntry.target !== element);
    this.intersectionObserver.unobserve(element);
  }

  @action
  scrollToRight(): void {
    if (!this.containerElement) return;
    this.containerElement.scrollBy({ left: this.scrollWidth, behavior: 'smooth' });
  }

  @action
  scrollToLeft(): void {
    if (!this.containerElement) return;
    this.containerElement.scrollBy({ left: -this.scrollWidth, behavior: 'smooth' });
  }

  private getFilterNodes(): HTMLElement[] {
    return Array.from(this.containerElement?.childNodes || []).filter(
      (node): node is HTMLElement => node instanceof HTMLElement
    );
  }

  private intersectionObserverCallback(entries: IntersectionObserverEntry[]): void {
    entries.forEach((entry) => {
      if (entry.rootBounds)
        this.filterEntries = [
          ...this.filterEntries.filter((filterEntry) => filterEntry.target !== entry.target),
          entry
        ];
      else this.filterEntries = [...this.filterEntries.filter((filterEntry) => filterEntry.target !== entry.target)];
    });
  }
}
