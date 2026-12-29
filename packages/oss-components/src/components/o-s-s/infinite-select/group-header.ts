import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

import type { IntlService } from 'ember-intl';

import { isSafeString } from '../../../utils';

export type InfiniteSelectGroupLink = {
  label: ReturnType<IntlService['t']>;
  icon?: string;
  onClick(event: PointerEvent): unknown;
};

export interface OSSInfiniteSelectGroupHeaderArgs {
  /** The title of the group */
  title: ReturnType<IntlService['t']>;
  /** Optional icon displayed before the title. Font Awesome class, for example: fa-bolt */
  icon?: string;
  /**
   * Optional link displayed at the end of the header. Object with properties: `label` (required), `icon` (optional),
   * `onClick` (function, required)
   */
  link?: InfiniteSelectGroupLink;
}

interface OSSInfiniteSelectGroupHeaderSignature {
  Args: OSSInfiniteSelectGroupHeaderArgs;
  Element: HTMLDivElement;
}

export default class OSSInfiniteSelectGroupHeader extends Component<OSSInfiniteSelectGroupHeaderSignature> {
  constructor(owner: Owner, args: OSSInfiniteSelectGroupHeaderArgs) {
    super(owner, args);
    assert(
      '[component][OSS::InfiniteSelect::GroupHeader] @title is required',
      typeof args.title === 'string' || isSafeString(args.title)
    );
  }
}
