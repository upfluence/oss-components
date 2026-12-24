import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { IntlService } from 'ember-intl';

import ToastService from '../../services/toast';
import type { SizeType } from './button';

export interface OSSCopyArgs {
  /** The value to copy in the clipboard */
  value: string;
  /**
   * Set the copy button size. Note, this only applies when inline is false.
   * @default 'sm'
   */
  size?: SizeType;
  /**
   * Set to true for inline copy
   * @default false
   */
  inline?: boolean;
  /**
   * Set the custom icon
   * @default 'far fa-copy'
   */
  icon?: string;
  /**
   * Set the custom tooltip value
   * @default 'Copy'
   */
  tooltip?: string;
  /**
   * Enables a green checkmark animation (3 seconds) when the user clicks on the button. It also disables the
   * success feedback toast.
   * @default false
   */
  animated?: boolean;
}

export interface OSSCopySignature {
  Args: OSSCopyArgs;
  Element: HTMLElement;
}

export default class OSSCopy extends Component<OSSCopySignature> {
  @service declare intl: IntlService;
  @service declare toast: ToastService;

  @tracked accessibleClipboard: boolean = false;
  @tracked inline: boolean;
  @tracked animated: boolean;
  @tracked showCheckmark: boolean = false;

  constructor(owner: Owner, args: OSSCopyArgs) {
    super(owner, args);

    this.inline = this.args.inline ?? false;
    this.animated = this.args.animated ?? false;

    if (!(window as any).chrome && !isTesting()) {
      this.accessibleClipboard = true;
      return;
    }

    navigator.permissions
      .query({ name: 'clipboard-write' as PermissionName })
      .then(({ state }) => {
        this.accessibleClipboard = state === 'granted';
      })
      .catch(() => {});
  }

  get icon(): string {
    return this.showCheckmark ? 'far fa-check' : (this.args.icon ?? 'far fa-copy');
  }

  get size(): SizeType {
    return this.args.size ?? 'sm';
  }

  get tooltip(): string {
    return this.args.tooltip ?? this.intl.t('oss-components.copy.tooltip');
  }

  @action
  copy(event: PointerEvent): void {
    event.stopPropagation();

    navigator.clipboard
      .writeText(this.args.value)
      .then(() => {
        if (this.animated) {
          this.showCheckmark = true;
          return;
        }

        this.toast.info(
          this.intl.t('oss-components.copy.success.subtitle'),
          this.intl.t('oss-components.copy.success.title')
        );
      })
      .catch(() => {
        this.toast.error(
          this.intl.t('oss-components.copy.error.subtitle'),
          this.intl.t('oss-components.copy.error.title')
        );
      });
  }

  @action
  resetCheckmarkOnAnimationEnd(): void {
    this.showCheckmark = false;
  }
}
