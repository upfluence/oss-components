import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

export const ICON_STYLES = ['solid', 'regular', 'light', 'duotone', 'brand', 'flag', 'duotone-regular'] as const;
export type IconStyle = (typeof ICON_STYLES)[number];

export interface OSSIconArgs {
  /** The fontawesome icon value */
  icon: string;
  /**
   * The style of the fontawesome icon
   * @default 'regular'
   */
  style?: IconStyle;
}

export interface OSSIconSignature {
  Args: OSSIconArgs;
  Element: HTMLElement;
}

export const STYLE_CLASSES: Record<IconStyle, string> = {
  solid: 'fas',
  regular: 'far',
  light: 'fal',
  duotone: 'fad',
  brand: 'fab',
  'duotone-regular': 'fadr',
  flag: 'fflag'
};

export default class OSSIcon extends Component<OSSIconSignature> {
  constructor(owner: Owner, args: OSSIconArgs) {
    super(owner, args);
    assert('[component][OSS::Icon] The @icon parameter is mandatory', typeof args.icon !== 'undefined');
  }

  get iconClass(): string {
    if (typeof this.args.icon === 'string' && !this.args.icon.includes('fa-') && this.args.style === 'flag') {
      return `fflag-${this.args.icon} ff-sm ff-round`;
    }
    return this.args.icon;
  }

  get computedClass(): string {
    const classes: string[] = [];
    classes.push(STYLE_CLASSES[this.args.style ?? 'regular']);
    classes.push(this.iconClass);
    return classes.join(' ');
  }
}
