import Component from '@glimmer/component';

export interface OSSLayoutNavbarNavItemArgs {
  /** Font Awesome class, for example: far fa-envelope-open */
  icon: string;
  /** Text content of the navbar item */
  label: string;
  /** Displays the item as active */
  active?: boolean;
}

export interface OSSLayoutNavbarNavItemSignature {
  Args: OSSLayoutNavbarNavItemArgs;
  Blocks: {
    /** Content rendered after the label */
    extra: [];
  };
  Element: HTMLElement;
}

export default class OSSLayoutNavbarNavItem extends Component<OSSLayoutNavbarNavItemSignature> {}
