import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSNumberInputArgs {
  /**
   * The starting value the input will take.
   * @default 0
   */
  value?: number;
  /** The minimum value the number can be. */
  min?: number;
  /** The maximum value the number can be. */
  max?: number;
  /**
   * The increase & decrease value of each button press.
   * @default 1
   */
  step?: number;
  /** The tooltip to render when the minimum is reached */
  minReachedTooltip?: string;
  /** The tooltip to render when the maximum is reached */
  maxReachedTooltip?: string;
  /**
   * Disables all the buttons and the input field.
   * @default false
   */
  disabled?: boolean;
  /** A callback that sends back the new value of the input */
  onChange?(value: number): void;
}

export interface OSSNumberInputSignature<T extends OSSNumberInputArgs = OSSNumberInputArgs> {
  Args: T;
  Element: HTMLElement;
}

const NUMERIC_ONLY = /^[0-9]$/i;
const DEFAULT_VALUE = 0;
const AUTHORIZED_KEYS = ['Backspace', 'Delete', 'Tab', 'Shift', 'Control', '-'];
const INCREASE_VALUE_KEYS = ['ArrowUp', 'ArrowRight'];
const DECREASE_VALUE_KEYS = ['ArrowDown', 'ArrowLeft'];
const BASE_INPUT_PIXEL_WIDTH = 40;
const CHAR_PIXEL_WIDTH = 7;

export default class OSSNumberInput<T extends OSSNumberInputArgs = OSSNumberInputArgs> extends Component<
  OSSNumberInputSignature<T>
> {
  @tracked localValue: number = this.args.value || DEFAULT_VALUE;
  @tracked reachedTooltip: string | null = null;
  @tracked inputElement: HTMLElement | null = null;

  get step(): number {
    return this.args.step || 1;
  }

  get dynamicWidth(): any {
    return `width: ${BASE_INPUT_PIXEL_WIDTH + ('' + this.localValue).length * CHAR_PIXEL_WIDTH}px`;
  }

  get isMinDisabled(): boolean {
    return Number(this.localValue) === this.args.min;
  }

  get isMaxDisabled(): boolean {
    return Number(this.localValue) === this.args.max;
  }

  get minTooltipTitle(): string | undefined {
    return Number(this.localValue) === this.args.min ? this.args.minReachedTooltip : undefined;
  }

  get maxTooltipTitle(): string | undefined {
    return Number(this.localValue) === this.args.max ? this.args.maxReachedTooltip : undefined;
  }

  @action
  registerInputElement(el: HTMLElement): void {
    this.inputElement = el.querySelector('input');
  }

  @action
  keyParser(event: KeyboardEvent): void {
    if (INCREASE_VALUE_KEYS.find((key: string) => key === event.key)) {
      this.increaseValue(event);
      event.preventDefault();
      return;
    } else if (DECREASE_VALUE_KEYS.find((key: string) => key === event.key)) {
      this.decreaseValue(event);
      event.preventDefault();
      return;
    }
    if (!NUMERIC_ONLY.test(event.key) && !AUTHORIZED_KEYS.find((key: string) => key === event.key)) {
      event.preventDefault();
    } else {
      this.notifyChanges();
    }
  }

  @action
  checkUserInput(): void {
    if (this.args.min !== undefined && Number(this.localValue) < this.args.min) {
      this.localValue = this.args.min;
    }
    if (this.args.max !== undefined && Number(this.localValue) > this.args.max) {
      this.localValue = this.args.max;
    }
    this.notifyChanges();
  }

  @action
  increaseValue(event: PointerEvent | KeyboardEvent): void {
    if (this.inputElement) this.inputElement.focus();
    if (!(this.args.max === undefined || Number(this.localValue) + this.step <= this.args.max)) {
      return;
    }

    this.localValue = Number(this.localValue) + (event.shiftKey ? this.step * 2 : this.step);
    this.checkUserInput();
  }

  @action
  decreaseValue(event: PointerEvent | KeyboardEvent): void {
    if (this.inputElement) this.inputElement.focus();
    if (!(this.args.min === undefined || Number(this.localValue) - this.step >= this.args.min)) {
      return;
    }

    this.localValue = Number(this.localValue) - (event.shiftKey ? this.step * 2 : this.step);
    this.checkUserInput();
  }

  @action
  notifyChanges(): void {
    this.args.onChange?.(Number(this.localValue));
  }
}
