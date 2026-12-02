import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export interface OSSAttributeRatingArgs {
  /** The value of the label */
  label: string;
  /** The value of the rating */
  rating?: number;
}

export interface OSSAttributeRatingSignature {
  Args: OSSAttributeRatingArgs;
  Element: HTMLElement;
}

export default class OSSAttributeRating extends Component<OSSAttributeRatingSignature> {
  constructor(owner: Owner, args: OSSAttributeRatingArgs) {
    super(owner, args);
    assert('[component][OSS::Attribute::Rating] @label is required', typeof args.label === 'string');
  }
}
