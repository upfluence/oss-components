import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';
import { action } from '@ember/object';
import { scheduleOnce } from '@ember/runloop';
import { htmlSafe } from '@ember/template';
import { isBlank } from '@ember/utils';

import attachDropdown from '../../../../utils/attach-dropdown';
import { runSmartGradientAnimation } from '../../../../utils/run-smart-gradient-animation';
import BaseDropdown, { type BaseDropdownArgs } from '../../private/base-dropdown';

export type SmartImmersiveSelectItem = {
  value: any;
  label: string;
};

interface OSSSmartImmersiveSelectArgs extends BaseDropdownArgs {
  values?: SmartImmersiveSelectItem[];
  items: SmartImmersiveSelectItem[];
  placeholder?: string;
  searchPlaceholder?: string;
  loading?: boolean;
  loadingMore?: boolean;
  hasError?: boolean;
  displayedItems?: number;
  maxItemWidth?: number;
  addressableAs?: string;
  multiple?: boolean;
  searchEnabled?: boolean;
  hideCheckboxes?: boolean;
  onChange?: (item: string) => void;
  onSearch?: (keyword: string) => void;
  onBottomReached?: () => void;
}

interface OSSSmartImmersiveSelectSignature {
  Args: OSSSmartImmersiveSelectArgs;
  Blocks: {
    /** Content of each selected item */
    'selected-item': [item: SmartImmersiveSelectItem];
    /** Content of each option */
    'option-item': [item: SmartImmersiveSelectItem];
  };
  Element: HTMLElement;
}

export default class OSSSmartImmersiveSelectComponent extends BaseDropdown<OSSSmartImmersiveSelectSignature> {
  cleanupDrodpownAutoplacement?: () => void;

  isSelected = helper((_, { value }: { value: any }): boolean => {
    return this.args.values?.some((item) => item.value === value) || false;
  });

  get hasValue(): boolean {
    return !isBlank(this.args.values);
  }

  get computedClasses(): string {
    const classes = ['smart-immersive-select-container'];
    if (this.hasValue) {
      classes.push('smart-immersive-select-container--filled');
    }
    if (this.args.hasError) {
      classes.push('smart-immersive-select-container--errored');
    }
    return classes.join(' ');
  }

  get computedSmartItemStyle(): ReturnType<typeof htmlSafe> {
    const style: string[] = [];

    if (this.args.maxItemWidth) {
      style.push(`max-width: ${this.args.maxItemWidth}px;`);
    }

    return htmlSafe(style.join(' '));
  }

  get dropdownAddressableClass(): string {
    return this.args.addressableAs ? `${this.args.addressableAs}__dropdown` : '';
  }

  get displayedItems(): number {
    return this.args.displayedItems ?? 0;
  }

  get values(): SmartImmersiveSelectItem[] {
    let values: SmartImmersiveSelectItem[] = [
      ...(this.args.values?.filter((el) => {
        return !isBlank(el) && el !== undefined;
      }) ?? [])
    ];

    if (this.displayedItems > 0 && values.length > this.displayedItems) {
      values = values.slice(0, this.displayedItems);
      values.push({
        value: `+${(this.args.values?.length ?? 0) - this.displayedItems}`,
        label: `+${(this.args.values?.length ?? 0) - this.displayedItems}`
      });
    }

    return values;
  }

  @action
  runAnimationOnLoadEnd(): void {
    if (this.container && this.args.loading === false && this.hasValue) {
      runSmartGradientAnimation(this.container);
    }
  }

  @action
  onSelect(selection: any): void {
    this.args.onChange?.(selection);
    if (!this.args.multiple) {
      this.closeDropdown();
    }
  }

  @action
  handleSelectorClose(): void {
    if (!this.container.hasAttribute('open') && document.querySelector(`#${this.portalId}`)) {
      document.querySelector(`#${this.portalId}`)!.remove();
      this.cleanupDrodpownAutoplacement?.();
      this.closeDropdown();
    }
  }

  @action
  ensureBlockPresence(hasSelectedItem: boolean, hasOptionItem: boolean): void | never {
    assert(`[component][OSS::Smart::Immersive::Select] You must pass selected-item named block`, hasSelectedItem);
    assert(`[component][OSS::Smart::Immersive::Select] You must pass option-item named block`, hasOptionItem);
  }

  @action
  toggleDropdown(event: PointerEvent): void {
    super.toggleDropdown(event);

    if (!this.isOpen) {
      this.args.onSearch?.('');
      return;
    }

    scheduleOnce('afterRender', this, this.setupDropdownAutoplacement);
  }

  @action
  onClickOutside(element: HTMLElement, event: PointerEvent): void {
    this.args.onSearch?.('');
    super.onClickOutside(element, event);
  }

  private setupDropdownAutoplacement(): void {
    const referenceTarget = this.container.querySelector('.upf-input');
    const floatingTarget = document.querySelector(`#${this.portalId}`);

    if (referenceTarget && floatingTarget) {
      this.cleanupDrodpownAutoplacement = attachDropdown(
        referenceTarget as HTMLElement,
        floatingTarget as HTMLElement,
        { maxHeight: 300, maxWidth: 320, placement: 'bottom-start', fallbackPlacements: ['top-start'] }
      );
    }
  }
}
