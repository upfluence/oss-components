import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export type Toggle = {
  value: string;
  label: string;
  icon?: string;
  image?: string;
};

export interface OSSToggleButtonsArgs {
  /** An array of toggles passed to the component */
  toggles: Toggle[];
  /** Value selected */
  selectedToggle: string | null;
  /** Disabled state */
  disabled?: boolean;
  /** Action triggered when selecting a new toggle */
  onSelection(selectedToggle: string): void;
}

export interface OSSToggleButtonsSignature<T extends OSSToggleButtonsArgs = OSSToggleButtonsArgs> {
  Args: T;
  Element: HTMLElement;
}

export default class OSSToggleButtons<T extends OSSToggleButtonsArgs = OSSToggleButtonsArgs> extends Component<
  OSSToggleButtonsSignature<T>
> {
  constructor(owner: Owner, args: T, preventDefaultAssertions?: boolean) {
    super(owner, args);

    if (preventDefaultAssertions) return;

    assert(
      '[component][OSS::ToggleButtons] The @toggles parameter of type Toggle[] is mandatory',
      this.args.toggles instanceof Array
    );

    assert(
      '[component][OSS::ToggleButtons] The @onSelection parameter of type function is mandatory',
      typeof args.onSelection === 'function'
    );

    assert(
      '[component][OSS::ToggleButtons] The @selectedToggle parameter of type string or null is mandatory',
      args.selectedToggle === null || typeof args.selectedToggle === 'string'
    );

    assert(
      '[component][OSS::ToggleButtons] The @selectedToggle parameter should be null or a value of toggles',
      args.selectedToggle === null || args.toggles.map((item) => item.value).includes(args.selectedToggle)
    );
  }

  @action
  onSelectToggle(selectedToggle: string): void {
    if (this.args.disabled) return;
    if (this.args.selectedToggle !== selectedToggle) {
      this.args.onSelection(selectedToggle);
    }
  }
}
