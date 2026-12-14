import Component from '@glimmer/component';

export const PULSATING_DOT_SKINS = ['primary', 'success', 'error', 'warning'] as const;
type Skin = (typeof PULSATING_DOT_SKINS)[number];

export interface OSSPulsatingDotArgs {
  /**
   * Adjust the color of the dot and the pulsating animation.
   * @default 'primary'
   */
  skin?: Skin;
}

export interface OSSPulsatingDotSignature {
  Args: OSSPulsatingDotArgs;
}

export default class OSSPulsatingDotComponent extends Component<OSSPulsatingDotSignature> {
  get skin(): string {
    return this.args.skin ?? 'primary';
  }
}
