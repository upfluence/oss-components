import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

import { isSafeString } from '../../utils';

export interface TogglableSectionArgs {
  /** Title */
  title: string | ReturnType<typeof htmlSafe>;
  /**
   * Whether the section is toggled on or not
   * @default false
   */
  toggled: boolean;
  /**
   * Whether the toggle switch is displayed and the section can be toggled from the header
   * @default true
   */
  switchable?: boolean;
  /** URL pointing to an image to use as icon */
  iconUrl?: string;
  /** A font-awesome icon string that will be displayed. (e.g. "far fa-hourglass") */
  icon?: string;
  /** Displays a font-awesome icon in a default OSS::Badge */
  badgeIcon?: string;
  /** Subtitle */
  subtitle?: string;
  /**
   * Adjust the size of the component. Currently available options are `sm` and `md`.
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /** Whether the toggle is disabled or not */
  disabled?: boolean;
  /** Action to run when a user toggles on/off the section */
  onChange(value: boolean): void;
}

export interface TogglableSectionSignature {
  Args: TogglableSectionArgs;
  Blocks: {
    /** Actions rendered in the header */
    'header-actions': [];
    /** Content displayed when the section is toggled on */
    contents: [];
  };
  Element: HTMLElement;
}

export default class OSSTogglableSection extends Component<TogglableSectionSignature> {
  constructor(owner: Owner, args: TogglableSectionArgs) {
    super(owner, args);

    assert(
      '[OSS::TogglableSection] The @title parameter is mandatory',
      typeof args.title === 'string' || isSafeString(args.title)
    );
    assert('[OSS::TogglableSection] The @toggled parameter is mandatory', typeof args.toggled === 'boolean');
    assert('[OSS::TogglableSection] The @onChange function is mandatory', args.onChange);
  }

  get paddingClass(): 'padding-px-12' | 'padding-px-18' {
    return this.args.size === 'sm' ? 'padding-px-12' : 'padding-px-18';
  }

  get isSwitchable(): boolean {
    return this.args.switchable ?? true;
  }

  @action
  onHeaderClick(): void {
    if (this.args.disabled || !this.isSwitchable) return;
    this.args.onChange(!this.args.toggled);
  }

  @action
  noop(): void {}
}
