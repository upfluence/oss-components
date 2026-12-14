import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { scheduleOnce } from '@ember/runloop';
import { service } from '@ember/service';
import { isEmpty } from '@ember/utils';
import { tracked } from '@glimmer/tracking';

import type IntlService from 'ember-intl/services/intl';

import attachDropdown, { type AttachmentOptions } from '../../utils/attach-dropdown';
import type { InfiniteSelectAction } from './infinite-select';
import BaseDropdown, { type BaseDropdownArgs } from './private/base-dropdown';

interface OSSSelectArgs extends BaseDropdownArgs {
  value: any;
  items: readonly any[];
  targetLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  errorMessage?: string;
  successMessage?: string;
  addressableAs?: string;
  action?: InfiniteSelectAction;
  skin?: 'default' | 'smart';
  placeholderEllipsis?: boolean;
  dropdownWidth?: number;
  dropdownPlacementOptions?: AttachmentOptions;
  onChange(value: any): void;
  onSearch?(keyword: string): void;
}

interface OSSSelectSignature {
  Args: OSSSelectArgs;
  Blocks: {
    /** Replaces the label of the selected value */
    selected: [value: any];
    /** Content of each option */
    option: [item: any, index: number];
    /** Rendered when there are no items */
    'empty-state': [];
  };
  Element: HTMLElement;
}

export default class OSSSelect extends BaseDropdown<OSSSelectSignature> {
  @service declare intl: IntlService;

  @tracked displaySelect: boolean = false;

  cleanupDrodpownAutoplacement?: () => void;

  constructor(owner: Owner, args: OSSSelectArgs) {
    super(owner, args);

    assert(
      '[component][OSS::Select] The parameter @onChange of type function is mandatory',
      typeof this.args.onChange === 'function'
    );
  }

  get searchEnabled(): boolean {
    return typeof this.args.onSearch === 'function';
  }

  get placeholder(): string {
    return this.args.placeholder || this.intl.t('oss-components.select.placeholder');
  }

  get searchPlaceholder(): string {
    return this.intl.t('oss-components.select.search');
  }

  get targetValue(): string {
    return this.args.targetLabel || 'label';
  }

  get classNames(): string {
    const classes = ['oss-select-container'];

    if (this.args.disabled) {
      classes.push('oss-select-container--disabled');
    }

    if ((typeof this.args.errorMessage === 'string' && !isEmpty(this.args.errorMessage)) || this.args.hasError) {
      classes.push('oss-select-container--errorful');
    }

    if (typeof this.args.successMessage === 'string' && !isEmpty(this.args.successMessage)) {
      classes.push('oss-select-container--successful');
    }

    return classes.join(' ');
  }

  get dropdownAddressableClass(): string {
    return this.args.addressableAs ? `${this.args.addressableAs}__dropdown` : '';
  }

  get actionArguments(): InfiniteSelectAction | undefined {
    if (!this.args.action) return undefined;
    return {
      ...this.args.action,
      onClick: this.onActionClick
    };
  }

  @action
  onSelect(value: any): void {
    this.args.onChange(value);
    this.hideSelector();
  }

  @action
  onSearch(keyword: string): void {
    this.args.onSearch?.(keyword);
  }

  @action
  toggleDropdown(event: PointerEvent): void {
    if (this.args.disabled) return;

    super.toggleDropdown(event);

    if (!this.isOpen) {
      this.args.onSearch?.('');
      return;
    }

    scheduleOnce('afterRender', this, this.setupDropdownAutoplacement);
  }

  @action
  onClickOutside(_: Element, event: PointerEvent): void {
    event.stopPropagation();
    this.hideSelector();
  }

  @action
  hideSelector(): void {
    this.closeDropdown();
    this.args.onSearch?.('');
    this.cleanupDrodpownAutoplacement?.();
    document.querySelector(`#${this.portalId}`)?.remove();
  }

  @action
  handleSelectorClose(): void {
    this.hideSelector();
  }

  @action
  ensureBlockPresence(hasOptionItem: boolean): void {
    assert(`[component][OSS::Select] You must pass option named block`, hasOptionItem);
  }

  @action
  onActionClick(event: PointerEvent): void {
    this.args.action?.onClick(event);

    if (this.args.action?.closeOnClick ?? true) {
      this.hideSelector();
    }
  }

  private setupDropdownAutoplacement(): void {
    const referenceTarget = this.container.querySelector('.upf-input');
    const floatingTarget = document.querySelector(`#${this.portalId}`);

    const attachDropdownOptions: AttachmentOptions = {
      maxHeight: 300,
      ...(this.args.dropdownWidth ? { width: this.args.dropdownWidth } : {}),
      ...(this.args.dropdownPlacementOptions ?? { placementStrategy: 'auto' })
    };
    if (this.args.dropdownWidth) attachDropdownOptions.width = this.args.dropdownWidth;

    if (referenceTarget && floatingTarget) {
      this.cleanupDrodpownAutoplacement = attachDropdown(
        referenceTarget as HTMLElement,
        floatingTarget as HTMLElement,
        attachDropdownOptions
      );
    }
  }
}
