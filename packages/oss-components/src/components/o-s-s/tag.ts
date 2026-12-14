import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import { htmlSafe, type SafeString } from '@ember/template';
import Component from '@glimmer/component';

export const TAG_SKINS = [
  'primary',
  'primary-gradient',
  'success',
  'warning',
  'danger',
  'secondary',
  'xtd-orange',
  'xtd-cyan',
  'xtd-yellow',
  'xtd-blue',
  'xtd-violet',
  'xtd-lime',
  'chat-gpt'
] as const;
export type SkinType = (typeof TAG_SKINS)[number];

type SkinDefType = {
  [key in SkinType]: string;
};
const BASE_CLASS = 'upf-tag';

export const SkinDefinition: SkinDefType = {
  primary: 'regular',
  'primary-gradient': 'primary-gradient',
  success: 'success',
  warning: 'alert',
  danger: 'critical',
  secondary: 'neutral',
  'xtd-orange': 'xtd-orange',
  'xtd-cyan': 'xtd-cyan',
  'xtd-yellow': 'xtd-yellow',
  'xtd-blue': 'xtd-blue',
  'xtd-violet': 'xtd-violet',
  'xtd-lime': 'xtd-lime',
  'chat-gpt': 'chat-gpt'
};

export interface OSSTagArgs {
  /** Text content of the tag */
  label?: string;
  /**
   * Adjust appearance
   * @default 'primary'
   */
  skin?: SkinType;
  /**
   * Icon placed before the label if any. Font Awesome class, for example: far fa-envelope-open. For a flag, use the
   * format flag-XX where XX is the country code (e.g., flag-US)
   */
  icon?: string;
  /** Icon placed after the label if any. Font Awesome class, for example: far fa-envelope-open */
  suffixIcon?: string;
  /**
   * Text wrapping when width > 80px
   * @default false
   */
  hasEllipsis?: boolean;
  /**
   * Whether to use the plain style or not
   * @default false
   */
  plain?: boolean;
  /**
   * Allows html code to be passed in the `@label` argument. Bypasses the tag's default styling.
   * @default false
   */
  htmlSafe?: boolean;
  /** Adjust size */
  size?: 'xs';
}

export interface OSSTagSignature {
  Args: OSSTagArgs;
  Element: HTMLElement;
}

export default class OSSTag extends Component<OSSTagSignature> {
  constructor(owner: Owner, args: OSSTagArgs) {
    super(owner, args);

    assert('[component][OSS::Tag] You must pass either a @label or an @icon argument.', args.icon || args.label);
  }

  get skin(): string {
    return SkinDefinition[this.args.skin as SkinType] ?? SkinDefinition.primary;
  }

  get hasEllipsis(): boolean {
    return this.args.hasEllipsis || false;
  }

  get computedClass(): string {
    const classes = [BASE_CLASS];

    if (this.skin) {
      classes.push(`upf-tag--${this.skin}`);
    }

    if (this.args.plain) {
      classes.push('upf-tag--plain');
    }

    if (this.args.size === 'xs') {
      classes.push('upf-tag--xs');
    }

    return classes.join(' ');
  }

  get safeLabel(): SafeString {
    return htmlSafe(this.args.label ?? '');
  }

  get iconIsFlag(): boolean {
    return typeof this.args.icon === 'string' && this.args.icon.startsWith('flag-');
  }

  get flagIcon(): string | undefined {
    if (!this.args.icon || !this.iconIsFlag) return undefined;
    return this.args.icon.replace('flag-', '');
  }
}
