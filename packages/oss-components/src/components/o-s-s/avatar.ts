import { assert } from '@ember/debug';
import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { OSSBadgeArgs } from './badge';

type SizeDefType = { [key in SizeType]: string };
export const AVATAR_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
export type SizeType = (typeof AVATAR_SIZES)[number];
export const SizeDefinition: SizeDefType = {
  xs: 'upf-avatar--xs',
  sm: 'upf-avatar--sm',
  md: 'upf-avatar--md',
  lg: 'upf-avatar--lg'
};

export const AvatarSkins = [
  'danger',
  'xtd-orange',
  'xtd-violet-light',
  'xtd-violet',
  'xtd-lime',
  'primary',
  'primary-light',
  'xtd-cyan'
] as const;

export type SkinType = (typeof AvatarSkins)[number];
export type AvatarBadgeType = Partial<Omit<OSSBadgeArgs, 'size'>> & { tooltip?: string };

export interface OSSAvatarArgs {
  /** URL of an image */
  image?: string;
  /** Initials to display inside the avatar component */
  initials?: string;
  /**
   * Adjust the size of the avatar component
   * @default 'md'
   */
  size?: SizeType;
  /**
   * Display loading state
   * @default false
   */
  loading?: boolean;
  /** Adjust the skin of the avatar component */
  skin?: SkinType;
  /** Arguments of an OSS::Badge (icon, image, text, skin, plain) and an optional tooltip, displayed on the bottom-right corner of the avatar */
  badge?: AvatarBadgeType;
}

export interface OSSAvatarSignature {
  Args: OSSAvatarArgs;
  Element: HTMLElement;
}

export const DEFAULT_IMAGE_URL: string = '/@upfluence/oss-components/assets/images/avatar-placeholder.svg';

export default class OSSAvatar extends Component<OSSAvatarSignature> {
  @tracked hasError: boolean = false;

  get displayInitials(): boolean {
    return (!this.args.image || this.hasError) && !!this.args.initials;
  }

  get image(): string | undefined {
    return this.args.image ?? DEFAULT_IMAGE_URL;
  }

  get imageClass(): string {
    return this.image === DEFAULT_IMAGE_URL || this.hasError ? 'default-img-placeholder' : '';
  }

  get computedClass(): string {
    const classes = ['upf-avatar'];
    const size: SizeType = this.args.size || 'md';

    if (this.args.loading) {
      classes.push('upf-avatar--loading');
    }

    if (this.args.skin) {
      assert(
        `[component][OSS::Avatar] Unknown skin. Available skins are: ${AvatarSkins.join(', ')}`,
        AvatarSkins.includes(this.args.skin as SkinType)
      );
      classes.push('upf-avatar--skin', `upf-avatar--skin-${this.args.skin}`);
    }

    assert(
      `[component][OSS::Avatar] Unknown size. Available sizes are: ${Object.keys(SizeDefinition).join(', ')}`,
      Object.keys(SizeDefinition).includes(size as SizeType)
    );

    classes.push(SizeDefinition[size as SizeType]);
    return classes.join(' ');
  }

  @action
  imageLoadError(event: Event): void {
    (<HTMLImageElement>event.target).src = DEFAULT_IMAGE_URL;
    this.hasError = true;
  }
}
