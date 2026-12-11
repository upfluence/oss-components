import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import ToastService from '../../services/toast';

export interface OSSCodeBlockArgs {
  /** Parameter to pass a code snippet */
  content: string;
  /**
   * Enable the Copy button. Will copy the code snippet to the clipboard
   * @default false
   */
  copyable?: boolean;
  /**
   * If enabled, the user will be able to scroll the code snippet. If disabled, the code snippet will be fixed to the
   * top and the inner shadow will be displayed.
   * @default false
   */
  scrollable?: boolean;
  /**
   * Takes a number as parameter. The component height will be set to this value. The collapse & uncollapse buttons will
   * be available. Uncollapsing will double the value passed in parameter.
   */
  collapseHeight?: number;
  /**
   * Message to display in the toast when the code snippet is copied to the clipboard. If not specified, no toast will
   * be displayed.
   */
  onCopyMessage?: string;
}

export interface OSSCodeBlockSignature {
  Args: OSSCodeBlockArgs;
  Element: HTMLElement;
}

export default class OSSCodeBlock extends Component<OSSCodeBlockSignature> {
  @tracked collapsable: boolean = false;
  @tracked collapsed: boolean = true;
  @tracked componentHeight: number = 0;
  @service declare toast: ToastService;

  constructor(owner: Owner, args: OSSCodeBlockArgs) {
    super(owner, args);
    if (!this.args.collapseHeight) {
      return;
    }

    this.componentHeight = this.args.collapseHeight;
    this.collapsable = true;
  }

  get heightStyle(): string | null {
    if (this.args.collapseHeight) {
      return `height: ${this.componentHeight}px;`;
    }
    return null;
  }

  get codeLineArray(): string[] {
    return (this.args.content || '').split(/\r?\n/);
  }

  @action
  copyToClipboard(): void {
    navigator.clipboard.writeText(this.args.content);
    if (this.args.onCopyMessage) {
      this.toast.success(this.args.onCopyMessage, '');
    }
  }

  @action
  collapse(): void {
    this.collapsed = true;
    this.componentHeight = this.componentHeight / 2;
  }

  @action
  uncollapse(): void {
    this.collapsed = false;
    this.componentHeight = this.componentHeight * 2;
  }
}
