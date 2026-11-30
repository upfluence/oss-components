import Component from '@glimmer/component';

export interface OSSTipArgs {
  /** Text content of the tip */
  label: string;
  /**
   * Applies a blue background to the tip
   * @default false
   */
  active: boolean;
  /** Icon placed before the tip if any. Font Awesome class, for example: fa-envelope-open */
  icon?: string;
  /**
   * Makes the label bold if true
   * @default false
   */
  important?: boolean;
  /**
   * Adjust size
   * @default 'sm'
   */
  size?: 'sm' | 'md';
}

export interface OSSTipSignature {
  Args: OSSTipArgs;
  Blocks: {
    /** Replaces the icon */
    'custom-icon': [];
  };
  Element: HTMLElement;
}

export default class Tip extends Component<OSSTipSignature> {
  get labelSize(): 'sm' | 'md' {
    return this.args.size ?? 'sm';
  }
}
