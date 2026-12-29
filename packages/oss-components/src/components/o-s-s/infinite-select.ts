import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { SkinType } from './button';
import type { OSSInfiniteSelectGroupHeaderArgs } from './infinite-select/group-header';

export type InfiniteSelectAction = {
  skin?: SkinType;
  label?: string;
  icon?: string;
  onClick(event: PointerEvent): unknown;
  closeOnClick: boolean;
};

export type InfiniteSelectGroup = OSSInfiniteSelectGroupHeaderArgs;

export interface InfiniteSelectArgs {
  /**
   * Enable the search feature
   * @default true
   */
  searchEnabled: boolean;
  /**
   * Whether or not the initial content is loading
   * @default false
   */
  loading: boolean;
  /**
   * Whether or not more content is loading
   * @default false
   */
  loadingMore: boolean;
  /**
   * Attribute of the item to be used for display
   * @default 'name'
   */
  itemLabel: string;
  /**
   * Placeholder for the search input when present
   * @default 'Search...'
   */
  searchPlaceholder: string;
  /**
   * Items to display
   * @default []
   */
  items: InfinityItem[];
  /**
   * Active or not absolute position (floating menu mode)
   * @default false
   */
  inline: boolean;
  /**
   * Enable or not keyboard navigation inside infinite select
   * @default true
   */
  enableKeyboard?: boolean;
  /**
   * Focus the search field, or the first item when the search is disabled, on render
   * @default true
   */
  autoFocus?: boolean;
  /**
   * External element, such as an input, that keeps the focus while ArrowDown, ArrowUp, Enter and Escape navigate
   * the list
   */
  triggerElement?: HTMLElement | null;
  /**
   * Adjust the skin of the badge
   * @default 'default'
   */
  skin?: 'default' | 'smart';
  /**
   * An optional action button to display in the footer of the select dropdown. The action object accepts the following
   * properties: `skin` (string, default: "primary"), `label` (string, optional), `icon` (string, optional), `onClick`
   * (function, required), `closeOnClick` (boolean, default: true).
   */
  action?: InfiniteSelectAction;
  /**
   * Header to display above the items of each group, by `groupKey`. A group without an entry has no header. Each entry
   * accepts the following properties: `title` (string, required), `icon` (string, optional), `link` (object with `label`,
   * `icon` and `onClick`, optional).
   */
  groups?: Record<string, InfiniteSelectGroup>;

  /** Function to be called with the clicked item */
  onSelect: (item: InfinityItem) => void;
  /** Function to be called every time the user searches */
  onSearch?: (keyword: string) => void;
  /** Function to be called when the scroll hits the bottom */
  onBottomReached?: () => void;
  /** Called when the user leaves the list with Escape or Tab while navigating it with the keyboard */
  onClose?: () => void;
  /** Function to be called every time the component is rendered */
  didRender?: () => void;
}

export interface InfiniteSelectSignature {
  Args: InfiniteSelectArgs;
  Blocks: {
    /** Renders each item instead of its `itemLabel` */
    option: [item: InfinityItem, index: number];
    /** Rendered instead of the default illustration when there are no items */
    'empty-state': [];
  };
  Element: HTMLElement;
}

type InfinityItem = {
  selected: boolean;
  groupKey?: string;
};

type InfinityItemByGroup = Record<string, InfinityItem[]>;

const DEFAULT_ITEM_LABEL = 'name';

export default class OSSInfiniteSelect extends Component<InfiniteSelectSignature> {
  @tracked _searchKeyword: string = '';
  @tracked _focusElement: number = 0;
  @tracked focusStylesDisabled: boolean = true;
  @tracked elementId: string = guidFor(this);

  private registeredTriggerElement: HTMLElement | null = null;
  private focusedItem?: InfinityItem;

  constructor(owner: Owner, args: InfiniteSelectArgs) {
    super(owner, args);

    this._focusElement = this.shouldAutoFocus ? 0 : -1;

    assert(
      '[component][OSS::InfiniteSelect] Search is enabled without an `onSearch` action being passed',
      this.searchEnabled ? typeof this.args.onSearch === 'function' : true
    );

    assert('[component][OSS::InfiniteSelect] `onSelect` action is mandatory', typeof this.args.onSelect === 'function');
  }

  findItemIndex = helper((_, { item }: { item: InfinityItem }): number => {
    return this.itemsInDisplayOrder.findIndex((element) => element === item);
  });

  get itemsInDisplayOrder(): InfinityItem[] {
    return Object.values(this.groups).flat();
  }

  get groups(): InfinityItemByGroup {
    return (this.args.items ?? []).reduce<InfinityItemByGroup>((groups, item) => {
      const groupKey = item.groupKey ?? '_ungrouped_';
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }

      groups[groupKey]!.push(item);

      return groups;
    }, {});
  }

  get lastKey(): string | undefined {
    return Object.keys(this.groups).slice(-1)[0];
  }

  get enableKeyboard(): boolean {
    return this.args.enableKeyboard ?? true;
  }

  get shouldAutoFocus(): boolean {
    return this.args.autoFocus ?? true;
  }

  get triggerElement(): HTMLElement | null {
    return this.args.triggerElement ?? null;
  }

  get searchEnabled(): boolean {
    return this.args.searchEnabled ?? true;
  }

  get searchPlaceholder(): string {
    return this.args.searchPlaceholder ?? 'Search...';
  }

  get itemLabel(): string {
    return this.args.itemLabel ?? DEFAULT_ITEM_LABEL;
  }

  get items(): InfinityItem[] {
    return this.args.items ?? [];
  }

  get inline(): boolean {
    return this.args.inline ?? false;
  }

  get skin(): 'default' | 'smart' {
    return this.args.skin ?? 'default';
  }

  @action
  onRender(): void {
    this.args.didRender?.();
    this.registerTriggerElement();

    if (this.enableKeyboard && this.shouldAutoFocus) {
      this.autoFocus();
    }
  }

  @action
  registerTriggerElement(): void {
    this.registeredTriggerElement?.removeEventListener('keydown', this.handleKeyEventTrigger);
    this.registeredTriggerElement = this.triggerElement;
    this.registeredTriggerElement?.addEventListener('keydown', this.handleKeyEventTrigger);
  }

  willDestroy(): void {
    super.willDestroy();
    this.registeredTriggerElement?.removeEventListener('keydown', this.handleKeyEventTrigger);
  }

  @action
  updateSearchKeyword(value: string): void {
    this._searchKeyword = value;
    this._focusElement = this.shouldAutoFocus ? 0 : -1;
    this.args.onSearch?.(this._searchKeyword);
  }

  @action
  onBottomReached(): void {
    if (!this.args.loadingMore) {
      this.args.onBottomReached?.();
    }
  }

  @action
  didSelectItem(item: InfinityItem, event?: PointerEvent) {
    event?.stopPropagation();
    this.args.onSelect(item);
  }

  @action
  autoFocus(): void {
    if (this.searchEnabled) {
      this._focusInput();
    } else {
      this._setFocusElement(0);
      this._focusElementAt(0);
    }
  }

  @action
  handleKeyEventInput(e: KeyboardEvent): void {
    if (!this.searchEnabled && this.enableKeyboard) {
      if (this.focusStylesDisabled === true) {
        this.focusStylesDisabled = false;
        return;
      }

      this.focusStylesDisabled = false;
    }

    const actionsForKeys: Record<string, (self: any, e: KeyboardEvent) => void> = {
      ArrowDown: this.focusFirstItem,
      Enter: this.focusFirstItem,
      Escape: this.handleEscape
    };

    if (this.enableKeyboard) {
      actionsForKeys[e.key]?.(this, e);
    }
  }

  @action
  handleKeyEvent(e: KeyboardEvent): void {
    if (this.enableKeyboard) {
      this.focusStylesDisabled = false;
      this._syncFocusElement();
    }

    const actionsForKeys: Record<string, (self: any, e: KeyboardEvent) => void> = {
      ArrowDown: this.handleArrowDown,
      ArrowUp: this.handleArrowUp,
      Enter: this.handleEnter,
      Tab: this.handleTab,
      Escape: this.handleEscape
    };

    if (this.enableKeyboard) {
      actionsForKeys[e.key]?.(this, e);
    }
  }

  @action
  handleKeyEventTrigger(e: KeyboardEvent): void {
    const actionsForKeys: Record<string, (self: any, e: KeyboardEvent) => void> = {
      ArrowDown: this.activateNextItem,
      ArrowUp: this.activatePreviousItem,
      Escape: this.handleEscape
    };

    if (this._focusElement >= 0) {
      actionsForKeys.Enter = this.handleEnter;
    }

    const keyAction = actionsForKeys[e.key];

    if (!this.enableKeyboard || !keyAction) return;

    e.preventDefault();
    e.stopPropagation();
    this.focusStylesDisabled = false;
    keyAction(this, e);
  }

  @action
  handleItemHover(index: number): void {
    this._setFocusElement(index);
    this.focusStylesDisabled = true;
  }

  private _setFocusElement(index: number): void {
    this._focusElement = index;
    this.focusedItem = this.itemsInDisplayOrder[index];
  }

  private _syncFocusElement(): void {
    const index = this.itemsInDisplayOrder.findIndex((item) => item === this.focusedItem);

    if (index >= 0) this._focusElement = index;
  }

  private _focusElementAt(index: number): void {
    this._itemElementAt(index)?.focus();
  }

  private _focusOptionAt(index: number): void {
    (this._optionElementAt(index) ?? this._itemElementAt(index))?.focus();
  }

  private _itemElementAt(index: number): HTMLElement | undefined {
    return document.querySelectorAll<HTMLElement>(
      `[data-internal-id="${this.elementId}"] .upf-infinite-select__items-container li`
    )[index];
  }

  private _optionElementAt(index: number): HTMLElement | null | undefined {
    return this._itemElementAt(index)?.querySelector<HTMLElement>(
      ':scope > .oss-infinite-select-option--single, :scope > .oss-infinite-select-option--multiple'
    );
  }

  private _activateItemAt(index: number): void {
    this._setFocusElement(index);
    this._itemElementAt(index)?.scrollIntoView({ block: 'nearest' });
  }

  private _focusInput(): void {
    const el = document.querySelector(`[data-internal-id="${this.elementId}"] input`) as HTMLElement;
    el?.focus();
  }

  private handleArrowDown(self: any, e: KeyboardEvent): void {
    if (self.args.items.length - 1 > self._focusElement) {
      self._setFocusElement(self._focusElement + 1);
      self._focusOptionAt(self._focusElement);
    }

    e.preventDefault();
  }

  private handleArrowUp(self: any, e: KeyboardEvent): void {
    e.preventDefault();

    if (self._focusElement == 0) {
      if (self.searchEnabled) {
        self._focusInput();
      }

      return;
    }

    if (self._focusElement > 0) {
      self._setFocusElement(self._focusElement - 1);
      self._focusOptionAt(self._focusElement);
    }
  }

  private handleEnter(self: any, e: KeyboardEvent): void {
    e.preventDefault();

    if (self._focusElement < 0) return;

    const option = self._optionElementAt(self._focusElement);

    if (option) {
      option.click();
      return;
    }

    self.didSelectItem(self.itemsInDisplayOrder[self._focusElement]);
  }

  private handleTab(self: any): void {
    self.args.onClose?.();
  }

  private handleEscape(self: any): void {
    self.args.onClose?.();
  }

  private activateNextItem(self: any): void {
    self._activateItemAt(Math.min(self._focusElement + 1, self.itemsInDisplayOrder.length - 1));
  }

  private activatePreviousItem(self: any): void {
    const lastIndex = self.itemsInDisplayOrder.length - 1;
    self._activateItemAt(self._focusElement < 0 ? lastIndex : Math.max(self._focusElement - 1, 0));
  }

  private focusFirstItem(self: any, e: KeyboardEvent): void {
    self.focusStylesDisabled = false;
    self._setFocusElement(Math.max(self._focusElement, 0));
    self._focusOptionAt(self._focusElement);
    e.preventDefault();
  }
}
