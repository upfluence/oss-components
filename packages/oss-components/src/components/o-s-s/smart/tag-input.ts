import { action } from '@ember/object';
import { service } from '@ember/service';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { IntlService } from 'ember-intl';

import type { TagType } from './tag';

export type Keyword = {
  value: string;
  type: TagType;
};

export interface OSSSmartTagInputArgs {
  /** The current value of the input field. */
  value: string;
  /** Callback triggered when a key is pressed. Called with a `{ value, type }` object when Enter is pressed. */
  onKeydown(keyword: Keyword): void;
  /**
   * Whether the input is in a loading state (shows animated overlay).
   * @default false
   */
  loading?: boolean;
  /**
   * If true, applies error styling to the input.
   * @default false
   */
  hasError?: boolean;
  /** The placeholder to show when the input is empty */
  placeholder?: string;
  /** Accessible name of the input, used when no visible label is associated with it */
  ariaLabel?: string;
}

export interface OSSSmartTagInputSignature {
  Args: OSSSmartTagInputArgs;
  Element: HTMLElement;
}

export default class OSSSmartTagInput extends Component<OSSSmartTagInputSignature> {
  @service declare intl: IntlService;

  @tracked inputValue: string = this.args.value || '';
  @tracked isInputFocused: boolean = false;
  @tracked lastFocusInTime: number = 0;
  declare element: HTMLElement;

  get keywordInputClasses(): string {
    const classes = ['tag-input'];
    if (this.isInputFocused) {
      classes.push('tag-input--focus');
    }
    if (isBlank(this.inputValue)) {
      classes.push('tag-input--empty');
    }
    if (this.args.hasError) {
      console.log('input has error');
      classes.push('tag-input--error');
    }
    return classes.join(' ');
  }

  get placeholder(): string {
    return this.args.placeholder ?? this.intl.t('oss-components.smart.tag_input.placeholder');
  }

  get hiddenSpanValue(): string {
    return this.inputValue || this.isInputFocused ? this.inputValue : this.placeholder;
  }

  @action
  registerElement(element: HTMLElement): void {
    this.element = element;
  }

  @action
  onClickQueryBuilder(): void {
    this.focusKeywordInput();
  }

  @action
  onFocusin(): void {
    this.lastFocusInTime = Date.now();
    this.isInputFocused = true;
  }

  @action
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === 'Tab') {
      this.formatAndNotify();
    }
  }

  @action
  onClickOutside(_: any, event: Event): void {
    if (Date.now() - this.lastFocusInTime < 150) {
      return;
    }
    if (!this.isInputFocused) return;
    this.isInputFocused = false;
    if (isBlank(this.inputValue)) return;
    event.stopImmediatePropagation();
    this.formatAndNotify();
  }

  private formatAndNotify(): void {
    if (this.inputValue.trim().length > 0) {
      let type: TagType = 'keyword';
      if (this.inputValue.startsWith('@')) {
        type = 'mention';
      } else if (this.inputValue.startsWith('#')) {
        type = 'hashtag';
      }
      const keyword = { value: this.inputValue.trim(), type };
      this.args.onKeydown(keyword);
      this.inputValue = '';
    }
  }

  private focusKeywordInput(): void {
    (this.element.querySelector('[data-control-name="tag-input"]') as HTMLInputElement)?.focus();
  }
}
