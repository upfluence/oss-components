import type Owner from '@ember/owner';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// eslint-disable-next-line unicorn/name-replacements -- exported util, renaming it would break consumers
export const extractCSSVars = (): string[] =>
  Array.from(document.styleSheets)
    .filter((styleSheet) => {
      try {
        return styleSheet.cssRules;
      } catch {
        return false;
      }
    })
    .map((styleSheet) => Array.from(styleSheet.cssRules))
    .flat()
    .filter((cssRule: CSSStyleRule) => cssRule.selectorText === ':root')
    .map((cssRule: CSSStyleRule) => {
      const cssVariables = cssRule.cssText.split('{')[1];
      return !cssVariables ? [] : (cssVariables.split('}')?.[0] || '').trim().split(';');
    })
    .flat()
    .filter((text) => !isBlank(text));

export interface OSSIllustrationArgs {
  /** Path to an SVG Illustration */
  src: string;
}

export interface OSSIllustrationSignature {
  Args: OSSIllustrationArgs;
  Element: HTMLElement;
}

export default class OSSIllustration extends Component<OSSIllustrationSignature> {
  @tracked preloaded: boolean = false;
  @tracked svgDocument: SVGSVGElement | null = null;

  constructor(owner: Owner, args: OSSIllustrationArgs) {
    super(owner, args);
    this.fetchAndPatchSVG();
  }

  private fetchAndPatchSVG(): void {
    fetch(this.args.src).then((response) => {
      if (!response.ok) return;

      if (response.headers.get('Content-Type') !== 'image/svg+xml') {
        console.error('Illustration component only supports SVG files');
        return;
      }

      response.text().then((text) => {
        this.svgDocument = new DOMParser().parseFromString(text, 'image/svg+xml').querySelector('svg');

        if (!this.svgDocument) return;

        this.preloaded = true;
        this.setupCSSVars();
      });
    });
  }

  private setupCSSVars(): void {
    if (!this.svgDocument) return;

    const style = document.createElement('style');
    style.textContent = `:root { ${extractCSSVars().join(';')} }`;
    this.svgDocument.append(style);
  }
}
