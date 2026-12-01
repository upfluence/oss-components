import { action } from '@ember/object';
import { service } from '@ember/service';
import Component from '@glimmer/component';

import type IntlService from 'ember-intl/services/intl';

import { onlyNumeric } from '../../utils/keyboard';

export interface OSSSearchFieldArgs {
  /** Value of the input */
  value: string;
  /** Placeholder of the input */
  placeholder?: string;
  /**
   * Input type
   * @default 'text'
   */
  type?: string;
  /** Method called every time the input is updated */
  onChange(value: string): void;
}

export interface OSSSearchFieldSignature {
  Args: OSSSearchFieldArgs;
  Element: HTMLElement;
}

export default class OSSSearchFieldComponent extends Component<OSSSearchFieldSignature> {
  @service declare intl: IntlService;

  get placeholder(): string {
    return this.args.placeholder ?? this.intl.t('oss-components.search_field.placeholder');
  }

  get type(): string {
    return this.args.type ?? 'text';
  }

  @action
  onClearSearch(event: Event): void {
    event.stopPropagation();
    this.args.onChange('');
  }

  @action
  onChange(event: Event): void {
    this.args.onChange((event.target as HTMLInputElement).value);
  }

  @action
  setupOnlyNumericListener(element: HTMLElement): void {
    if (this.type !== 'number') return;
    const input: HTMLInputElement | null = element.querySelector('input');
    input?.addEventListener('keydown', onlyNumeric);
  }

  @action
  teardownOnlyNumericListener(element: HTMLElement): void {
    if (this.type !== 'number') return;
    const input: HTMLInputElement | null = element.querySelector('input');
    input?.removeEventListener('keydown', onlyNumeric);
  }
}
