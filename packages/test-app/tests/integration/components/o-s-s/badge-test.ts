import { render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';

import { SkinDefinition } from '@upfluence/oss-components/components/o-s-s/badge';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/badge', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks, 'en-us');

  module('sizes', function () {
    test('it sets the right class when using a supported size', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @size="lg" @text="2x" />`);

      assert.dom('.upf-badge').exists();
      assert.dom('.upf-badge').hasClass('upf-badge--size-lg');
    });

    test('it defaults to md size if none is passed', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @text="2x" />`);

      assert.dom('.upf-badge').exists();
      assert.dom('.upf-badge').hasClass('upf-badge--size-md');
    });
  });

  module('skins', function () {
    Object.keys(SkinDefinition).forEach((skin) => {
      test(`it sets the right class when using a supported skin: ${skin}`, async function (assert: Assert) {
        this.skin = skin;
        await render(hbs`<OSS::Badge @skin={{this.skin}} @text="2x" />`);

        assert.dom('.upf-badge').exists();
        assert
          .dom('.upf-badge')
          .hasClass(`upf-badge--${skin.startsWith('xtd') ? skin.replace('xtd', 'extended') : skin}`);
      });
    });

    test('it adds the plain class when passed', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @skin="primary" @plain={{true}} @text="2x" />`);

      assert.dom('.upf-badge').hasClass('upf-badge--plain');
    });
  });

  module('content args', function () {
    test('it displays the right icon when using the @icon arg', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @icon="fas fa-users" />`);

      assert.dom('.upf-badge').exists();
      assert.dom('.upf-badge i').hasAttribute('class', 'fas fa-users');
    });

    test('it displays the right text when using the @text arg', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @text="2x" />`);

      assert.dom('.upf-badge').exists();
      assert.dom('.upf-badge .upf-badge__text').exists();
      assert.dom('.upf-badge .upf-badge__text').hasText('2x');
    });

    test('it displays the right image when using the @image arg', async function (assert: Assert) {
      await render(hbs`<OSS::Badge @image="http://foo.co/bar.png" />`);

      assert.dom('.upf-badge').exists();
      assert.dom('.upf-badge img').exists();
      assert.dom('.upf-badge img').hasAttribute('src', 'http://foo.co/bar.png');
    });
  });

  module('Error management', function () {
    test('it throws an error when an unsupported skin is passed', async function (assert: Assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Badge] Unknown skin. Available skins are: primary, success, alert, error, xtd-cyan, xtd-orange, xtd-yellow, xtd-lime, xtd-blue, xtd-violet, xtd-smart'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Badge @skin="foo" @text="2x" />{{/if}}`);
    });

    test('it throws an error when an unsupported size is passed', async function (assert: Assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Badge] Unknown size. Available sizes are: sm, md, lg'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Badge @size="foo" @text="2x" />{{/if}}`);
    });

    test('it throws an error if no argument is passed', async function (assert: Assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Badge] One of @icon, @image or @text arguments is mandatory. You passed 0 arguments'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Badge />{{/if}}`);
    });

    test('it throws an error if more than one content argument is passed', async function (assert: Assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Badge] One of @icon, @image or @text arguments is mandatory. You passed 2 arguments'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Badge @icon="fas fa-users" @text="2x" />{{/if}}`);
    });
  });
});
