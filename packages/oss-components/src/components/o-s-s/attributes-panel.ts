import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export const ATTRIBUTES_PANEL_MODES = ['view', 'edition'] as const;
export type Mode = (typeof ATTRIBUTES_PANEL_MODES)[number];

export interface OSSAttributesPanelArgs {
  /** The title of the panel */
  title: string;
  /** The icon rendered next to the title */
  icon?: string;
  /** If the save button is disabled or not */
  isSaveDisabled?: boolean;
  /**
   * The icon rendered inside the button to switch to edit mode
   * @default 'fa-pen'
   */
  customEditIcon?: string;
  /** Allows setting the initial mode of the component. Can be either "edition" or "view" */
  initialMode?: Mode;
  /** A callback sent when the saved button is pressed */
  onSave(): Promise<void>;
  /** A callback sent when the edit button is pressed */
  onEdit?(): void;
  /** A callback sent when the cancel button is pressed */
  onCancel?(): void;
}

export interface OSSAttributesPanelSignature {
  Args: OSSAttributesPanelArgs;
  Blocks: {
    /** Content rendered in the header, next to the edit button */
    'contextual-action': [];
    /** Content displayed in view mode */
    'view-mode': [];
    /** Content displayed in edition mode */
    'edition-mode': [];
  };
  Element: HTMLElement;
}

export default class OSSAttributesPanel extends Component<OSSAttributesPanelSignature> {
  @tracked modeSelected: Mode = this.args.initialMode ?? 'view';
  @tracked isLoading: boolean = false;

  constructor(owner: Owner, args: OSSAttributesPanelArgs) {
    super(owner, args);

    assert('[component][OSS::AttributesPanel] The @title parameter is mandatory', typeof args.title === 'string');
    assert('[component][OSS::AttributesPanel] The @onSave parameter is mandatory', typeof args.onSave === 'function');
  }

  get editIcon(): string {
    return this.args.customEditIcon ?? 'fa-pen';
  }

  @action
  toggleMode(): void {
    this.modeSelected = this.modeSelected === 'view' ? 'edition' : 'view';
  }

  @action
  onEdit(event: MouseEvent): void {
    event.stopPropagation();

    this.toggleMode();
    this.args.onEdit?.();
  }

  @action
  onCancel(): void {
    this.toggleMode();
    this.args.onCancel?.();
  }

  @action
  onSave(): void {
    if (!this.isLoading) {
      this.isLoading = true;
      this.args
        .onSave()
        .then(() => {
          this.toggleMode();
        })
        .catch(() => {})
        .finally(() => (this.isLoading = false));
    }
  }
}
