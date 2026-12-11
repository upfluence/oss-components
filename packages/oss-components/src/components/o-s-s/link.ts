import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import type RouterService from '@ember/routing/router-service';
import { service } from '@ember/service';
import type { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

export type LinkType = {
  href: string;
  target: '_self' | '_blank' | '_parent' | '_top';
};

export interface OSSLinkArgs {
  /** Icon set on the left position. Font Awesome class, for example: far fa-link */
  icon?: string;
  /** Label of the link. */
  label: string | ReturnType<typeof htmlSafe>;
  /**
   * Object composed of 'href' and 'target' which allows to define the redirection. These are the same attributes as for
   * the HTML element `<a>`
   */
  link?: LinkType;
  /** Redirect to the route name of the Ember router */
  transitionTo?: string;
}

export interface OSSLinkSignature {
  Args: OSSLinkArgs;
  Element: HTMLElement;
}

export default class OSSLink extends Component<OSSLinkSignature> {
  @service declare router: RouterService;

  constructor(owner: Owner, args: OSSLinkArgs) {
    super(owner, args);

    assert('[component][OSS::Link] You must pass either a @label or an @icon argument.', args.label || args.icon);
  }

  @action
  goTo() {
    if (this.args.link) {
      window.open(this.args.link.href, this.args.link.target)?.focus();
    }
    if (this.args.transitionTo) {
      this.router.transitionTo(this.args.transitionTo);
    }
  }
}
