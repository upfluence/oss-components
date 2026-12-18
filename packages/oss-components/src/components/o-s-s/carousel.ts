import { action } from '@ember/object';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

const DEFAULT_BUTTON_ICON: string = 'fa-circle';
const DEFAULT_CONTROL_NAME_PREFIX: string = 'oss-carousel';
const SWIPE_THRESHOLD: number = 50;
const ANIMATION_TIME: number = isTesting() ? 5 : 500;

export interface OSSCarouselArgs {
  /**
   * Allows setting a custom icon for the button. The icon should be a FontAwesome icon, e.g. "fas fa-robot".
   * @default 'fas fa-circle'
   */
  buttonIcon?: string;
  /**
   * The style of the animation. Can be either shift or slide.
   * @default 'shift'
   */
  animationStyle?: 'shift' | 'slide';
  /**
   * Whether to show the indicators or not. The "indicators" are the bullet points above the carousel.
   * @default true
   */
  showIndicators?: boolean;
  /**
   * Whether to show the page indicators at the top or the bottom of the carousel.
   * @default 'top'
   */
  indicatorsPosition?: 'top' | 'bottom';
  /**
   * Whether to show the controls or not. The "controls" are the arrows/chevrons on the sides of the carousel. Overlay
   * displays within the carousel, outside displays outside the carousel by adding padding around the pages.
   */
  showControls?: 'overlay' | 'outside';
  /**
   * Allows the carousel to automatically play through the slides. The parameter is the time in milliseconds between
   * slides.
   */
  autoPlay?: number;
  /**
   * Allows the carousel to render the arrow to go from the last slide to the first and vice versa.
   * @default true
   */
  loop?: boolean;
  /** Action triggered when the page changes */
  onPageChange?(page: number): void;
  /**
   * Action triggered when a valid swipe is performed, with the direction of the swipe. Providing it enables swiping to
   * change pages. A swipe is ignored if it is shorter than 50px or mostly vertical. When `loop` is false, swiping past
   * the first or last page does not change the page.
   */
  onSwipe?(direction: 'left' | 'right'): void;
}

export interface OSSCarouselSignature {
  Args: OSSCarouselArgs;
  Blocks: {
    /** The carousel's pages */
    pages: [];
  };
  Element: HTMLElement;
}

interface AnimationHandler {
  (page: HTMLElement, executeAfterAnimation: (...args: any) => any): void;
}

export default class OSSCarousel extends Component<OSSCarouselSignature> {
  @tracked declare element: HTMLElement;
  @tracked declare pages: HTMLElement[];
  @tracked declare currentPageIndex: number;
  @tracked declare prevPageIndex: number;
  @tracked ongoingAnimation = false;
  @tracked controlNamePrefix: string = DEFAULT_CONTROL_NAME_PREFIX;

  declare private autoPlayInterval: number;
  private touchStart: { x: number; y: number } | null = null;

  get swipeable(): boolean {
    return !(this.args.onSwipe === undefined);
  }

  get buttonIcon(): string {
    return this.args.buttonIcon ?? DEFAULT_BUTTON_ICON;
  }

  get showIndicators(): boolean {
    return this.args.showIndicators ?? true;
  }

  get showControls(): boolean {
    return Boolean(this.args.showControls);
  }

  get loop(): boolean {
    return this.args.loop ?? true;
  }

  get canGoToPreviousPage(): boolean {
    return this.loop || this.currentPageIndex > 0;
  }

  get canGoToNextPage(): boolean {
    return this.loop || this.currentPageIndex < (this.pages ?? []).length - 1;
  }

  get showPreviousControl(): boolean {
    return this.showControls && this.canGoToPreviousPage;
  }

  get showNextControl(): boolean {
    return this.showControls && this.canGoToNextPage;
  }

  get showControlsOutside(): boolean {
    return this.args.showControls === 'outside';
  }

  @action
  initialize(element: HTMLElement): void {
    this.element = element;
    this.controlNamePrefix = element.getAttribute('data-control-name') || DEFAULT_CONTROL_NAME_PREFIX;
    this.pages = Array.from(this.element.querySelectorAll('.page'));
    if (this.pages.length === 0) {
      throw new Error('[component][OSS::Carousel] No pages found in the carousel');
    }
    this.pages[0]!.classList.add('page--active');
    this.currentPageIndex = 0;
    this.setupAutoPlay();
  }

  @action
  setupAutoPlay(): void {
    clearInterval(this.autoPlayInterval);
    if (this.args.autoPlay) {
      this.autoPlayInterval = window.setInterval(() => {
        this.nextPage();
      }, this.args.autoPlay);
    }
  }

  @action
  onTouchStart(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    this.touchStart = this.swipeable && touch ? { x: touch.clientX, y: touch.clientY } : null;
  }

  @action
  onTouchEnd(event: TouchEvent): void {
    const touch = event.changedTouches[0];
    const start = this.touchStart;
    this.touchStart = null;
    if (!this.swipeable || !start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < Math.max(SWIPE_THRESHOLD, Math.abs(deltaY))) return;

    const direction = deltaX < 0 ? 'left' : 'right';
    this.args.onSwipe?.(direction);

    if (direction === 'left' && this.canGoToNextPage) {
      this.nextPage();
    } else if (direction === 'right' && this.canGoToPreviousPage) {
      this.previousPage();
    }
  }

  @action
  previousPage(): void {
    if (this.currentPageIndex === 0) {
      this.displayPage(this.pages[this.pages.length - 1]!);
      return;
    }
    this.displayPage(this.pages[this.currentPageIndex - 1]!);
  }

  @action
  nextPage(): void {
    if (this.currentPageIndex === this.pages.length - 1) {
      this.displayPage(this.pages[0]!);
      return;
    }
    this.displayPage(this.pages[this.currentPageIndex + 1]!);
  }

  @action
  displayPage(page: HTMLElement): void {
    if (this.pages.indexOf(page) === this.currentPageIndex || this.ongoingAnimation) {
      return;
    }
    this.ongoingAnimation = true;
    this.triggerAnimation(page);
    page.classList.add('page--active');
    this.prevPageIndex = this.currentPageIndex;
    this.currentPageIndex = this.pages.indexOf(page);

    this.args.onPageChange?.(this.currentPageIndex);
  }

  willDestroy(): void {
    super.willDestroy();
    clearInterval(this.autoPlayInterval);
  }

  private get animationStyle(): 'shift' | 'slide' {
    return this.args.animationStyle ?? 'shift';
  }

  private triggerAnimation(page: HTMLElement): void {
    if (this.animationStyle === 'slide') {
      this.slideAnimationHandler(page, (classesToCleanup: string[]) => {
        this.pages[this.prevPageIndex ?? 0]!.classList.remove('page--active');
        this.pages.forEach((p) => p.classList.remove(...classesToCleanup));
        this.ongoingAnimation = false;
      });
    } else if (this.animationStyle === 'shift') {
      this.shiftAnimationHandler(page, () => {
        this.ongoingAnimation = false;
      });
    }
  }

  private slideAnimationHandler: AnimationHandler = (
    page: HTMLElement,
    executeAfterAnimation: (classesToCleanup: string[]) => any
  ) => {
    const classesToCleanup = [
      'animate--slide-from-left',
      'animate--slide-from-right',
      'animate--slide-to-left',
      'animate--slide-to-right'
    ];

    this.pages.forEach((p) => p.classList.remove(...classesToCleanup));
    setTimeout(() => executeAfterAnimation(classesToCleanup), ANIMATION_TIME);

    if (this.pages.indexOf(page) > this.currentPageIndex) {
      this.pages[this.currentPageIndex ?? 0]!.classList.add('animate--slide-to-left');
      page.classList.add('animate--slide-from-left');
    } else {
      this.pages[this.currentPageIndex ?? 0]!.classList.add('animate--slide-to-right');
      page.classList.add('animate--slide-from-right');
    }
  };

  private shiftAnimationHandler: AnimationHandler = (page: HTMLElement, executeAfterAnimation: () => any) => {
    const classesToCleanup = ['animate--shift-from-left', 'animate--shift-from-right', 'page--active'];

    this.pages.forEach((p) => p.classList.remove(...classesToCleanup));
    if (this.pages.indexOf(page) > this.currentPageIndex) {
      page.classList.add('animate--shift-from-left');
    } else {
      page.classList.add('animate--shift-from-right');
    }
    setTimeout(() => executeAfterAnimation(), ANIMATION_TIME);
  };
}
