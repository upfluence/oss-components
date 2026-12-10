import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import { next, scheduleOnce } from '@ember/runloop';
import { isTesting } from '@embroider/macros';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { Placement } from '@floating-ui/dom';

import attachDropdown from '../../../utils/attach-dropdown';
import type { ContextMenuItem } from '../context-menu';

export type PanelPlacement = 'bottom-start' | 'bottom-end' | 'right-start';

export const DEFAULT_PLACEMENT: PanelPlacement = 'bottom-start';
export const FALLBACK_PLACEMENTS: Record<PanelPlacement, Placement[]> = {
  'bottom-start': ['bottom-end', 'top-start', 'top-end'],
  'bottom-end': ['bottom-start', 'top-end', 'top-start'],
  'right-start': ['left-start', 'right-end', 'left-end']
};
export const DEFAULT_OFFSET = { mainAxis: 0, crossAxis: 0 };
export const SUBPANEL_OFFSET = -6;

export interface OSSContextMenuPanelArgs {
  /** An array of context menu items to be displayed in the panel */
  items: ContextMenuItem[];
  /** The reference HTMLElement to which the context menu panel is anchored */
  referenceTarget?: HTMLElement;
  /**
   * The placement of the context menu panel relative to its reference target
   * @default 'bottom-start'
   */
  placement?: PanelPlacement;
  /**
   * The offset distance between the context menu panel and its reference target. Can be a number or an object
   * specifying mainAxis and crossAxis offsets.
   * @default { mainAxis: 0, crossAxis: 0 }
   */
  offset?: number | { mainAxis: number; crossAxis: number };
  /** Callback function called when the mouse leaves the context menu panel */
  onMouseLeave?: (event: MouseEvent) => void;
  /**
   * Callback function called when the context menu panel should be closed. `restoreFocus` is true when the user
   * left the panel with Escape or Tab
   */
  onClose?: (options?: { restoreFocus: boolean }) => void;
  /** Callback function called on render, to register the current element */
  registerPanel?: (element: HTMLElement) => void;
  /** Callback function called on destroy, to notify the current element does not exist anymore */
  unregisterPanel?: (element: HTMLElement) => void;
}

export interface OSSContextMenuPanelSignature {
  Args: OSSContextMenuPanelArgs;
  Element: HTMLElement;
}

export default class OSSContextMenuPanelComponent extends Component<OSSContextMenuPanelSignature> {
  declare portalTarget: HTMLElement;
  declare currentPanel: HTMLElement;
  portalId: string = guidFor(this);

  @tracked isInitialized: boolean = false;
  @tracked displaySubMenu: boolean = false;
  @tracked subItems: ContextMenuItem[] = [];
  @tracked subReferenceTarget: HTMLElement | null = null;
  @tracked subReferenceIndex: number = -1;
  @tracked subPanelElement: HTMLElement | null = null;

  cleanupDropdownAutoplacement?: () => void;
  onScrollbound = this.onScroll.bind(this);

  subPanelOffset: { mainAxis: number; crossAxis: number } = {
    mainAxis: 0,
    crossAxis: SUBPANEL_OFFSET
  };

  get panelContainerCustomClasses(): string {
    return isTesting() ? '' : 'context-menu-panel__hidden';
  }

  @action
  registerPanel(element: HTMLElement): void {
    this.currentPanel = element;
    this.args.registerPanel?.(this.currentPanel);
    scheduleOnce('afterRender', this, this.initializeDropdown);

    this.currentPanel.querySelector('.oss-scrollable-panel-content')?.addEventListener('scroll', this.onScrollbound);
  }

  @action
  willDestroy(): void {
    this.args.unregisterPanel?.(this.currentPanel);
    super.willDestroy();
    this.currentPanel.querySelector('.oss-scrollable-panel-content')?.removeEventListener('scroll', this.onScrollbound);
  }

  @action
  registerPanelContainer(element: HTMLElement): void {
    this.portalTarget = isTesting() ? element : document.body;
    this.isInitialized = true;
  }

  @action
  openSubMenu(items: ContextMenuItem[], index: number, event: PointerEvent): void {
    if (this.subReferenceIndex === index) return;
    this.displaySubMenu = false;

    next(() => {
      this.setupSubMenu(items, index, event);
    });
  }

  @action
  closeSubMenu(): void {
    this.clearSubMenu();
  }

  @action
  selectItem(item?: ContextMenuItem): void {
    if (!item || item.disabled || item.items) return;
    this.callAction(item.action);
  }

  @action
  closeDropdown(): void {
    this.args.onClose?.({ restoreFocus: true });
  }

  @action
  onClickOutside(_: HTMLElement, event: MouseEvent): void {
    this.clearSubMenu();
    this.args.onMouseLeave?.(event);
  }

  @action
  onSubPanelMouseLeave(event: MouseEvent): void {
    if (this.subReferenceTarget && !this.subReferenceTarget.contains(event.relatedTarget as HTMLElement)) {
      this.clearSubMenu();
    }
    if (this.currentPanel && this.currentPanel.contains(event.relatedTarget as HTMLElement)) {
      return;
    }
    this.args.onMouseLeave?.(event);
  }

  @action
  registerSubPanel(element: HTMLElement): void {
    this.subPanelElement = element;
  }

  @action
  mouseLeave(event: MouseEvent): void {
    const relatedTarget = event.relatedTarget as HTMLElement;
    if (this.subPanelElement?.contains(relatedTarget) || relatedTarget?.classList.contains('upf-tooltip')) {
      return;
    }

    this.args.onMouseLeave?.(event);
    this.clearSubMenu();
  }

  @action
  onScroll(): void {
    this.clearSubMenu();
  }

  @action
  callOptionAction(action: ContextMenuItem['action'], _selected: boolean, event?: MouseEvent): void {
    this.callAction(action, event);
  }

  @action
  callAction(action: ContextMenuItem['action'], event?: MouseEvent): void {
    const returnValue = action?.(event);
    if (returnValue !== false) {
      this.args.onClose?.();
    }
  }

  @action
  registerMouseEnterOnParent(element: HTMLElement, templateArgs: Array<(event: PointerEvent) => void>): void {
    const callback = templateArgs[0];
    if (callback) {
      const targetElement = element.parentElement?.matches('li[role="button"]') ? element.parentElement : element;
      targetElement.addEventListener('pointerenter', callback);
    }
  }

  private clearSubMenu(): void {
    this.displaySubMenu = false;
    this.subReferenceIndex = -1;
    this.subReferenceTarget = null;
    this.subPanelElement = null;
    this.subItems = [];
  }

  private initializeDropdown(): void {
    const referenceTarget = this.args.referenceTarget;
    const floatingTarget = document.querySelector(`#${this.portalId}`);
    if (referenceTarget && floatingTarget) {
      const placement = this.args.placement ?? DEFAULT_PLACEMENT;

      this.cleanupDropdownAutoplacement = attachDropdown(
        referenceTarget as HTMLElement,
        floatingTarget as HTMLElement,
        {
          placement,
          fallbackPlacements: FALLBACK_PLACEMENTS[placement],
          offset: this.args.offset ?? DEFAULT_OFFSET,
          width: 250,
          maxHeight: 480
        }
      );
    }
  }

  private setupSubMenu(items: ContextMenuItem[], index: number, event: PointerEvent): void {
    this.subItems = items;
    this.displaySubMenu = true;
    const parentElement = (event.target as HTMLElement).closest('li[role="button"]') as HTMLElement;
    this.subReferenceTarget = parentElement ? parentElement : (event.target as HTMLElement);
    this.subReferenceIndex = index;
  }
}
