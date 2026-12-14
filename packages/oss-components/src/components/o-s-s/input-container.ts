import { action } from '@ember/object';
import { next } from '@ember/runloop';
import Component from '@glimmer/component';

import type { FeedbackMessage } from '../../types';
import { ALLOWED_FEEDBACK_MESSAGE_TYPES } from '../../utils';

export type { FeedbackMessage };

export interface OSSInputContainerArgs {
  /** Value of the input */
  value?: string | null;
  /**
   * Disable the default input (when not passing an input named block)
   * @default false
   */
  disabled?: boolean;
  /** A success, warning or error message that will be displayed below the input-group. */
  feedbackMessage?: FeedbackMessage;
  /** An error message that will be displayed below the input-group. */
  errorMessage?: string;
  /** Allows setting the error style on the input without showing an error message. Useful for form validation. */
  hasError?: boolean;
  /** Placeholder of the input */
  placeholder?: string;
  /** Accessible name of the input, used when no visible label is associated with it */
  ariaLabel?: string;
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

export interface OSSInputContainerSignature<T extends OSSInputContainerArgs = OSSInputContainerArgs> {
  Args: T;
  Blocks: {
    /** Content rendered before the input */
    prefix: [];
    /** Replaces the default input */
    input: [];
    /** Content rendered after the input */
    suffix: [];
  };
  Element: HTMLElement;
}

export const AutocompleteValues = ['on', 'off'];

export default class OSSInputContainer<T extends OSSInputContainerArgs = OSSInputContainerArgs> extends Component<
  OSSInputContainerSignature<T>
> {
  get feedbackMessage(): FeedbackMessage | undefined {
    if (this.args.feedbackMessage && ALLOWED_FEEDBACK_MESSAGE_TYPES.includes(this.args.feedbackMessage.type)) {
      return this.args.feedbackMessage;
    }

    return undefined;
  }

  get messageIcon(): string | undefined {
    if (this.args.feedbackMessage?.type === 'success') return 'fa-check-circle';
    if (this.args.feedbackMessage?.type === 'warning') return 'fa-exclamation-circle';
    return undefined;
  }

  get containerClass(): string | undefined {
    if (this.args.errorMessage || this.args.hasError) return ' oss-input-container--errored';
    if (this.feedbackMessage) return ` oss-input-container--${this.feedbackMessage.type}`;
    return undefined;
  }

  get type(): string {
    return this.args.type ?? 'text';
  }

  get autocomplete(): 'on' | 'off' | 'new-password' {
    if (this.args.autocomplete === 'off') {
      return 'new-password';
    }

    return AutocompleteValues.includes(this.args.autocomplete ?? '') ? this.args.autocomplete! : 'on';
  }

  @action
  _onChange(value: string): void {
    if (this.args.onChange) {
      this.args.onChange(value);
    }
  }

  @action
  onPaste(event: ClipboardEvent): void {
    const element = event.target as HTMLInputElement;
    next(this, () => {
      this.args.onChange?.(
        this.replaceStringAtRange(
          element.value,
          element.selectionStart ?? 0,
          element.selectionEnd ?? 0,
          event.clipboardData?.getData('Text') ?? ''
        )
      );
    });
  }

  private replaceStringAtRange(s: string, start: number, end: number, substitute: string): string {
    return s.substring(0, start) + substitute + s.substring(end);
  }
}
