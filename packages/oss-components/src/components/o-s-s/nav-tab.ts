import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

import type { OSSTagArgs } from './tag';

export interface OSSNavTabArgs {
  /** A callback triggered when the tab has been clicked. */
  onSelection(selectedTab: TabDefinition): void;
  /**
   * The tabs: `label` and/or `icon` (one of them is mandatory), `infoCircle`, `notificationDot`, `selected`, `disabled`
   * and `tag` (OSS::Tag args)
   */
  tabArray: TabDefinition[];
}

export interface OSSNavTabSignature {
  Args: OSSNavTabArgs;
}

export interface TabDefinition {
  key: string;
  selected: boolean;
  disabled: boolean;
  icon?: string;
  label?: string;
  infoCircle?: boolean;
  notificationDot?: boolean;
  tag?: OSSTagArgs;
}

export default class OSSNavTab extends Component<OSSNavTabSignature> {
  constructor(owner: Owner, args: OSSNavTabArgs) {
    super(owner, args);

    assert(
      '[component][OSS::NavTab] The parameter @onSelection of type function is mandatory',
      typeof args.onSelection === 'function'
    );

    assert(
      '[component][OSS::NavTab] The parameter @tabArray is mandatory',
      args.tabArray instanceof Array && args.tabArray.length > 0
    );

    assert(
      '[component][OSS::NavTab] The @label or @icon parameter is mandatory for each element in @tabArray',
      !args.tabArray.some((element: TabDefinition) => !element.label && !element.icon)
    );
  }

  @action
  onSelectTab(selectedTab: TabDefinition): void {
    this.args.onSelection(selectedTab);
  }
}
