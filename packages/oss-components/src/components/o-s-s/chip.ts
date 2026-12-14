import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

export const CHIP_SKINS = ['default', 'primary', 'success', 'danger'] as const;
export type SkinType = (typeof CHIP_SKINS)[number];

type SkinDefType = {
  [key in SkinType]: string;
};

export const SkinDefinition: SkinDefType = {
  default: 'default',
  primary: 'primary',
  success: 'success',
  danger: 'danger'
};

const BASE_CLASS_CHIP: string = 'upf-chip';
export interface OSSChipArgs {
  /**
   * Adjust appearance
   * @default 'default'
   */
  skin?: SkinType;
  /** Text content of the chip */
  label: string;
  /**
   * Disabled state of the component
   * @default false
   */
  disabled?: boolean;
  /**
   * Sets the max width of the component. If the label is too long to fit inside, an ellipsis will be shown and a
   * tooltip with the full contents will be available.
   */
  maxDisplayWidth?: number;
  /** A callback triggered when the cross icon has been clicked. */
  onRemove(): void;
}

export interface OSSChipSignature {
  Args: OSSChipArgs;
  Blocks: {
    /** Content rendered before the label */
    prefix: [];
  };
  Element: HTMLElement;
}

export default class OSSChip extends Component<OSSChipSignature> {
  constructor(owner: Owner, args: OSSChipArgs) {
    super(owner, args);

    assert(
      '[component][OSS::Chip] The parameter @onRemove of type function is mandatory',
      typeof this.args.onRemove === 'function'
    );
    assert('[component][OSS::Chip] The @label parameter is mandatory', args.label);
  }

  get skin(): string {
    return SkinDefinition[this.args.skin as SkinType] ?? SkinDefinition.default;
  }

  get ellipsisStyle(): ReturnType<typeof htmlSafe> {
    return htmlSafe(`max-width: ${this.args.maxDisplayWidth}px;`);
  }

  get computedClass(): string {
    const classes = [BASE_CLASS_CHIP];

    if (this.skin) {
      classes.push(`upf-chip--${this.skin}`);
    }

    if (this.args.disabled) {
      classes.push('upf-chip--disabled');
    }

    return classes.join(' ');
  }

  @action
  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }

  @action
  onCrossClick(event: MouseEvent): void {
    event.stopPropagation();

    if (this.args.disabled) {
      return;
    }
    this.args.onRemove();
  }
}
