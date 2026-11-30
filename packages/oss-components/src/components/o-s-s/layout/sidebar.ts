import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import UPFLocalStorage from '../../../utils/upf-local-storage';

export type HomeParameters = {
  logo: string;
  url: string;
  tooltip?: string;
};

const SIDEBAR_EXPANDED_STATE = 'oss-layout-sidebar-expanded';

export interface OSSLayoutSidebarArgs {
  /** Options to configure the header of the sidebar */
  homeParameters?: HomeParameters;
  /** URL of the logo displayed at the top of the sidebar, linking to `@homeURL`. `@homeParameters` takes precedence. */
  logo?: string;
  /** URL the logo links to */
  homeURL?: string;
  /**
   * Whether the user has the ability to expand/collapse the sidebar
   * @default false
   */
  expandable?: boolean;
  /**
   * Whether the sidebar is always expanded and cannot be collapsed
   * @default false
   */
  alwaysExpanded?: boolean;
}

export interface OSSLayoutSidebarSignature {
  Args: OSSLayoutSidebarArgs;
  Blocks: {
    /** Content rendered at the top of the sidebar */
    header: [{ expanded: boolean }];
    /** Content rendered in the middle of the sidebar */
    content: [{ expanded: boolean }];
    /** Content rendered at the bottom of the sidebar */
    footer: [{ expanded: boolean }];
  };
  Element: HTMLElement;
}

export default class OSSLayoutSidebar extends Component<OSSLayoutSidebarSignature> {
  @tracked expanded: boolean = true;

  upfLocalStorage = new UPFLocalStorage();

  constructor(owner: Owner, args: OSSLayoutSidebarArgs) {
    super(owner, args);

    scheduleOnce('afterRender', this, this.initializeSidebarState);
  }

  get computedClasses(): string {
    const classes = ['oss-sidebar-container'];

    if (this.expanded) {
      classes.push('oss-sidebar-container--expanded');
    }

    return classes.join(' ');
  }

  get displayExpandedStateToggle(): boolean {
    return Boolean(this.args.expandable) && !this.args.alwaysExpanded;
  }

  @action
  toggleExpandedState(): void {
    this.expanded = !this.expanded;
    this.upfLocalStorage.saveItem(SIDEBAR_EXPANDED_STATE, String(this.expanded));
    document.documentElement.style.setProperty(
      '--sidebar-width',
      'var(--sidebar-' + (this.expanded ? 'expanded' : 'default') + '-width)'
    );
  }

  private initializeSidebarState(): void {
    this.expanded =
      this.args.alwaysExpanded ||
      (Boolean(this.args.expandable) && this.upfLocalStorage.getItem(SIDEBAR_EXPANDED_STATE) !== 'false');
    document.documentElement.style.setProperty(
      '--sidebar-width',
      'var(--sidebar-' + (this.expanded ? 'expanded' : 'default') + '-width)'
    );
  }
}
