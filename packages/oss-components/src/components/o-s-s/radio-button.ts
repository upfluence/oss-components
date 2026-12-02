import { action } from '@ember/object';
import Component from '@glimmer/component';

export interface OSSRadioButtonArgs {
  /**
   * Whether the radio-button is selected or not
   * @default false
   */
  selected: boolean;
  /**
   * Defines whether the radio-button is in a disabled state or not
   * @default false
   */
  disabled?: boolean;
  /** A callback that sends the new value of the radio-button. */
  onChange?(newValue: boolean): void;
}

export interface OSSRadioButtonSignature {
  Args: OSSRadioButtonArgs;
  Element: HTMLElement;
}

export default class OSSRadioButton extends Component<OSSRadioButtonSignature> {
  @action
  onSelection(): void {
    if (!this.args.disabled) {
      this.args.onChange?.(!this.args.selected);
    }
  }
}
