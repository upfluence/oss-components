import { assert } from '@ember/debug';
import type Owner from '@ember/owner';

import BaseModal, { type BaseModalArgs } from './private/base-modal';

interface OSSSplitModalArgs extends BaseModalArgs {
  close: NonNullable<BaseModalArgs['close']>;
}

interface OSSSplitModalSignature {
  Args: OSSSplitModalArgs;
  Blocks: {
    /** Body of the modal */
    content: [];
    /** Footer of the modal, usually its actions */
    footer: [];
    /** Preview rendered next to the content */
    preview: [];
  };
  Element: HTMLElement;
}

export default class OSSSplitModal extends BaseModal<OSSSplitModalSignature> {
  constructor(owner: Owner, args: OSSSplitModalArgs) {
    super(owner, args);

    assert('[component][OSS::SplitModal] The close function is mandatory', args.close);
  }
}
