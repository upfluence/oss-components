import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export interface ToggleSwitchArgs {
  /**
   * The value applied to the input/switch
   * @default false
   */
  value: boolean;
  /**
   * Disables the toggle switch
   * @default false
   */
  disabled?: boolean;
  /** A callback that sends the new value back to the parent component */
  onChange: (value: boolean, event: Event) => void;
}

export interface ToggleSwitchSignature {
  Args: ToggleSwitchArgs;
  Element: HTMLElement;
}

export default class OSSToggleSwitchComponent extends Component<ToggleSwitchSignature> {
  constructor(owner: Owner, args: ToggleSwitchArgs) {
    super(owner, args);

    assert('[component][OSS::ToggleSwitch] Please provide an onChange action', args.onChange);
    assert(
      `[component][OSS::ToggleSwitch] Please provide a boolean @value. @value is ${typeof args.value}`,
      typeof args.value === 'boolean'
    );
    assert(
      `[component][OSS::ToggleSwitch] Please provide a boolean @disabled. @disabled is ${typeof args.disabled}`,
      typeof args.disabled === 'undefined' ? true : typeof args.disabled === 'boolean'
    );
  }

  @action
  switchState(event: MouseEvent): void {
    if (!this.args.disabled) {
      this.args.onChange(!this.args.value, event);
    }
  }
}
