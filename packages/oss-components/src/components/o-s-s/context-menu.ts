import { action } from '@ember/object';
import type { ensureSafeComponent } from '@embroider/util';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { OSSButtonArgs } from './button';
import type { OSSInfiniteSelectOptionSkin, OSSInfiniteSelectOptionTooltip } from './infinite-select/option';

export type ContextMenuItem = {
  items?: ContextMenuItem[];
  groupKey?: string;
  rowRenderer?: ReturnType<typeof ensureSafeComponent>;
  disabled?: boolean;
  tooltip?: OSSInfiniteSelectOptionTooltip;
  skin?: OSSInfiniteSelectOptionSkin;
  action: (event?: MouseEvent) => void | boolean;
  [key: string]: unknown;
};

export interface OSSContextMenuArgs extends Omit<OSSButtonArgs, 'suffixIcon'> {
  /** An array of context menu items to be displayed in the panel */
  items: ContextMenuItem[];
  /**
   * Hides the chevron of the button, for example for a "…" icon trigger
   * @default false
   */
  hideArrow?: boolean;
  /**
   * If true, the menu will close when the mouse leaves the panel
   * @default false
   */
  closeOnMouseLeave?: boolean;
  /** Callback function called when the menu panel is opened */
  onMenuOpened?: () => void;
  /** Callback function called when the menu panel is closed */
  onMenuClosed?: () => void;
}

export interface OSSContextMenuSignature {
  Args: OSSContextMenuArgs;
  Element: HTMLElement;
}

export default class OSSContextMenuComponent extends Component<OSSContextMenuSignature> {
  @tracked displayContextMenuPanel: boolean = false;
  @tracked declare referenceTarget: HTMLElement;
  @tracked private contextMenuPanels: HTMLElement[] = [];

  @action
  registerMenuTrigger(element: HTMLElement): void {
    this.referenceTarget = element;
  }

  @action
  toggleContextMenuPanel(event: PointerEvent): void {
    event.stopPropagation();
    if (this.args.loading) return;
    this.displayContextMenuPanel = !this.displayContextMenuPanel;

    if (this.displayContextMenuPanel) {
      this.args.onMenuOpened?.();
    } else {
      this.args.onMenuClosed?.();
    }
  }

  @action
  onContextMenuPanelMouseLeave(): void {
    if (!this.args.closeOnMouseLeave) return;
    this.hideContextMenuPanel();
  }

  @action
  registerContextMenuPanel(element: HTMLElement): void {
    this.contextMenuPanels.push(element);
  }

  @action
  unregisterContextMenuPanel(element: HTMLElement): void {
    this.contextMenuPanels = this.contextMenuPanels.filter((el) => el !== element);
  }

  @action
  onClickOutsidePanel(_: HTMLElement, event: Event): void {
    if (
      (event.target && this.referenceTarget?.contains(event.target as HTMLElement)) ||
      this.contextMenuPanels.some((el) => el.contains(event.target as HTMLElement))
    )
      return;

    this.hideContextMenuPanel();
  }

  @action
  closeContextMenuPanel(options?: { restoreFocus: boolean }): void {
    this.hideContextMenuPanel();

    if (options?.restoreFocus) {
      this.referenceTarget.focus();
    }
  }

  private hideContextMenuPanel(): void {
    this.displayContextMenuPanel = false;
    this.args.onMenuClosed?.();
  }
}
