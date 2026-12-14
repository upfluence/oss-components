import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export const TEXT_AREA_RESIZE_OPTIONS = ['vertical', 'horizontal', 'none'] as const;
export type textAreaResizeOptions = (typeof TEXT_AREA_RESIZE_OPTIONS)[number];

export interface OSSTextAreaArgs {
  /**
   * Number of rows displayed in the textarea
   * @default 2
   */
  rows?: number;
  /** Maximum number of characters allowed in the textarea. Unlimited when omitted. */
  maxLength?: number;
  /** Direction in which the textarea can be resized. When unset, it can be resized in both directions. */
  resize?: textAreaResizeOptions;
  /** Value of the textarea */
  value?: string;
  /**
   * Disable the default textarea
   * @default false
   */
  disabled?: boolean;
  /** An error message that will be displayed below the textarea-group. */
  errorMessage?: string;
  /**
   * Indicates if the textarea has an error state (adds danger-500 border)
   * @default false
   */
  hasError?: boolean;
  /** Placeholder of the textarea */
  placeholder?: string;
  /** Accessible name of the input, used when no visible label is associated with it */
  ariaLabel?: string;
  /** Method called every time the textarea is updated */
  onChange?(value: string): void;
}

export interface OSSTextAreaSignature<T extends OSSTextAreaArgs = OSSTextAreaArgs> {
  Args: T;
  Element: HTMLElement;
}

export default class OSSTextArea<T extends OSSTextAreaArgs = OSSTextAreaArgs> extends Component<
  OSSTextAreaSignature<T>
> {
  constructor(owner: Owner, args: T) {
    super(owner, args);

    if (this.args.resize) {
      assert(
        '[component][OSS::TextArea] The @resize parameter should be a value of resize',
        ['vertical', 'horizontal', 'none'].includes(this.args.resize)
      );
    }
  }

  get rows(): number {
    return this.args.rows || 2;
  }

  get resize(): textAreaResizeOptions | undefined {
    return this.args.resize;
  }

  get hasError(): boolean {
    return this.args.hasError || !!this.args.errorMessage;
  }

  get computedClass(): string {
    const classes: string[] = [];
    if (this.resize === 'vertical') classes.push('oss-textarea--resize-v');
    else if (this.resize === 'horizontal') classes.push('oss-textarea--resize-h');
    else if (this.resize === 'none') classes.push('oss-textarea--resize-none');
    if (this.hasError) classes.push('oss-textarea--errored');

    return classes.join(' ');
  }

  @action
  _onChange(value: string): void {
    this.args.onChange?.(value);
  }
}
