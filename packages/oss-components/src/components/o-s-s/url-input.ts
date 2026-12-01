import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type IntlService from 'ember-intl/services/intl';

export interface OSSUrlInputArgs {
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
  /** A regex that will be used to validate the input */
  validationRegex?: RegExp;
  /** Method called every time the input is updated */
  onChange?(value: string, isValid: boolean): void;
}

export interface OSSUrlInputSignature {
  Args: OSSUrlInputArgs;
  Element: HTMLElement;
}

export default class OSSUrlInput extends Component<OSSUrlInputSignature> {
  @service declare intl: IntlService;
  @tracked validInput: boolean = true;

  get errorLabel(): string {
    if (!this.validInput)
      return this.args?.errorMessage || this.intl.t('oss-components.url-input.default_format_error');
    return '';
  }

  @action
  onInputChanged(newValue: string): void {
    if (this.args.validationRegex) {
      this.validInput = this.args.validationRegex.test(newValue);
    }
    this.args.onChange?.(newValue, this.validInput);
  }
}
