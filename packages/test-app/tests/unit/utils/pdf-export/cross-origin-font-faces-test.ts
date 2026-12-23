import { type TestContext } from '@ember/test-helpers';

import { module, test } from 'qunit';
import sinon from 'sinon';

import exposeCrossOriginFontFaces from '@upfluence/oss-components/utils/pdf-export/cross-origin-font-faces';

const SHEET_URL = 'https://cdn.test/fa/css/all.min.css';
const SHEET_CSS =
  '.fa{display:inline-block}' +
  '@font-face{font-family:"Font Awesome 7 Pro";font-weight:900;src:url(../webfonts/fa-solid-900.woff2)format("woff2")}' +
  '@font-face{font-family:"Font Awesome 7 Brands";src:url(\'https://fonts.test/fa-brands-400.woff2\')}';
const EXPOSED_RULES =
  '@font-face{font-family:"Font Awesome 7 Pro";font-weight:900;src:url(https://cdn.test/fa/webfonts/fa-solid-900.woff2)format("woff2")}\n' +
  '@font-face{font-family:"Font Awesome 7 Brands";src:url(\'https://fonts.test/fa-brands-400.woff2\')}';

function readableSheet(href: string | null): object {
  return { href, cssRules: [] };
}

function crossOriginSheet(href: string): object {
  return {
    href,
    get cssRules(): never {
      throw new DOMException('Cannot access rules', 'SecurityError');
    }
  };
}

function stubStyleSheets(sheets: object[]): void {
  sinon.stub(document, 'styleSheets').get(() => sheets as unknown as StyleSheetList);
}

function exposedStyles(): HTMLStyleElement[] {
  return Array.from(document.head.querySelectorAll('style')).filter((style) => style.sheet?.disabled);
}

module('Unit | Utility | pdf-export/cross-origin-font-faces', (hooks) => {
  hooks.beforeEach(function (this: TestContext) {
    this.fetch = sinon.stub(window, 'fetch');
    this.cache = new Map();
  });

  hooks.afterEach(function (this: TestContext) {
    sinon.restore();
    exposedStyles().forEach((style) => style.remove());
  });

  module('with a style sheet the page cannot read', (hooks) => {
    hooks.beforeEach(function (this: TestContext) {
      stubStyleSheets([readableSheet('http://localhost/app.css'), crossOriginSheet(SHEET_URL), readableSheet(null)]);
    });

    test('it fetches only that style sheet', async function (this: TestContext, assert) {
      this.fetch.resolves(new Response(SHEET_CSS));

      await exposeCrossOriginFontFaces(this.cache);

      assert.true(this.fetch.calledOnceWithExactly(SHEET_URL, { mode: 'cors', cache: 'force-cache' }));
    });

    test('it exposes its font faces with absolute URLs in a disabled style sheet', async function (this: TestContext, assert) {
      this.fetch.resolves(new Response(SHEET_CSS));

      await exposeCrossOriginFontFaces(this.cache);

      assert.deepEqual(
        exposedStyles().map((style) => style.textContent),
        [EXPOSED_RULES]
      );
    });

    test('the returned callback removes the exposed font faces', async function (this: TestContext, assert) {
      this.fetch.resolves(new Response(SHEET_CSS));

      const removeFontFaces = await exposeCrossOriginFontFaces(this.cache);
      removeFontFaces();

      assert.strictEqual(exposedStyles().length, 0);
    });

    test('it reloads the same URL when the cached copy is rejected', async function (this: TestContext, assert) {
      this.fetch.onFirstCall().rejects(new TypeError('Failed to fetch'));
      this.fetch.onSecondCall().resolves(new Response(SHEET_CSS));

      await exposeCrossOriginFontFaces(this.cache);

      assert.deepEqual(this.fetch.args, [
        [SHEET_URL, { mode: 'cors', cache: 'force-cache' }],
        [SHEET_URL, { mode: 'cors', cache: 'reload' }]
      ]);
      assert.deepEqual(
        exposedStyles().map((style) => style.textContent),
        [EXPOSED_RULES]
      );
    });

    test('it changes the URL when reloading the same one is rejected too', async function (this: TestContext, assert) {
      this.fetch.onFirstCall().rejects(new TypeError('Failed to fetch'));
      this.fetch.onSecondCall().rejects(new TypeError('Failed to fetch'));
      this.fetch.onThirdCall().resolves(new Response(SHEET_CSS));

      await exposeCrossOriginFontFaces(this.cache);

      assert.true(
        this.fetch.thirdCall.calledWithExactly(
          sinon.match(/^https:\/\/cdn\.test\/fa\/css\/all\.min\.css\?pdf-export=\d+$/),
          {
            mode: 'cors',
            cache: 'no-store'
          }
        )
      );
      assert.deepEqual(
        exposedStyles().map((style) => style.textContent),
        [EXPOSED_RULES]
      );
    });

    test('it exposes nothing when the style sheet cannot be fetched', async function (this: TestContext, assert) {
      this.fetch.resolves(new Response('', { status: 403 }));

      await exposeCrossOriginFontFaces(this.cache);

      assert.strictEqual(exposedStyles().length, 0);
    });

    test('it reuses the font faces already fetched for that style sheet', async function (this: TestContext, assert) {
      this.fetch.resolves(new Response(SHEET_CSS));

      const removeFontFaces = await exposeCrossOriginFontFaces(this.cache);
      removeFontFaces();
      await exposeCrossOriginFontFaces(this.cache);

      assert.deepEqual(this.fetch.args, [[SHEET_URL, { mode: 'cors', cache: 'force-cache' }]]);
      assert.deepEqual(
        exposedStyles().map((style) => style.textContent),
        [EXPOSED_RULES]
      );
    });

    test('it fetches the style sheet again after a failed attempt', async function (this: TestContext, assert) {
      this.fetch.onFirstCall().resolves(new Response('', { status: 403 }));
      this.fetch.onSecondCall().resolves(new Response(SHEET_CSS));

      await exposeCrossOriginFontFaces(this.cache);
      await exposeCrossOriginFontFaces(this.cache);

      assert.deepEqual(this.fetch.args, [
        [SHEET_URL, { mode: 'cors', cache: 'force-cache' }],
        [SHEET_URL, { mode: 'cors', cache: 'force-cache' }]
      ]);
      assert.deepEqual(
        exposedStyles().map((style) => style.textContent),
        [EXPOSED_RULES]
      );
    });
  });

  module('when every style sheet is readable', (hooks) => {
    hooks.beforeEach(function (this: TestContext) {
      stubStyleSheets([readableSheet('http://localhost/app.css')]);
    });

    test('it fetches nothing', async function (this: TestContext, assert) {
      await exposeCrossOriginFontFaces(this.cache);

      assert.true(this.fetch.notCalled);
    });
  });
});
