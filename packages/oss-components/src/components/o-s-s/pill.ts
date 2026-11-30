import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export interface OSSPillArgs {
  /** Content of the pill */
  label: string;
  /**
   * Displays the selected version of the pill
   * @default false
   */
  selected: boolean;
  /** Displays a Fontawesome icon on the left using a Fontawesome class, for example: far fa-envelope-open */
  icon?: string;
  /**
   * Displays the disabled version of the pill
   * @default false
   */
  disabled?: boolean;
}

export interface OSSPillSignature<T extends OSSPillArgs = OSSPillArgs> {
  Args: T;
  Element: HTMLElement;
}

export default class OSSPill<T extends OSSPillArgs = OSSPillArgs> extends Component<OSSPillSignature<T>> {
  constructor(owner: Owner, args: T) {
    super(owner, args);

    this.validateArgs(args);
  }

  protected validateArgs(args: OSSPillArgs): void {
    assert('[component][OSS::Pill] You must pass a @label argument.', args.label);
  }

  get computedClasses(): string {
    const computedClasses = ['oss-pill'];

    if (this.args.selected) {
      computedClasses.push('oss-pill--selected');
    }

    if (this.args.disabled) {
      computedClasses.push('oss-pill--disabled');
    }

    return computedClasses.join(' ');
  }
}
