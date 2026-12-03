import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type AssetMapService from '../../../../services/asset-map';
import { runSmartGradientAnimation } from '../../../../utils/run-smart-gradient-animation';

const FALLBACK_SVG_URL = '/@upfluence/oss-components/assets/images/picture-frame.svg';
type size = 'sm' | 'md' | 'lg';

export interface OSSSmartImmersiveLogoArgs {
  /** Icon name and color for icon mode (e.g., "rabbit:orange") */
  icon?: string;
  /** URL of the image for image mode */
  url?: string;
  /**
   * Whether the logo is editable and shows an overlay
   * @default false
   */
  editable: boolean;
  /**
   * Whether the logo is in a loading state
   * @default false
   */
  loading?: boolean;
  /**
   * Display an error border around the component.
   * @default false
   */
  hasError?: boolean;
  /**
   * Allow to define the size of the container
   * @default 'md'
   */
  size?: size;
  /** Action triggered when clicking the edit overlay */
  onEdit(): void;
}

export interface OSSSmartImmersiveLogoSignature {
  Args: OSSSmartImmersiveLogoArgs;
  Element: HTMLElement;
}

const BASE_COMPONENT_CLASS = 'oss-smart__immersive-icon-container';

export default class OSSSmartImmersiveLogoComponent extends Component<OSSSmartImmersiveLogoSignature> {
  @service('asset-map') declare assetMap: AssetMapService;
  @tracked declare element: HTMLElement;

  constructor(owner: Owner, args: OSSSmartImmersiveLogoArgs) {
    super(owner, args);

    if (!args.url && args.icon) {
      const parts = args.icon.split(':');
      if (parts) {
        assert(
          `Invalid icon format "${args.icon}". Expected format is "iconName:colorName".`,
          parts.length === 2 &&
            typeof parts[0] === 'string' &&
            typeof parts[1] === 'string' &&
            parts[0].trim().length > 0 &&
            parts[1].trim().length > 0
        );
      }
    }
  }

  get fallbackSvgUrl(): string {
    return this.assetMap.resolve(FALLBACK_SVG_URL);
  }

  get size(): size {
    return this.args.size ?? 'md';
  }

  get computedClass(): string {
    const classes = [BASE_COMPONENT_CLASS];

    if (this.args.loading) {
      classes.push(`${BASE_COMPONENT_CLASS}--generating`);
    }
    if (this.args.hasError) {
      classes.push(`${BASE_COMPONENT_CLASS}--errored`);
    }
    if (this.size) {
      classes.push(`${BASE_COMPONENT_CLASS}--size-${this.size}`);
    }

    return classes.join(' ');
  }

  get logoColor(): string | null {
    return this.args.icon ? `smart-logo-icon-color_${this.args.icon.split(':')[1]}` : null;
  }

  get logoIcon(): string | null {
    return this.args.icon?.split(':')[0] ?? null;
  }

  get logoMode(): 'icon' | 'image' {
    return this.args.url || !this.args.icon ? 'image' : 'icon';
  }

  @action
  handleLoadingUpdate(): void {
    if (this.args.loading === false && !isBlank(this.args.url ?? this.args.icon)) {
      runSmartGradientAnimation(this.element);
    }
  }

  @action
  registerElement(element: HTMLElement): void {
    this.element = element;
  }

  @action
  onError(event: Event): void {
    if (this.isDestroying || this.isDestroyed) return;
    (<HTMLImageElement>event.target).src = this.fallbackSvgUrl;
  }
}
