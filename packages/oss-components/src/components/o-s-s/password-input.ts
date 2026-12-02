import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isEmpty } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { FeedbackMessage } from './input-container';

export type ValidatorSet = Record<string, { labelKey: string; regex: RegExp }>;
export const INPUT_VALIDATORS: ValidatorSet = {
  uppercase: { labelKey: 'oss-components.password-input.validators.uppercase', regex: /(?=.*[A-Z]).*/ },
  number: { labelKey: 'oss-components.password-input.validators.number', regex: /(?=.*\d).*/ },
  length: { labelKey: 'oss-components.password-input.validators.length', regex: /.{8,}/ }
};

export interface OSSPasswordInputArgs {
  /** Value of the password input */
  value: string | null;
  /**
   * Value of the placeholder
   * @default '••••••••••••'
   */
  placeholder?: string;
  /** Accessible name of the input, used when no visible label is associated with it */
  ariaLabel?: string;
  /** Error message that is displayed when the password pattern is invalid */
  errorMessage?: string;
  /** A success, warning or error message that will be displayed below the input-group. */
  feedbackMessage?: FeedbackMessage;
  /** Whether or not the input is disabled */
  disabled?: boolean;
  /**
   * Whether or not the input should have autocomplete enabled. If set to "off", it will use "new-password" to prevent
   * browsers from filling in the password. It can be set to any custom value if needed.
   * @default 'current-password'
   */
  autocomplete?: 'on' | 'off' | string;
  /**
   * A callback that indicates whether or not the current input matches the regex. It also enables the input validation.
   */
  validates?(isPassing: boolean): void;
  /**
   * An optional parameter that allows to overwrite the Validator set that is used by the component. The original set is
   * exported and is available for external usage.
   */
  validatorSet?: ValidatorSet;
}

export interface OSSPasswordInputSignature {
  Args: OSSPasswordInputArgs;
  Element: HTMLElement;
}

type InputValidator = 'uppercase' | 'number' | 'length';
type ValidationState = 'default' | 'error' | 'success';
type ValidationStateClass = 'font-color-gray-500' | 'font-color-success-500' | 'font-color-error-500';
type ValidationStateIcon = 'fa-circle-dashed' | 'fa-times' | 'fa-check';
type ValidationTemplateAttributes = {
  state: ValidationState;
  labelKey: string;
  labelClass: ValidationStateClass;
  iconClass: ValidationStateClass;
};

const STATE_ICON_CLASS_MAPPING: Record<ValidationState, ValidationStateClass> = {
  default: 'font-color-gray-500',
  success: 'font-color-success-500',
  error: 'font-color-error-500'
};
const STATE_FONT_CLASS_MAPPING: Record<ValidationState, ValidationStateClass> = {
  default: 'font-color-gray-500',
  success: 'font-color-success-500',
  error: 'font-color-gray-500'
};
const STATE_ICON_MAPPING: Record<ValidationState, ValidationStateIcon> = {
  default: 'fa-circle-dashed',
  success: 'fa-check',
  error: 'fa-times'
};

export default class OSSPasswordInput extends Component<OSSPasswordInputSignature> {
  @service intl: any;
  @tracked regexError: string | null = null;
  @tracked visibility: 'text' | 'password' = 'password';

  private runValidation: boolean = typeof this.args.validates === 'function';

  constructor(owner: Owner, args: OSSPasswordInputArgs) {
    super(owner, args);

    assert('[component][OSS::PasswordInput] The @value parameter is mandatory', typeof this.args.value !== 'undefined');
  }

  get placeholder(): string {
    return this.args.placeholder ?? this.intl.t('oss-components.password-input.placeholder');
  }

  get validatorSet(): ValidatorSet {
    return this.args.validatorSet ?? INPUT_VALIDATORS;
  }

  get inputValidators(): string[] {
    return Object.keys(this.validatorSet);
  }

  get visibilityIcon(): 'fa-eye' | 'fa-eye-slash' {
    if (this.visibility === 'password') {
      return 'fa-eye';
    }
    return 'fa-eye-slash';
  }

  get errorMessage(): string | null {
    return this.args.validates ? null : (this.args.errorMessage ?? this.regexError);
  }

  get validationIcons(): { state: ValidationState; icon: ValidationStateIcon }[] {
    return Object.keys(STATE_ICON_MAPPING).map((state: ValidationState) => {
      return {
        state,
        icon: STATE_ICON_MAPPING[state]
      };
    });
  }

  get autocomplete(): string {
    if (this.args.autocomplete === 'off') {
      return 'new-password';
    }
    if (this.args.autocomplete) return this.args.autocomplete;

    return 'current-password';
  }

  validatorAttributes = helper((_, { type }: { type: InputValidator }): ValidationTemplateAttributes => {
    const state = this.validationStateFromRegex(this.validatorSet[type]!.regex);
    return {
      labelKey: this.validatorSet[type]!.labelKey,
      labelClass: STATE_FONT_CLASS_MAPPING[state],
      iconClass: STATE_ICON_CLASS_MAPPING[state],
      state
    };
  });

  validationIconVisibility = helper(
    (
      _,
      { validator, state }: { validator: ValidationTemplateAttributes; state: ValidationState }
    ): 'visible' | 'invisible' => {
      return validator.state === state ? 'visible' : 'invisible';
    }
  );

  @action
  validateInput(event: InputEvent): void {
    const value = (event?.target as HTMLInputElement)?.value;
    this.regexError = '';
    if (!this.runValidation || !value) {
      this.args.validates?.(true);
    } else if (!this.testAllValidators(value)) {
      this.regexError = this.intl.t('oss-components.password-input.regex_error');
      this.args.validates?.(false);
    } else {
      this.args.validates?.(true);
    }
  }

  @action
  toggleVisibility(): void {
    this.visibility = this.visibility === 'password' ? 'text' : 'password';
  }

  private testAllValidators(value: string): boolean {
    return this.inputValidators.every((key: InputValidator) => {
      if (!this.validatorSet[key]) return false;
      return this.validatorSet[key]!.regex.test(value!);
    });
  }

  private validationStateFromRegex(regex: RegExp): ValidationState {
    if (isEmpty(this.args.value)) return 'default';
    return regex.test(this.args.value!) ? 'success' : 'error';
  }
}
