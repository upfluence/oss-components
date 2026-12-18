import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { SidebarItemTag } from './item';

export type GroupItem = {
  icon?: string;
  locked?: boolean;
  label?: string;
  hasNotifications?: boolean;
  link: string;
  routePrefix?: string;
  active: boolean;
  dataControlName?: string;
  disableAutoActive?: boolean;
  tag?: SidebarItemTag;
  lockedAction?(): unknown;
  action?(): void;
};

export interface OSSLayoutSidebarGroupArgs {
  /** A label for the item to display when expanded */
  label: string;
  /**
   * Display in expanded state
   * @default false
   */
  expanded: boolean;
  /** An array of items to display as children of the group using OSS::Layout::Sidebar::Item */
  items?: GroupItem[];
  /** Font Awesome class, for example: far fa-envelope-open */
  icon?: string;
  /**
   * Allow the group to be collapsed
   * @default false
   */
  collapsible?: boolean;
  /** An optional tag beside the expanded group label or over the collapsed group icon */
  tag?: SidebarItemTag;
}

export interface OSSLayoutSidebarGroupSignature {
  Args: OSSLayoutSidebarGroupArgs;
  Blocks: {
    /** Replaces the icon */
    icon: [{ expanded: boolean }];
  };
  Element: HTMLElement;
}

const GROUP_LIST_HIDE_DELAY = 450;
const ITEM_LEAVE_DELAY = 50;

export default class OSSLayoutSidebarGroupComponent extends Component<OSSLayoutSidebarGroupSignature> {
  @tracked displayGroupList: boolean = false;
  @tracked triggerHovered: boolean = false;
  @tracked groupListHovered: boolean = false;
  @tracked collapsed: boolean = false;
  hideGroupListTimeout: number = 0;
  handleMouseLeaveTimeout: number = 0;

  declare triggerElement: HTMLElement;

  constructor(owner: Owner, args: OSSLayoutSidebarGroupArgs) {
    super(owner, args);

    if (this.collapsible) this.collapsed = false;
  }

  get collapsible(): boolean {
    return this.args.collapsible ?? false;
  }

  get items(): GroupItem[] {
    return this.args.items ?? [];
  }

  get hasItems(): boolean {
    return this.items.length > 0;
  }

  get hasNotifications(): boolean {
    return this.items.some((item) => item.hasNotifications);
  }

  get isActive(): boolean {
    return !this.args.expanded && this.items.some((item) => item.active);
  }

  get computedClasses(): string {
    const classes = ['oss-sidebar-group'];

    if (this.args.expanded) classes.push('oss-sidebar-group--expanded');
    if (this.triggerHovered) classes.push('oss-sidebar-group--hovered');
    if (this.collapsed) classes.push('oss-sidebar-group--collapsed');

    return classes.join(' ');
  }

  @action
  registerTrigger(element: HTMLElement): void {
    this.triggerElement = element;
  }

  @action
  handleMouseEnter(): void {
    if (this.args.expanded) return;

    this.clearTimeouts();
    scheduleOnce('afterRender', this, this.showGroupList);

    document.querySelectorAll('.oss-sidebar-group__items-container--visible').forEach((el) => {
      if (!this.triggerElement.contains(el)) {
        el.classList.remove('oss-sidebar-group__items-container--visible');
      }
    });
  }

  @action
  handleMouseLeave(): void {
    if (this.args.expanded) return;

    this.triggerHovered = false;

    this.handleMouseLeaveTimeout = window.setTimeout(() => {
      const hoveredAway =
        document.querySelector('.oss-sidebar-group.oss-sidebar-group--hovered') !== null &&
        document.querySelector('.oss-sidebar-group.oss-sidebar-group--hovered') !== this.triggerElement;
      this.hideGroupList(hoveredAway);
    }, ITEM_LEAVE_DELAY);
  }

  @action
  handleGroupListEnter(): void {
    this.groupListHovered = true;
    this.clearTimeouts();
  }

  @action
  handleGroupListLeave(): void {
    this.groupListHovered = false;
    this.hideGroupList();
  }

  @action
  toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
  }

  private showGroupList(): void {
    this.triggerHovered = this.displayGroupList = true;
  }

  private hideGroupList(immediate: boolean = false): void {
    const hide = () => {
      if (this.groupListHovered || this.triggerHovered) return;
      this.triggerHovered = this.displayGroupList = false;
    };

    if (immediate) {
      hide();
      return;
    }

    this.hideGroupListTimeout = window.setTimeout(() => hide(), GROUP_LIST_HIDE_DELAY);
  }

  private clearTimeouts(): void {
    clearTimeout(this.hideGroupListTimeout);
    clearTimeout(this.handleMouseLeaveTimeout);
  }
}
