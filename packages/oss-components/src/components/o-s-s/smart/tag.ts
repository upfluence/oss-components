import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import { runSmartGradientAnimation } from '../../../utils/run-smart-gradient-animation';

export const SMART_TAG_TYPES = ['keyword', 'hashtag', 'mention'] as const;
export type TagType = (typeof SMART_TAG_TYPES)[number];
export type TagTypeDefinition = { icon?: string; color: string };

const TypeDefinition: Record<TagType, TagTypeDefinition> = {
  hashtag: { icon: 'fa-hashtag', color: 'cyan' },
  mention: { icon: 'fa-at', color: 'violet' },
  keyword: { icon: 'x', color: 'yellow' }
};

export interface OSSSmartTagArgs {
  /** The text content of the tag. */
  label: string;
  /**
   * The type of tag, which determines color and icon.
   * @default 'keyword'
   */
  type?: TagType;
  /**
   * The size of the tag. "md" (default) or "lg".
   * @default 'md'
   */
  size?: 'md' | 'lg';
  /**
   * If true, plays a success animation when the tag is inserted.
   * @default false
   */
  successAnimationOnInsertion?: boolean;
  /** Callback triggered when the close icon is clicked. If set, the tag is closable. */
  onRemove?(): void;
}

export interface OSSSmartTagSignature {
  Args: OSSSmartTagArgs;
  Element: HTMLElement;
}

export default class OSSSmartTag extends Component<OSSSmartTagSignature> {
  @tracked declare element: HTMLElement;

  get closable(): boolean {
    return Boolean(this.args.onRemove);
  }

  get typeColor(): string {
    return TypeDefinition[this.args.type ?? 'keyword'].color;
  }

  get typeIcon(): string | undefined {
    return TypeDefinition[this.args.type ?? 'keyword'].icon;
  }

  get displayLabel(): string {
    if (this.args.label[0] === '@' || this.args.label[0] === '#') {
      return this.args.label.slice(1);
    }
    return this.args.label;
  }

  @action
  onRemove(event?: PointerEvent): void {
    event?.stopPropagation();
    this.args.onRemove?.();
  }

  @action
  handleElementLifecycle(element: HTMLElement): void {
    this.element = element;
    this.runAnimationOnLoadEnd();
  }

  @action
  runAnimationOnLoadEnd(): void {
    if (this.element && this.args.successAnimationOnInsertion) {
      runSmartGradientAnimation(this.element);
    }
  }
}
