import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSArrayInputArgs {
  /**
   * An array of values which will be displayed as deletable items
   * @default []
   */
  values?: string[];
  /**
   * An array of keyboard event keys that can be used to trigger an entry validation in addition to Enter
   * @default []
   */
  keyboardTriggers?: string[];
  /** An error message that will be displayed below the input-group. */
  errorMessage?: string;
  /**
   * Disables the default input (when not passing an input named block)
   * @default false
   */
  disabled?: boolean;
  /**
   * The method that validates the current content of the input. If the result is true, then on enter, the input is
   * added to the values array.
   */
  validator?: (value: string) => boolean;
  /**
   * A callback that sends the new array to the parent component when the input is changed (adding or removing items)
   */
  onChange?: (values: string[]) => void;
  /** The placeholder to show when the input is empty */
  placeholder?: string;
  /** Accessible name of the input, used when no visible label is associated with it */
  ariaLabel?: string;
}

export interface OSSArrayInputSignature {
  Args: OSSArrayInputArgs;
  Element: HTMLElement;
}

const DEFAULT_KEYBOARD_TRIGGERS = ['Enter'];

export default class OSSArrayInput extends Component<OSSArrayInputSignature> {
  @tracked currentValue = '';
  @tracked items: string[] = [];

  constructor(owner: Owner, args: OSSArrayInputArgs) {
    super(owner, args);
    if (this.args.values) {
      this.items = this.args.values;
    }
  }

  get computedClasses(): string {
    const arr: string[] = ['array-input-container'];

    if (this.args.disabled) {
      arr.push('array-input-container--disabled');
    }

    if (this.args.errorMessage) {
      arr.push('array-input-container--errored');
    }

    return arr.join(' ');
  }

  get keyboardTriggers(): string[] {
    return DEFAULT_KEYBOARD_TRIGGERS.concat(this.args.keyboardTriggers || []);
  }

  private _triggerComponentRedraw(): void {
    this.items = [...this.items];
  }

  private _addEntry() {
    this.items.push(this.currentValue);
    this._triggerComponentRedraw();
    this.currentValue = '';
    this._onChange();
  }

  private _validateEntry(): void {
    if (!this.args.validator || this.args.validator(this.currentValue)) {
      this._addEntry();
    }
  }

  private _editPreviousEntry(): void {
    this.currentValue = <string>this.items.pop();
    this._triggerComponentRedraw();
    this._onChange();
  }

  private _onChange(): void {
    if (this.args.onChange) {
      this.args.onChange(this.items);
    }
  }

  @action
  validateTagOnClickOutside(): void {
    if (this.currentValue.length > 0) this._validateEntry();
    else this._onChange();
  }

  @action
  keyListener(keyboardEvent: KeyboardEvent): void {
    if (this.keyboardTriggers.includes(keyboardEvent.key) && this.currentValue.length > 0) {
      keyboardEvent.preventDefault();
      this._validateEntry();
    } else if (this.currentValue.length === 0 && this.items.length > 0 && keyboardEvent.code === 'Backspace') {
      this._editPreviousEntry();
    }
  }

  @action
  removeItem(index: number): void {
    this.items.splice(index, 1);
    this._triggerComponentRedraw();
    this._onChange();
  }
}
