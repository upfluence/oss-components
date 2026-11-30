import Component from '@glimmer/component';

type Skin = 'primary' | 'success' | 'error' | 'warning';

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
