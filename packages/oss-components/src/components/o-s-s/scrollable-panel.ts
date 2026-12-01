import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSScrollablePanelArgs {
  /**
   * When plain is true, the top and bottom shadows are displayed in white, otherwise in grey
   * @default false
   */
  plain?: boolean;
  /**
   * When disableShadows is true, the top and bottom shadows are not displayed
   * @default false
   */
  disableShadows?: boolean;
  /**
   * When horizontal is true, left & rights shadows are displayed instead of top & bottom
   * @default false
   */
  horizontal?: boolean;
  /**
   * When disableShadows is true, the content remains scrollable but it hides the scrollbar
   * @default false
   */
  hideScrollbar?: boolean;
  /**
   * Offset in pixels from which the scrollable panel will be considered as scrolled
   * @default 0
   */
  offset?: number;
  /** Function to be called when the scroll hits the bottom */
  onBottomReached?: () => void;
}

export interface OSSScrollablePanelSignature {
  Args: OSSScrollablePanelArgs;
  Blocks: {
    /** Content of the panel */
    default: [];
  };
  Element: HTMLElement;
}

export default class OSSScrollablePanelComponent extends Component<OSSScrollablePanelSignature> {
  @tracked declare parentElement: HTMLElement;
  @tracked shadowTopVisible: boolean = false;
  @tracked shadowBottomVisible: boolean = false;
  @tracked shadowLeftVisible: boolean = false;
  @tracked shadowRightVisible: boolean = false;

  resizeObserver = new ResizeObserver(this.resizeObserverCallback.bind(this));

  get offset(): number {
    return this.args.offset ?? 0;
  }

  @action
  initScrollListener(element: HTMLElement): void {
    this.parentElement = element;
    if (this.args.horizontal) {
      this.displayRightShadow();
      element.addEventListener('scroll', this.horizontalScrollListener.bind(this));
    } else {
      this.displayBottomShadow();
      element.addEventListener('scroll', this.scrollListener.bind(this));
    }
  }

  @action
  initResizeObserver(element: HTMLElement): void {
    this.resizeObserver.observe(element);
  }

  @action
  willDestroy(): void {
    if (this.args.horizontal) {
      this.parentElement.removeEventListener('scroll', this.horizontalScrollListener.bind(this));
    } else {
      this.parentElement.removeEventListener('scroll', this.scrollListener.bind(this));
    }
    this.resizeObserver.disconnect();
    super.willDestroy();
  }

  @action
  onBottomReached(): void {
    if (this.args.horizontal) return;
    this.args.onBottomReached?.();
  }

  private scrollListener(): void {
    if (this.parentElement.scrollTop - this.offset > 0) {
      this.shadowTopVisible = true;
    } else {
      this.shadowTopVisible = false;
    }
    this.displayBottomShadow();
  }

  private displayBottomShadow(): void {
    if (
      this.parentElement.scrollTop + this.parentElement.clientHeight + this.offset >=
      this.parentElement.scrollHeight - 1
    ) {
      this.shadowBottomVisible = false;
    } else {
      this.shadowBottomVisible = true;
    }
  }

  private horizontalScrollListener(): void {
    if (this.parentElement.scrollLeft - this.offset > 0) {
      this.shadowLeftVisible = true;
    } else {
      this.shadowLeftVisible = false;
    }
    this.displayRightShadow();
  }

  private displayRightShadow(): void {
    if (
      this.parentElement.scrollLeft + this.parentElement.clientWidth + this.offset >=
      this.parentElement.scrollWidth - 1
    ) {
      this.shadowRightVisible = false;
    } else {
      this.shadowRightVisible = true;
    }
  }

  private resizeObserverCallback(): void {
    if (this.args.horizontal) {
      this.horizontalScrollListener();
    } else {
      this.scrollListener();
    }
  }
}
