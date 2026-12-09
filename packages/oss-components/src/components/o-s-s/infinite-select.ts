import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { SkinType } from './button';

export type InfiniteSelectAction = {
  skin?: SkinType;
  label?: string;
  icon?: string;
  onClick(event: PointerEvent): unknown;
  closeOnClick: boolean;
};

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

  searchInput: HTMLInputElement | null = null;

  constructor(owner: Owner, args: InfiniteSelectArgs) {
    super(owner, args);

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

    if (this.enableKeyboard) {
      this.autoFocus();
    }
  }

  @action
  updateSearchKeyword(value: string): void {
    this._searchKeyword = value;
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
  initSearchInput(element: HTMLElement): void {
    this.searchInput = element.querySelector('input');
  }

  @action
  handleItemHover(index: number): void {
    if (document.activeElement === this.searchInput) {
      return;
    }
    this._focusElementAt(index);
    this._focusElement = index;
    this.focusStylesDisabled = this._focusElement === index ? false : true;
  }

  @action
  clearHoverState(): void {
    this.focusStylesDisabled = false;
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

  private _focusInput(): void {
    const el = document.querySelector(`[data-internal-id="${this.elementId}"] input`) as HTMLElement;
    el?.focus();
  }

  private handleArrowDown(self: any, e: KeyboardEvent): void {
    if (self.args.items.length - 1 > self._focusElement) {
      self._focusElement++;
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
      self._focusElement--;
      self._focusOptionAt(self._focusElement);
    }
  }

  private handleEnter(self: any, e: KeyboardEvent): void {
    e.preventDefault();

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

  private focusFirstItem(self: any, e: KeyboardEvent): void {
    self.focusStylesDisabled = false;
    self._focusOptionAt(self._focusElement);
    e.preventDefault();
  }
}
