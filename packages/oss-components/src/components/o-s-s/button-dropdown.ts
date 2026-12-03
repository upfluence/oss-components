import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSButtonDropdownArgs {
  /** The icon displayed left to the button label. Font Awesome class, for example: far fa-user */
  icon?: string;
  /**
   * Makes the button shape squared
   * @default false
   */
  square?: boolean;
  /**
   * Hides the dropdown arrow icon
   * @default false
   */
  hideArrow?: boolean;
  /** The label of the button */
  label?: string;
  /**
   * Adjust the size of the button
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /**
   * Replaces the icon with a spinner, and blocks opening the dropdown and the main action
   * @default false
   */
  loading?: boolean;
  /** An action that is triggered on click in the left part of the button. */
  mainAction?(): void;
}

export interface OSSButtonDropdownSignature {
  Args: OSSButtonDropdownArgs;
  Blocks: {
    /** The dropdown's items. Elements with the `oss-button-dropdown__item` class close the dropdown on click. */
    items: [];
  };
  Element: HTMLElement;
}

export default class OSSButtonDropdown extends Component<OSSButtonDropdownSignature> {
  @tracked displayDropdown: boolean = false;

  constructor(owner: Owner, args: OSSButtonDropdownArgs) {
    super(owner, args);

    assert(
      '[component][OSS::ButtonDropdown] You must pass either a @label or an @icon argument.',
      args.label || args.icon
    );

    if (this.args.mainAction) {
      assert(
        '[component][OSS::ButtonDropdown] The parameter @mainAction should be a function.',
        typeof this.args.mainAction === 'function'
      );
    }
  }

  get computedClasses(): string {
    const computedClasses = ['oss-button-dropdown'];

    computedClasses.push(`oss-button-dropdown--${this.args.size ?? 'md'}`);

    if (this.args.loading) {
      computedClasses.push('oss-button-dropdown--loading');
    }

    return computedClasses.join(' ');
  }

  @action
  onMainAction(event: MouseEvent): void {
    if (this.args.mainAction) {
      event.stopPropagation();

      if (!this.args.loading) {
        this.args.mainAction();
      }
    }
  }

  @action
  onDropdownClick(event: MouseEvent): void {
    if (!this.args.mainAction) {
      this.toggleDropdown(event);
    }
  }

  @action
  toggleDropdown(event: MouseEvent): void {
    event.stopPropagation();

    if (this.args.loading && !this.displayDropdown) return;

    this.displayDropdown = !this.displayDropdown;
  }

  @action
  onClickOutside(_: Element, event: PointerEvent): void {
    event.stopPropagation();
    this.closeDropdown();
  }

  @action
  setupChildrenClickHandler(element: HTMLElement): void {
    element.querySelectorAll('.oss-button-dropdown__item').forEach((child: HTMLElement) => {
      child.addEventListener('click', this.closeDropdown);
    });
  }

  @action
  teardownChildrenClickHandler(element: HTMLElement): void {
    element.querySelectorAll('.oss-button-dropdown__item').forEach((child: HTMLElement) => {
      child.removeEventListener('click', this.closeDropdown);
    });
  }

  @action
  closeDropdown(event?: Event): void {
    event?.stopPropagation();
    this.displayDropdown = false;
  }
}
