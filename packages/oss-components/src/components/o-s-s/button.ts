import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export const BUTTON_SKINS = [
  'default',
  'primary',
  'primary-smart',
  'secondary',
  'secondary-smart',
  'destructive',
  'success',
  'alert',
  'instagram',
  'facebook',
  'youtube',
  'primary-gradient',
  'xtd-cyan',
  'xtd-orange',
  'xtd-yellow',
  'xtd-lime',
  'xtd-blue',
  'xtd-violet'
] as const;
export type SkinType = (typeof BUTTON_SKINS)[number];

type SkinDefType = {
  [key in SkinType]: string;
};

export const BUTTON_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
export type SizeType = (typeof BUTTON_SIZES)[number];
type SizeDefType = {
  [key in SizeType]: string;
};

export const BUTTON_THEMES = ['light', 'dark'] as const;
type ThemeType = (typeof BUTTON_THEMES)[number];
type ThemeDefType = {
  [key in ThemeType]?: string;
};
type LoadingOptions = { showLabel?: boolean };

const SkinDefinition: SkinDefType = {
  default: 'default',
  primary: 'primary',
  'primary-smart': 'primary-smart',
  secondary: 'secondary',
  'secondary-smart': 'secondary-smart',
  destructive: 'destructive',
  success: 'success',
  alert: 'alert',
  instagram: 'social-instagram',
  facebook: 'social-facebook',
  youtube: 'social-youtube',
  'primary-gradient': 'primary-gradient',
  'xtd-cyan': 'extended-cyan',
  'xtd-orange': 'extended-orange',
  'xtd-yellow': 'extended-yellow',
  'xtd-lime': 'extended-lime',
  'xtd-blue': 'extended-blue',
  'xtd-violet': 'extended-violet'
};

const SizeDefinition: SizeDefType = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg'
};
const ThemeDefinition: ThemeDefType = {
  dark: 'dark-bg'
};

const BASE_CLASS = 'upf-btn';
const SQUARE_CLASS = 'upf-square-btn';
const DEFAULT_COUNTER_TIME = 5000;
const DEFAULT_STEP_COUNTER_TIME = 1000;

export interface OSSButtonArgs {
  /**
   * Adjust appearance
   * @default 'default'
   */
  skin?: SkinType;
  /** Adjust size */
  size?: SizeType;
  /**
   * Display loading state
   * @default false
   */
  loading?: boolean;
  /** Options to configure the loading state */
  loadingOptions?: LoadingOptions;
  /** Font Awesome class, for example: far fa-envelope-open */
  icon?: string;
  /** Url of an icon that will be shown within the button */
  iconUrl?: string;
  /** Font Awesome class for an icon displayed after the label (e.g. fas fa-chevron-down) */
  suffixIcon?: string;
  /** Text content of the button */
  label?: string;
  /**
   * Whether the button is being on a dark background or not
   * @default 'light'
   */
  theme?: ThemeType;
  /**
   * Displays the button as a square. Useful for icon buttons.
   * @default false
   */
  square?: boolean;
  /**
   * Starts a count down on click, then calls `callback`; clicking again during the count down cancels it. `time` is
   * its duration in milliseconds (5000 by default), and `step` the interval between two updates of the counter (1000
   * by default).
   */
  countDown?: {
    callback: () => void;
    time?: number;
    step?: number;
  };
}

export interface OSSButtonSignature<T extends OSSButtonArgs = OSSButtonArgs> {
  Args: T;
  Element: HTMLElement;
}

export default class OSSButton<T extends OSSButtonArgs = OSSButtonArgs> extends Component<OSSButtonSignature<T>> {
  @tracked DOMElement: HTMLElement | undefined;
  @tracked intervalID: ReturnType<typeof setInterval> | undefined;
  @tracked intervalState: boolean = false;
  @tracked counterTimeLeft: number = 0;

  constructor(owner: Owner, args: T, preventDefaultAssertions?: boolean) {
    super(owner, args);

    if (preventDefaultAssertions) return;

    assert(
      '[component][OSS::Button] You must pass either a @label, an @icon or an @iconUrl argument.',
      args.label || args.icon || args.iconUrl
    );
    assert(
      "[component][OSS::Button] You must pass either a hash with 'callback' value to @countDown argument.",
      args.countDown ? args.countDown.callback : true
    );
  }

  get skin(): string {
    if (!this.args.skin) {
      return SkinDefinition.default;
    }
    return SkinDefinition[this.args.skin as SkinType] ?? SkinDefinition.default;
  }

  get size(): string | null {
    if (!this.args.size) {
      return null;
    }
    return SizeDefinition[this.args.size as SizeType];
  }

  get theme(): ThemeType {
    if (!this.args.theme || !Object.keys(ThemeDefinition).includes(this.args.theme)) {
      return 'light';
    }

    return this.args.theme;
  }

  get computedClass() {
    const classes = [this.args.square ? SQUARE_CLASS : BASE_CLASS, `upf-btn--${this.skin}`];

    if (this.size) {
      classes.push(this.args.square ? `upf-square-btn--${this.size}` : `upf-btn--${this.size}`);
    }

    if (this.theme !== 'light') {
      classes.push(`upf-btn--${ThemeDefinition[this.args.theme as ThemeType]}`);
    }

    return classes.join(' ');
  }

  get loadingState(): boolean {
    if (!this.DOMElement) {
      return false;
    }

    if (this.args.loading && !this.args.loadingOptions?.showLabel) {
      // eslint-disable-next-line ember/no-side-effects
      this.DOMElement.style.width = `${this.DOMElement?.offsetWidth}px`;
    } else {
      this.DOMElement.style.removeProperty('width');
    }

    return this.args.loading || false;
  }

  get counterTimeLeftSecond(): number {
    return this.counterTimeLeft / 1000;
  }

  get stepCounterTime(): number {
    return this.args.countDown?.step || DEFAULT_STEP_COUNTER_TIME;
  }

  @action
  didInsert(element: HTMLElement): void {
    this.DOMElement = element;
  }

  @action
  onclick() {
    if (!this.args?.countDown) {
      return;
    }

    if (this.intervalID) {
      this.clearInterval(this.intervalID);
    } else {
      this.counterTimeLeft = this.args.countDown.time || DEFAULT_COUNTER_TIME;
      this.intervalState = true;

      this.intervalID = setInterval(this.updateCounter, this.stepCounterTime, this);
    }
  }

  updateCounter(ctx: any): void {
    if (ctx.counterTimeLeft > ctx.stepCounterTime) {
      ctx.counterTimeLeft -= ctx.stepCounterTime;
    } else {
      ctx.clearInterval(ctx.intervalID);
      ctx.args.countDown.callback();
    }
  }

  clearInterval(intervalID: ReturnType<typeof setInterval>) {
    clearInterval(intervalID);
    this.intervalID = undefined;
    this.intervalState = false;
  }
}
