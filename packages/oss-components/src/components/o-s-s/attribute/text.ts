import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';

export interface OSSAttributeTextArgs {
  /** The value of the label */
  label: string;
  /** The value of the field */
  value?: string;
  /**
   * Set to true to enable copy
   * @default true
   */
  copyable?: boolean;
  /** The value of the tooltip */
  tooltip?: string;
}

export interface OSSAttributeTextSignature {
  Args: OSSAttributeTextArgs;
  Element: HTMLElement;
}

export default class OSSAttributeText extends Component<OSSAttributeTextSignature> {
  constructor(owner: Owner, args: OSSAttributeTextArgs) {
    super(owner, args);
    assert('[component][OSS::Attribute::Text] @label is required', typeof args.label === 'string');
  }

  get value(): string {
    return isBlank(this.args.value) ? '-' : this.args.value!;
  }
}
