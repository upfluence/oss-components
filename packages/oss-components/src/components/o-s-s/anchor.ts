import type RouterService from '@ember/routing/router-service';
import { service } from '@ember/service';
import Component from '@glimmer/component';

export interface OSSAnchorArgs {
  /** Url or Route to redirect on click */
  link: string;
  /** Optional route prefix (engine) name to use for routing */
  routePrefix?: string;
  /**
   * Enables the noopener rel attribute
   * @default true
   */
  noopener?: boolean;
  /**
   * Enables the noreferrer rel attribute
   * @default true
   */
  noreferrer?: boolean;
  /**
   * Disables automatic active state based on current route
   * @default false
   */
  disableAutoActive?: boolean;
}

export interface OSSAnchorSignature {
  Args: OSSAnchorArgs;
  Blocks: {
    /** Content of the link */
    default: [];
  };
  Element: HTMLElement;
}

export default class OSSAnchor extends Component<OSSAnchorSignature> {
  @service declare router: RouterService;

  get noopener(): boolean {
    return this.args.noopener ?? true;
  }

  get noreferrer(): boolean {
    return this.args.noreferrer ?? true;
  }

  get currentWhen(): boolean | undefined {
    return this.args.disableAutoActive !== undefined ? !this.args.disableAutoActive : undefined;
  }

  get rel(): string {
    const relations: string[] = [];

    if (this.noopener) {
      relations.push('noopener');
    }

    if (this.noreferrer) {
      relations.push('noreferrer');
    }

    return relations.join(' ');
  }

  get isInternalRoute(): boolean {
    const route = this.args.routePrefix ? this.args.routePrefix + '.' + this.args.link : this.args.link;
    try {
      return Boolean(this.router.urlFor(route));
    } catch {
      return false;
    }
  }
}
