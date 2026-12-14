import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';

import type { FeedbackMessage } from '../../types';
import { ALLOWED_FEEDBACK_MESSAGE_TYPES } from '../../utils';

export const BANNER_SIZES = ['sm', 'md', 'lg'] as const;
type SizeType = (typeof BANNER_SIZES)[number];

export interface OSSBannerArgs {
  /** Sets the component's title */
  title?: string;
  /** Sets the component's subtitle */
  subtitle?: string;
  /** A fontawesome icon that will be displayed in a round badge */
  icon?: string;
  /** Image URL that will be displayed in a round badge */
  image?: string;
  /**
   * Adjusts the size of the component
   * @default 'md'
   */
  size?: SizeType;
  /**
   * Displays the plain version of the banner, if true will show in background-color-gray-50
   * @default false
   */
  plain?: boolean;
  /**
   * Displays the selected version of the banner with border and background colors using shades of the primary color
   * @default false
   */
  selected?: boolean;
  /**
   * Displays the disabled version of the banner with background and text color in grey
   * @default false
   */
  disabled?: boolean;
  /** A feedback message that will be displayed below the banner. Its color changes based on its type */
  feedbackMessage?: FeedbackMessage;
}

export interface OSSBannerSignature {
  Args: OSSBannerArgs;
  Blocks: {
    /** Replaces the icon or image badge */
    'custom-icon': [];
    /** Content rendered after the title */
    'title-suffix': [];
    /** Content rendered below the subtitle */
    'secondary-actions': [];
    /** Content rendered at the end of the banner */
    actions: [];
  };
  Element: HTMLElement;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: 'upf-banner--size-sm',
  lg: 'upf-banner--size-lg'
};

export default class OSSBanner extends Component<OSSBannerSignature> {
  get disabledClass(): string {
    return this.args.disabled ? 'upf-banner--disabled' : '';
  }

  get selectedClass(): string {
    return this.args.selected ? 'upf-banner--selected' : '';
  }

  get plainClass(): string {
    return this.args.plain ? 'background-color-gray-50' : 'background-color-white';
  }

  get sizeClass(): string {
    return SIZE_CLASSES[this.args.size ?? 'md'] ?? '';
  }

  get feedbackMessage(): FeedbackMessage | undefined {
    if (this.args.feedbackMessage && ALLOWED_FEEDBACK_MESSAGE_TYPES.includes(this.args.feedbackMessage.type)) {
      return this.args.feedbackMessage;
    }
    return undefined;
  }

  get borderColorClass(): string {
    if (this.feedbackMessage) return `upf-banner--${this.feedbackMessage.type}`;
    return '';
  }

  get feedbackMarginClass(): string {
    return this.feedbackMessage?.value ? 'margin-bottom-px-24' : '';
  }

  get modifierClasses(): string {
    return [
      this.disabledClass,
      this.selectedClass,
      this.plainClass,
      this.sizeClass,
      this.borderColorClass,
      this.feedbackMarginClass
    ]
      .filter((mc) => !isBlank(mc))
      .join(' ');
  }
}
