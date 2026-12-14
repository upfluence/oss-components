import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';

import { isSafeString } from '../../utils';
import BaseModal, { type BaseModalArgs } from './private/base-modal';

export const DIALOG_SKINS = ['alert', 'primary', 'error'] as const;
export type Skin = (typeof DIALOG_SKINS)[number];
export type ButtonDefinition = { label: string; action: () => unknown; loading?: boolean; icon?: string };

export interface OSSDialogArgs extends BaseModalArgs {
  title: string;
  subtitle?: string;
  skin?: Skin;
  icon?: string;
  mainAction: ButtonDefinition;
  secondaryAction: ButtonDefinition;
}

const BTN_STYLE_MATCHER: Record<Skin, string> = {
  alert: 'alert',
  primary: 'primary',
  error: 'destructive'
};

export interface OSSDialogSignature {
  Args: OSSDialogArgs;
  Element: HTMLElement;
}

export default class OSSDialog extends BaseModal<OSSDialogSignature> {
  constructor(owner: Owner, args: OSSDialogArgs) {
    super(owner, args);

    assert(
      '[component][OSS::Dialog] The title parameter is mandatory',
      typeof args.title === 'string' || isSafeString(args.title)
    );
    assert('[component][OSS::Dialog] The mainAction parameter is mandatory', typeof args.mainAction === 'object');
    assert(
      '[component][OSS::Dialog] The secondaryAction parameter is mandatory',
      typeof args.secondaryAction === 'object'
    );
  }

  get skin(): Skin {
    return this.args.skin ?? 'alert';
  }

  get icon(): string {
    return this.args.icon ?? 'fa-warning';
  }

  get skinBtn(): string {
    return BTN_STYLE_MATCHER[this.skin];
  }

  @action
  onInit(elem: HTMLElement): void {
    this.initialize(elem, false);
  }
}
