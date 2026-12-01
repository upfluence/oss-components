import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type IntlService from 'ember-intl/services/intl';

export interface OSSAttributeRemovableTextArgs {
  /** The label of the component. */
  label: string;
  /** The value that should be displayed. Will default to a dash if non is filled. */
  value?: string;
  /** Overwrites the default "Remove" tooltip that is visible on component hover */
  removeTooltip?: string;
  /**
   * The callback method triggered when a user clicks on the trash icon. It should return a promise which allows the
   * spinner to stop being displayed when needed
   */
  onRemove(): Promise<unknown>;
}

export interface OSSAttributeRemovableTextSignature {
  Args: OSSAttributeRemovableTextArgs;
  Element: HTMLElement;
}

export default class OSSAttributeRemovableText extends Component<OSSAttributeRemovableTextSignature> {
  @service declare intl: IntlService;
  @tracked loading: boolean = false;

  constructor(owner: Owner, args: OSSAttributeRemovableTextArgs) {
    super(owner, args);
    assert('[component][OSS::Attribute::RemovableText] @label parameter is required', typeof args.label === 'string');
    assert(
      '[component][OSS::Attribute::RemovableText] @onRemove method is required',
      typeof args.onRemove === 'function'
    );
  }

  get value(): string {
    return isBlank(this.args.value) ? '-' : this.args.value!;
  }

  get removeTooltip(): string {
    return this.args.removeTooltip ?? this.intl.t('oss-components.attribute.removable_text.remove_tooltip');
  }

  @action
  onRemove(): void {
    this.loading = true;
    this.args.onRemove().finally(() => (this.loading = false));
  }
}
