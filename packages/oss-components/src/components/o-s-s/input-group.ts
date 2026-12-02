import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export interface OSSInputGroupArgs {
  /** Value of the input */
  value?: string;
  /**
   * Disable the default input (when not passing an input named block)
   * @default false
   */
  disabled?: boolean;
  /** An error message that will be displayed below the input-group. */
  errorMessage?: string;
  /** Placeholder of the input */
  placeholder?: string;
  /** The prefix label added to the input-group */
  prefix?: string;
  /** The suffix label added to the input-group */
  suffix?: string;
  /**
   * The input type
   * @default 'text'
   */
  type?: string;
  /**
   * The autocomplete attribute of the input
   * @default 'on'
   */
  autocomplete?: 'on' | 'off';
  /** Method called every time the input is updated */
  onChange?(value: string): void;
}

export interface OSSInputGroupSignature {
  Args: OSSInputGroupArgs;
  Element: HTMLElement;
}

export default class OSSInputGroup extends Component<OSSInputGroupSignature> {
  constructor(owner: Owner, args: OSSInputGroupArgs) {
    super(owner, args);

    assert(
      '[component][OSS::InputGroup] No @prefix or @suffix parameter were passed. If you are not going to use any, you should use an OSS::InputContainer.',
      args.prefix || args.suffix
    );
  }

  get type(): string {
    return this.args.type ?? 'text';
  }
}
