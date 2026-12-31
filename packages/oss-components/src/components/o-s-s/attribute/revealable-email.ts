import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type IntlService from 'ember-intl/services/intl';

export interface OSSAttributeRevealableEmailArgs {
  /** Any string passed in here will display an info icon next to the label with the defined contents as tooltip. */
  tooltip?: string;
  /** Overwrites the default "Reveal email" tooltip that is visible on component hover */
  lockTooltip?: string;
  /**
   * The callback method triggered when a user clicks on the lock icon. It should return a promise which allows the
   * spinner to stop being displayed when needed
   */
  onRevealEmail(): Promise<unknown>;
}

export interface OSSAttributeRevealableEmailSignature {
  Args: OSSAttributeRevealableEmailArgs;
  Element: HTMLElement;
}

export default class OSSAttributeRevealableEmail extends Component<OSSAttributeRevealableEmailSignature> {
  @service declare intl: IntlService;
  @tracked loading: boolean = false;
  maskedEmail: string = '•••••@••••.•••';

  constructor(owner: Owner, args: OSSAttributeRevealableEmailArgs) {
    super(owner, args);
    assert(
      '[component][OSS::Attribute::RevealableEmail] @onRevealEmail method is required',
      typeof args.onRevealEmail === 'function'
    );
  }

  get lockTooltip(): string {
    return this.args.lockTooltip ?? this.intl.t('oss-components.attribute.email.lock_tooltip');
  }

  @action
  onRevealEmail(): void {
    this.loading = true;
    this.args.onRevealEmail().finally(() => (this.loading = false));
  }
}
