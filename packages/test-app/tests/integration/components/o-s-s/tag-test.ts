import { render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';

import { SkinDefinition, type SkinType } from '@upfluence/oss-components/components/o-s-s/tag';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/tag', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(hbs`<OSS::Tag @label='test' />`);
    assert.dom('.upf-tag').exists();
  });

  test('it renders the proper label when @label is passed', async function (assert) {
    await render(hbs`<OSS::Tag @label="Test" />`);

    assert.dom('.upf-tag').exists({ count: 1 });
    assert.dom('.upf-tag').hasText('Test');
  });

  test('it renders the proper icon when @icon is passed', async function (assert) {
    await render(hbs`<OSS::Tag @icon="far fa-thumbs-up" />`);

    assert.dom('.upf-tag').exists({ count: 1 });
    assert.dom('.upf-tag i').hasClass('fa-thumbs-up');
  });

  test('it renders the proper icon when a flag @icon is passed', async function (assert) {
    await render(hbs`<OSS::Tag @icon="flag-US" />`);

    assert.dom('.upf-tag').exists({ count: 1 });
    assert.dom('.upf-tag i').hasClass('fflag');
    assert.dom('.upf-tag i').hasClass('fflag-US');
    assert.dom('.upf-tag i').hasClass('ff-sm');
    assert.dom('.upf-tag i').hasClass('ff-round');
  });

  test('it renders the proper suffix icon when @suffixIcon is passed', async function (assert) {
    await render(hbs`<OSS::Tag @icon="far fa-thumbs-up" @suffixIcon="far fa-arrow-trend-up" />`);

    assert.dom('.upf-tag i').exists({ count: 2 });
    assert.dom('.upf-tag i:first-child').hasClass('fa-thumbs-up');
    assert.dom('.upf-tag i:last-child').hasClass('fa-arrow-trend-up');
  });

  module('@plain', () => {
    test('the right class is applied on the tag', async function (assert) {
      await render(hbs`<OSS::Tag @icon="far fa-thumbs-up" @plain={{true}} />`);
      assert.dom('.upf-tag').hasClass('upf-tag--plain');
    });
  });

  module('@hasEllipsis', () => {
    test('When the param is true then the ellipsis is shown', async function (assert) {
      await render(hbs`<OSS::Tag @label='Test with a huge label sentence' @hasEllipsis='true' />`);

      assert.dom('.upf-tag').exists({ count: 1 });
      assert.dom('.upf-tag span').hasStyle({
        maxWidth: '80px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      });
    });

    test('When the param is false then the ellipsis is shown', async function (assert) {
      await render(hbs`<OSS::Tag @label='Test with a huge label sentence' />`);

      assert.dom('.upf-tag').exists({ count: 1 });
      assert.dom('.upf-tag span').doesNotExist();
      assert.dom('.upf-tag').hasText('Test with a huge label sentence');
    });
  });

  module('@htmlSafe', () => {
    test('Setting the param to true allows html to be rendered in the @label', async function (assert) {
      await render(hbs`<OSS::Tag @label='<div class="custom-html">Text content</div>' @htmlSafe={{true}} />`);

      assert.dom('.upf-tag .custom-html').hasText('Text content');
    });

    test('When the param is falsy, html content is rendered as basic string', async function (assert) {
      await render(hbs`<OSS::Tag @label='<div class="custom-html">Text content</div>' />`);

      assert.dom('.upf-tag .custom-html').doesNotExist();
      assert.dom('.upf-tag').hasText('<div class="custom-html">Text content</div>');
    });
  });

  Object.keys(SkinDefinition).forEach((skin) => {
    test(`it sets the right class when using a supported skin: ${skin}`, async function (assert: Assert) {
      this.skin = skin;
      await render(hbs`<OSS::Tag @skin={{this.skin}} @label="Test Skin" />`);

      assert.dom('.upf-tag').exists();
      assert.dom('.upf-tag').hasClass(`upf-tag--${SkinDefinition[this.skin as SkinType]}`);
    });
  });

  test('it properly sets up the xs size', async function (assert) {
    await render(hbs`<OSS::Tag @skin={{this.skin}} @label="Test Skin" @size="xs" />`);
    assert.dom('.upf-tag').exists();
    assert.dom('.upf-tag').hasClass('upf-tag--xs');
  });

  test('it fails if @label and @icon are missing', async function (assert) {
    assert.expect(1);
    setupOnerror((error: { message: string }) => {
      assert.strictEqual(
        error.message,
        'Assertion Failed: [component][OSS::Tag] You must pass either a @label or an @icon argument.'
      );
    });

    await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Tag />{{/if}}`);
  });
});
