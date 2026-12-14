import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

export const PROGRESS_BAR_SKINS = ['pending', 'attention', 'warning', 'success', 'danger'] as const;
export type ProgressBarSkins = (typeof PROGRESS_BAR_SKINS)[number];
export type ProgressBarSkin = ProgressBarSkins;

export const PROGRESS_BAR_SIZES = ['xs', 'sm'] as const;
type ProgressBarSizes = (typeof PROGRESS_BAR_SIZES)[number];

export interface OSSProgressBarArgs {
  /** Numbered value between 0 & 100 */
  value: number;
  /** Displayed label */
  label?: string;
  /** Boolean to check if `@value` should be displayed on the right side of the bar */
  displayValue?: boolean;
  /** Adjust appearance */
  skin?: ProgressBarSkins;
  /** Adjust size */
  size?: ProgressBarSizes;
  /** Shows a lighter colored background matching the selected skin. */
  coloredBackground?: boolean;
  /** Set the secondary skin to be used for the progress bar. */
  secondarySkin?: ProgressBarSkins;
  /**
   * Sets the multiple skins to be used for the progress bar. Sum of all values must be between 0 and 100 included. E.g
   * { warning: 20, danger: 20, success: 40 } or { pending: 30 }
   */
  skins?: Partial<Record<ProgressBarSkins, number>>;
}

export interface OSSProgressBarSignature {
  Args: OSSProgressBarArgs;
  Element: HTMLElement;
}

export default class OSSProgressBar extends Component<OSSProgressBarSignature> {
  constructor(owner: Owner, args: OSSProgressBarArgs) {
    super(owner, args);

    if (args.skins) {
      const total = Object.values(args.skins).reduce((sum, v) => sum + v, 0);
      assert(
        '[component][OSS::ProgressBar] The sum of all skins values must be between 0 and 100',
        total >= 0 && total <= 100
      );
    } else {
      assert(
        '[component][OSS::ProgressBar] You must pass a numbered value between 0 and 100',
        args.value >= 0 && args.value <= 100
      );
    }
  }

  getSegmentValue = helper((_, { skin }: { skin: ProgressBarSkin }): number => {
    return this.skins[skin] ?? 0;
  });

  progressBarStyle = helper((_, { value }: { value: number }): ReturnType<typeof htmlSafe> => {
    const styles = [`width: ${value}%`, `--progress-bar-animation-width: ${value}%`];
    return htmlSafe(styles.join(';'));
  });

  getSegmentClasses = helper((_, { skin }: { skin: ProgressBarSkin }): string => {
    const classes = ['oss-progress-bar__inner', `oss-progress-bar__inner--${skin}`, 'oss-progress-bar__inner--initial'];
    return classes.join(' ');
  });

  get hasSkins(): boolean {
    return !!this.args.skins && Object.keys(this.args.skins).length > 0;
  }

  get progressSegments(): ProgressBarSkin[] {
    return Object.keys(this.skins) as ProgressBarSkin[];
  }

  get computedStyles(): string {
    const classes = ['oss-progress-bar'];

    if (this.args.size) classes.push(`oss-progress-bar--${this.args.size}`);
    if (this.args.skin && !this.hasSkins) classes.push(`oss-progress-bar--${this.args.skin}`);
    if (this.args.coloredBackground) classes.push('oss-progress-bar--colored-background');
    if (this.args.secondarySkin) classes.push(`oss-progress-bar--secondary-skin--${this.args.secondarySkin}`);
    if (this.hasSkins) classes.push('oss-progress-bar--multi-skin');

    return classes.join(' ');
  }

  get progressBarWidthStyle(): ReturnType<typeof htmlSafe> {
    const styles = [`width: ${this.args.value}%`, `--progress-bar-animation-width: ${this.args.value}%`];
    return htmlSafe(styles.join('; '));
  }

  get progressBarInnerClasses(): string {
    const classes = ['oss-progress-bar__inner', 'oss-progress-bar__inner--initial'];
    return classes.join(' ');
  }

  get totalProgress(): number {
    return this.hasSkins ? Object.values(this.skins).reduce((sum, v) => sum + v, 0) : this.args.value;
  }

  private get skins(): Partial<Record<ProgressBarSkin, number>> {
    return this.args.skins!;
  }
}
