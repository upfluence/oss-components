import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import type { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

import { isSafeString } from '../../utils';

export interface OSSEmptyStateArgs {
  /** A font-awesome icon to be displayed in a badge */
  badgeIcon?: string;
  /** A title displayed below the icon or badge when the title named block is not provided */
  title?: string | ReturnType<typeof htmlSafe>;
  /** A subtitle displayed under the title in the component */
  subtitle: string | ReturnType<typeof htmlSafe>;
  /** The size of the state */
  size?: 'sm' | 'md';
}

export interface OSSEmptyStateSignature {
  Args: OSSEmptyStateArgs;
  Blocks: {
    /** Replaces the badge */
    image: [];
    /** Replaces the title */
    title: [];
    /** Content rendered below the subtitle */
    actions: [];
  };
  Element: HTMLElement;
}

const ALLOWED_SIZES: string[] = ['sm', 'md'];

export default class OSSEmptyStateComponent extends Component<OSSEmptyStateSignature> {
  constructor(owner: Owner, args: OSSEmptyStateArgs) {
    super(owner, args);

    assert(
      '[component][OSS::EmptyState] The subtitle parameter is mandatory',
      typeof args.subtitle === 'string' || isSafeString(args.subtitle)
    );
  }

  get titleSize(): string {
    return this.size === 'sm' ? 'md' : 'lg';
  }

  get size(): string {
    return this.args.size && ALLOWED_SIZES.includes(this.args.size) ? this.args.size : 'md';
  }

  @action
  ensureTitlePresence(hasTitleBlock: boolean): void {
    assert(
      '[component][OSS::EmptyState] You must pass a title via @title or the "title" named block.',
      hasTitleBlock || typeof this.args.title === 'string' || isSafeString(this.args.title)
    );
  }
}
