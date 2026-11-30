import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

import { isSafeString } from '../../../utils';

type Options = {
  primaryGradiantColor?: string;
  secondaryGradiantColor?: string;
  backgroundGridDisplayed?: boolean;
  illustrationAlwaysVisible?: boolean;
};

export interface OSSMarketingBannerArgs {
  /** The main title text displayed in the banner */
  title: string;
  /** The subtitle text displayed below the title */
  subtitle: string;
  /**
   * Display options: `primaryGradiantColor` and `secondaryGradiantColor` (CSS variables, violet-100 and melon-100 by
   * default), `backgroundGridDisplayed` (true by default) and `illustrationAlwaysVisible` (false by default)
   */
  options?: Options;
}

export interface OSSMarketingBannerSignature {
  Args: OSSMarketingBannerArgs;
  Blocks: {
    /** Illustration displayed next to the content */
    illustration: [];
    /** Content rendered below the subtitle */
    actions: [];
  };
  Element: HTMLElement;
}

export default class OSSMarketingBannerComponent extends Component<OSSMarketingBannerSignature> {
  constructor(owner: Owner, args: OSSMarketingBannerArgs) {
    super(owner, args);
    assert(
      '[component][OSS::Marketing::Banner] @title is required',
      typeof args.title === 'string' || isSafeString(args.title)
    );
    assert(
      '[component][OSS::Marketing::Banner] @subtitle is required',
      typeof args.subtitle === 'string' || isSafeString(args.subtitle)
    );
  }

  get primaryGradiantColor(): string {
    return this.args.options?.primaryGradiantColor ?? '--color-violet-100';
  }

  get secondaryGradiantColor(): string {
    return this.args.options?.secondaryGradiantColor ?? '--color-melon-100';
  }

  get displayBackgroundGrid(): string {
    return (this.args.options?.backgroundGridDisplayed ?? true) ? 'flex' : 'none';
  }

  get displayIllustration(): string {
    return this.args.options?.illustrationAlwaysVisible ? 'flex' : 'none';
  }

  @action
  setup(element: HTMLElement) {
    element.style.setProperty('--primary-gradiant-color', `var(${this.primaryGradiantColor})`);
    element.style.setProperty('--secondary-gradiant-color', `var(${this.secondaryGradiantColor})`);
    element.style.setProperty('--background-grid-display', this.displayBackgroundGrid);
    element.style.setProperty('--illustration-display', this.displayIllustration);
  }
}
