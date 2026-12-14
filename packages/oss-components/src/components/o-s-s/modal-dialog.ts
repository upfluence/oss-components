import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import { tracked } from '@glimmer/tracking';

import BaseModal, { type BaseModalArgs } from './private/base-modal';

export interface OSSModalDialogArgs extends BaseModalArgs {
  close: NonNullable<BaseModalArgs['close']>;
  title: string;
  subtitle?: string;
  icon?: string;
  size?: 'sm' | 'md';
  enqueue?: boolean;
}

export interface OSSModalDialogSignature {
  Args: OSSModalDialogArgs;
  Blocks: {
    /** Illustration rendered above the content */
    illustration: [];
    /** Body of the modal */
    content: [];
    /** Footer of the modal, usually its actions */
    footer: [];
  };
  Element: HTMLElement;
}

export default class OSSModalDialog extends BaseModal<OSSModalDialogSignature> {
  @tracked displayModal: boolean = true;

  constructor(owner: Owner, args: OSSModalDialogArgs) {
    super(owner, args);

    assert('[component][OSS::ModalDialog] The close function is mandatory', args.close);
    assert('[component][OSS::ModalDialog] The title parameter is mandatory', typeof args.title === 'string');

    if (args.enqueue) {
      this.displayModal = false;
      this.modalQueueCheck();
    }
  }

  get modalSize(): string {
    if (this.args.size) {
      return `oss-modal-dialog-${this.args.size}`;
    }
    return 'oss-modal-dialog-sm';
  }

  private modalQueueCheck(): void {
    const preRenderedModalDialog = document.querySelector('.oss-modal-dialog');
    if (preRenderedModalDialog) {
      setTimeout(() => {
        this.modalQueueCheck();
      }, 1000);
      return;
    }
    this.displayModal = true;
  }
}
