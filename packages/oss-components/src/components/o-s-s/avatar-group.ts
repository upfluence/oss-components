import Component from '@glimmer/component';

import type { SizeType } from './avatar';

type Avatar = {
  image?: string;
  initials?: string;
};

export interface OSSAvatarGroupArgs {
  /** Avatars to display */
  avatars: Avatar[];
  /**
   * Adjust the size of the avatars
   * @default 'md'
   */
  size?: SizeType;
  /** Maximum number of avatars to display */
  max?: number;
  /**
   * Display loading state
   * @default false
   */
  loading?: boolean;
  /**
   * Number of avatar placeholders displayed while loading
   * @default 3
   */
  loadingCount?: number;
}

export interface OSSAvatarGroupSignature {
  Args: OSSAvatarGroupArgs;
}

const DEFAULT_LOADING_COUNT: number = 3;

export default class OSSAvatarGroupComponent extends Component<OSSAvatarGroupSignature> {
  get avatars(): Avatar[] {
    return this.args.max ? this.args.avatars.slice(0, this.args.max) : this.args.avatars;
  }

  get remainingCount(): number {
    return this.args.max ? this.args.avatars.length - this.args.max : 0;
  }

  get size(): SizeType {
    return this.args.size ?? 'md';
  }

  get loadingCount(): number {
    return this.args.loadingCount ?? DEFAULT_LOADING_COUNT;
  }

  get loadingAvatars(): unknown[] {
    return new Array(this.loadingCount);
  }
}
