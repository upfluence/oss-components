import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export interface OSSAttributeTagArrayArgs {
  /** The label of the component. */
  label: string;
  /**
   * An array of tags which will be displayed next to the label.
   * @default []
   */
  tags?: Array<string>;
}

export interface OSSAttributeTagArraySignature {
  Args: OSSAttributeTagArrayArgs;
  Element: HTMLElement;
}

export default class OSSAttributeTagArray extends Component<OSSAttributeTagArraySignature> {
  constructor(owner: Owner, args: OSSAttributeTagArrayArgs) {
    super(owner, args);
    assert('[component][OSS::Attribute::TagArray] @label parameter is required', typeof args.label === 'string');
  }

  get displayTags(): boolean {
    return (this.args.tags || []).length > 0;
  }
}
