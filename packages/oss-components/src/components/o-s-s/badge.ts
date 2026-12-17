import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export type SizeType = 'sm' | 'md' | 'lg';
// eslint-disable-next-line unicorn/name-replacements -- exported type, renaming it would break consumers
export type SizeDefType = { [key in SizeType]: string };
export const SizeDefinition: SizeDefType = {
  sm: 'upf-badge--size-sm',
  md: 'upf-badge--size-md',
  lg: 'upf-badge--size-lg'
};

export type SkinType =
  | 'primary'
  | 'success'
  | 'alert'
  | 'error'
  | 'xtd-cyan'
  | 'xtd-orange'
  | 'xtd-yellow'
  | 'xtd-lime'
  | 'xtd-blue'
  | 'xtd-violet'
  | 'xtd-smart';
// eslint-disable-next-line unicorn/name-replacements -- exported type, renaming it would break consumers
export type SkinDefType = { [key in SkinType]: string };
export const SkinDefinition: SkinDefType = {
  primary: 'upf-badge--primary',
  success: 'upf-badge--success',
  alert: 'upf-badge--alert',
  error: 'upf-badge--error',
  'xtd-cyan': 'upf-badge--extended-cyan',
  'xtd-orange': 'upf-badge--extended-orange',
  'xtd-yellow': 'upf-badge--extended-yellow',
  'xtd-lime': 'upf-badge--extended-lime',
  'xtd-blue': 'upf-badge--extended-blue',
  'xtd-violet': 'upf-badge--extended-violet',
  'xtd-smart': 'upf-badge--extended-smart'
};

export interface OSSBadgeArgs {
  /** Font Awesome class, for example: far fa-envelope-open */
  icon: string;
  /** URL of an image */
  image: string;
  /** Text to display inside the badge */
  text: string;
  /** Adjust the skin of the badge */
  skin?: SkinType;
  /**
   * Displays the badge with a plain background
   * @default false
   */
  plain?: boolean;
  /**
   * Adjust the size of the badge
   * @default 'md'
   */
  size?: SizeType;
}

export interface OSSBadgeSignature<T extends OSSBadgeArgs = OSSBadgeArgs> {
  Args: T;
  Element: HTMLElement;
}

export default class OSSBadge<T extends OSSBadgeArgs = OSSBadgeArgs> extends Component<OSSBadgeSignature<T>> {
  constructor(owner: Owner, args: T, bypassAssertions: boolean = false) {
    super(owner, args);

    if (bypassAssertions) return;

    const contentArguments = [args.icon, args.image, args.text].filter((arg: string) => arg);

    assert(
      `[component][OSS::Badge] One of @icon, @image or @text arguments is mandatory. You passed ${contentArguments.length} arguments`,
      contentArguments.length === 1
    );
  }

  get computedClass(): string {
    const classes = ['upf-badge', 'upf-badge--shape-round'];

    [this.sizeClass, this.skinClass].forEach((klass) => {
      classes.push(klass);
    });

    if (this.args.plain) classes.push('upf-badge--plain');

    return classes.join(' ');
  }

  protected get skinClass(): string {
    const skin: SkinType | undefined = this.args?.skin;

    if (!skin) return '';

    assert(
      `[component][OSS::Badge] Unknown skin. Available skins are: ${Object.keys(SkinDefinition).join(', ')}`,
      Object.keys(SkinDefinition).includes(skin as SkinType)
    );

    return SkinDefinition[skin as SkinType];
  }

  protected get sizeClass(): string {
    const size: SizeType = this.args.size || 'md';

    assert(
      `[component][OSS::Badge] Unknown size. Available sizes are: ${Object.keys(SizeDefinition).join(', ')}`,
      Object.keys(SizeDefinition).includes(size as SizeType)
    );

    return SizeDefinition[size as SizeType];
  }
}
