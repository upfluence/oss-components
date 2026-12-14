import Component from '@glimmer/component';

export const POPOVER_PLACEMENTS = ['top', 'left', 'right', 'bottom'] as const;
type Placement = (typeof POPOVER_PLACEMENTS)[number];
export const POPOVER_SIZES = ['sm', 'md'] as const;
type Size = (typeof POPOVER_SIZES)[number];

export interface OSSPopoverArgs {
  /** The arrow placement definition */
  arrowPlacement: Placement;
  /** Title of the popover */
  title?: string;
  /** Subtitle of the popover, displayed below the title */
  subtitle?: string;
  /** Adjust size */
  size?: Size;
  /**
   * Displays an arrow pointing to the anchor
   * @default false
   */
  enableArrow?: boolean;
}

export interface OSSPopoverSignature {
  Args: OSSPopoverArgs;
  Blocks: {
    /** Illustration displayed next to the body */
    illustration: [];
    /** Replaces the title */
    title: [];
    /** Actions rendered next to the title */
    'contextual-actions': [];
    /** Content rendered below the title */
    content: [];
  };
  Element: HTMLElement;
}

export default class OSSPopover extends Component<OSSPopoverSignature> {
  portalTarget: HTMLElement = document.body;

  get size(): Size {
    return this.args.size ?? 'sm';
  }

  get enableArrow(): boolean {
    return this.args.enableArrow ?? false;
  }
}
