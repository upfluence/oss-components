import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

export interface OSSSkeletonArgs {
  /**
   * Box width in px
   * @default 36
   */
  width?: number | string;
  /**
   * Box height in px
   * @default 36
   */
  height?: number | string;
  /**
   * How many skeleton effects should be displayed
   * @default 1
   */
  multiple?: number;
  /**
   * Direction of the skeleton
   * @default 'row'
   */
  direction?: 'row' | 'column' | 'col';
  /**
   * Gap between multiple rows in px
   * @default 9
   */
  gap?: number;
  /**
   * Randomize skeleton effect width within a 15% range
   * @default false
   */
  randomize?: boolean;
}

export interface OSSSkeletonSignature<T extends OSSSkeletonArgs = OSSSkeletonArgs> {
  Args: T;
  Element: HTMLElement;
}

const RANGE_PERCENTAGE: number = 15;

export default class OSSSkeleton<T extends OSSSkeletonArgs = OSSSkeletonArgs> extends Component<
  OSSSkeletonSignature<T>
> {
  constructor(owner: Owner, args: T, preventDefaultAssertions?: boolean) {
    super(owner, args);

    if (preventDefaultAssertions) return;

    if (this.args.direction) {
      assert(
        `[component][OSS::Skeleton] The @direction argument should be a value of ${['row', 'column', 'col']}`,
        ['row', 'column', 'col'].includes(this.args.direction)
      );
    }
  }

  get height(): number {
    return parseInt((this.args.height || '36') as string);
  }

  get width(): number {
    return parseInt((this.args.width || '36') as string);
  }

  get widthPxOrPc(): 'px' | '%' {
    return (this.args.width as string)?.includes?.('%') ? '%' : 'px';
  }

  get heightPxOrPc(): 'px' | '%' {
    return (this.args.height as string)?.includes?.('%') ? '%' : 'px';
  }

  get gap(): number {
    return this.args.gap || 9;
  }

  get direction(): string {
    return this.args.direction || 'row';
  }

  get computedClass(): string {
    const style: string[] = [`fx-gap-px-${this.gap}`];

    style.push(this.direction === 'row' ? 'fx-row' : 'fx-col');

    return style.join(' ');
  }

  get rows(): ReturnType<typeof htmlSafe>[] {
    const randomizeInRange: number = this.width * (RANGE_PERCENTAGE / 100);
    const rows: ReturnType<typeof htmlSafe>[] = [];
    const multiple = this.args.multiple || 1;

    for (let i = 0; i < multiple; ++i) {
      let width = this.width;
      if (this.args.randomize) {
        const randomValue = Math.ceil(Math.random() * randomizeInRange) * (Math.round(Math.random()) ? 1 : -1);
        width = this.width + randomValue;
      }
      rows.push(htmlSafe(`min-height: ${this.height}${this.heightPxOrPc}; width: ${width}${this.widthPxOrPc}`));
    }

    return rows;
  }
}
