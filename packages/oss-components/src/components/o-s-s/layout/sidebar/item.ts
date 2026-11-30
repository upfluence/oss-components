import { action } from '@ember/object';
import Component from '@glimmer/component';

import type { OSSTagArgs } from '../../tag';

export type SidebarItemTag = Pick<OSSTagArgs, 'label' | 'skin' | 'icon' | 'plain'>;

export interface OSSLayoutSidebarItemArgs {
  /** Url or Route to redirect on click */
  link: string;
  /** Optional route prefix (engine) name to use for routing */
  routePrefix?: string;
  /** Font Awesome class, for example: far fa-envelope-open */
  icon?: string;
  /**
   * Is item locked
   * @default false
   */
  locked?: boolean;
  /**
   * Has notifications
   * @default false
   */
  hasNotifications?: boolean;
  /** A tag to display next to the label, passed down to OSS::Tag (label, skin, icon, plain) */
  tag?: SidebarItemTag;
  /**
   * Display in expanded state
   * @default false
   */
  expanded?: boolean;
  /** A label for the item to display when expanded */
  label?: string;
  /**
   * Whether the item is currently active
   * @default false
   */
  active?: boolean;
  /** Function to be called on click when item is locked */
  lockedAction?(): void;
  /** Function to be called on click when item is not locked */
  action?(): void;
}

export interface OSSLayoutSidebarItemSignature {
  Args: OSSLayoutSidebarItemArgs;
  Blocks: {
    /** Replaces the icon */
    icon: [{ expanded?: boolean }];
  };
  Element: HTMLElement;
}

export default class OSSLayoutSidebarItem extends Component<OSSLayoutSidebarItemSignature> {
  get locked(): boolean {
    return this.args.locked || false;
  }

  get hasNotifications(): boolean {
    return this.args.hasNotifications || false;
  }

  get computedClasses(): string {
    const classes = ['oss-sidebar-item'];

    if (this.args.expanded) {
      classes.push('oss-sidebar-item--expanded');
    }

    if (this.args.active) {
      classes.push('active');
    }

    return classes.join(' ');
  }

  @action
  onClick(): void {
    if (this.locked) {
      this.args.lockedAction?.();
    } else {
      this.args.action?.();
    }
  }

  @action
  handleMouseEnter(event: PointerEvent): void {
    if (this.args.expanded || (event.currentTarget as HTMLElement).closest('.oss-sidebar-group') !== null) return;

    document.querySelectorAll('.oss-sidebar-group__items-container--visible').forEach((el) => {
      el.classList.remove('oss-sidebar-group__items-container--visible');
    });
  }
}
