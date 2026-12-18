import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { IntlService } from 'ember-intl';

import type { FeedbackMessage } from '../../types';

export interface OSSEmailInputArgs {
  /** Value of the email input */
  value: string | null;
  /**
   * Value of the placeholder
   * @default 'e.g., john.doe@example.com'
   */
  placeholder?: string;
  /** A success, warning or error message that will be displayed below the input-group. */
  feedbackMessage?: FeedbackMessage;
  /** Error message that is displayed when the email pattern is invalid */
  errorMessage?: string;
  /**
   * Whether or not to validate the email format with the RegEx
   * @default true
   */
  validateFormat?: boolean;
  /**
   * Whether or not to enable autocomplete for the email input
   * @default 'on'
   */
  autocomplete?: 'on' | 'off';
  /** A callback that indicates whether or not the current input matches the regex */
  validates?(isPassing: boolean): void;
  /** A callback that sends the new value to the parent component when the input is changed */
  onChange?(value: string | null): void;
}

export interface OSSEmailInputSignature {
  Args: OSSEmailInputArgs;
  Element: HTMLElement;
}

export const EMAIL_REGEXP = new RegExp(
  // eslint-disable-next-line no-control-regex
  /^(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/
);

export default class OSSEmailInput extends Component<OSSEmailInputSignature> {
  @service declare intl: IntlService;

  private _runValidation: boolean = true;

  @tracked hasRegexError: boolean = false;

  constructor(owner: Owner, args: OSSEmailInputArgs) {
    super(owner, args);

    assert('[component][OSS::EmailInput] The @value parameter is mandatory', typeof args.value !== 'undefined');

    if (typeof args.validateFormat === 'boolean') this._runValidation = args.validateFormat;
  }

  get placeholder(): string {
    return this.args.placeholder ?? this.intl.t('oss-components.email-input.placeholder');
  }

  get regexError(): string | null {
    return this.hasRegexError ? this.intl.t('oss-components.email-input.regex_error') : null;
  }

  get errorMessage(): string | null {
    return this.args.errorMessage || this.regexError;
  }

  @action
  validateInput(): void {
    this.hasRegexError = false;
    this.args.onChange?.(this.args.value ? this.args.value.toLowerCase() : this.args.value);

    if (!this._runValidation || !this.args.value) this.args.validates?.(true);
    else if (!EMAIL_REGEXP.test(this.args.value)) {
      this.hasRegexError = true;
      this.args.validates?.(false);
    } else this.args.validates?.(true);
  }
}
