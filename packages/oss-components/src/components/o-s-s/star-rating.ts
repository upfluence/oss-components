import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export const STAR_TYPES = ['solid', 'regular'] as const;
type StarType = (typeof STAR_TYPES)[number];
type Star = { type: StarType };

export interface OSSStarRatingArgs {
  /** Number of active stars to display */
  rating: number;
  /** Total Amount of stars to display */
  totalStars: number;
  /**
   * The color of the active stars
   * @default 'yellow'
   */
  activeColor?: keyof typeof StarColor;
  /**
   * The color of the inactive stars
   * @default 'grey'
   */
  passiveColor?: keyof typeof StarColor;
  passiveStyle?: StarType;
  /**
   * Removes the pointer cursor from the stars
   * @default false
   */
  disablePointerCursor?: boolean;
  /** Called with the new rating when a star is clicked. The stars only highlight on hover when it's set. */
  onChange?(rating: number): void | Promise<void>;
}

export interface OSSStarRatingSignature {
  Args: OSSStarRatingArgs;
}

export enum StarColor {
  'purple',
  'dark-purple',
  'orange',
  'rock-blue',
  'black',
  'white',
  'grey',
  'grey-light',
  'grey-dark',
  'yellow',
  'green',
  'red'
}

export default class OSSStarRating extends Component<OSSStarRatingSignature> {
  @tracked private optimisticRating: number | null = null;
  @tracked private hoverIndex: number | null = null;
  @tracked private isSubmitting = false;

  constructor(owner: Owner, args: OSSStarRatingArgs) {
    super(owner, args);

    assert(
      `[component][OSS::StarRating] @rating argument is mandatory and must be a number`,
      typeof args.rating === 'number'
    );
    assert(
      `[component][OSS::StarRating] @totalStars argument is mandatory and must be a number`,
      typeof args.totalStars === 'number'
    );
  }

  get activeColorClass(): string {
    return `color-${this.args.activeColor || 'yellow'}`;
  }

  get passiveColorClass(): string {
    return `color-${this.args.passiveColor || 'grey'}`;
  }

  get stars(): Star[] {
    const activeCount = this.hoverIndex !== null ? this.hoverIndex + 1 : (this.optimisticRating ?? this.args.rating);
    const result: Star[] = [];
    for (let i = 0; i < this.args.totalStars; i++) {
      result.push({ type: i < activeCount ? 'solid' : 'regular' });
    }
    return result;
  }

  @action
  async setRating(value: number, event: PointerEvent): Promise<void> {
    event.stopPropagation();
    const newRating = value + 1;
    this.optimisticRating = newRating;
    this.hoverIndex = null;
    this.isSubmitting = true;
    await Promise.resolve(this.args.onChange?.(newRating)).finally(() => {
      this.isSubmitting = false;
    });
  }

  @action
  onMouseEnter(index: number): void {
    if (this.args.onChange && !this.isSubmitting) {
      this.hoverIndex = index;
    }
  }

  @action
  onMouseLeave(): void {
    if (this.isSubmitting) {
      return;
    }
    this.hoverIndex = null;
  }
}
