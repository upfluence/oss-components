import { render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/empty-state', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks, 'en-us');

  test('it renders with default properties', async function (assert) {
    await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" />`);

    assert.dom('div.font-color-gray-900').hasText('No Data');
    assert.dom('div.font-color-gray-500').hasText('Try again later');
  });

  test('it renders with SafeString inputs', async function (assert) {
    this.title = this.intl.t('oss-components.infinite-select.no-match.title', { htmlSafe: true });
    this.subtitle = this.intl.t('oss-components.infinite-select.no-match.description', { htmlSafe: true });

    await render(hbs`<OSS::EmptyState @title={{this.title}} @subtitle={{this.subtitle}} />`);

    assert
      .dom('div.font-color-gray-900')
      .hasText(this.intl.t('oss-components.infinite-select.no-match.title', { htmlSafe: true }).toString());
    assert
      .dom('div.font-color-gray-500')
      .hasText(this.intl.t('oss-components.infinite-select.no-match.description', { htmlSafe: true }).toString());
  });

  test('it renders with a badge icon', async function (assert) {
    this.set('image', 'fa-thumbs-up');
    await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" @badgeIcon={{this.image}} />`);

    assert.dom('div.font-color-gray-900').hasText('No Data');
    assert.dom('div.font-color-gray-500').hasText('Try again later');
    assert.dom('.upf-badge').exists();
  });

  test('it supports named-block usage for image', async function (assert) {
    await render(hbs`
      <OSS::EmptyState @title="No Data" @subtitle="Try again later">
        <:image>
          <img src="/test-image.png" alt="Test Image" />
        </:image>
      </OSS::EmptyState>
    `);

    assert.dom('div.font-color-gray-900').hasText('No Data');
    assert.dom('div.font-color-gray-500').hasText('Try again later');
    assert.dom('img').exists();
  });

  test('it supports named-block usage for actions', async function (assert) {
    await render(hbs`
      <OSS::EmptyState @title="No Data" @subtitle="Try again later">
        <:actions>
          <button type="button">Retry</button>
        </:actions>
      </OSS::EmptyState>
    `);

    assert.dom('div.font-color-gray-900').hasText('No Data');
    assert.dom('div.font-color-gray-500').hasText('Try again later');
    assert.dom('button').hasText('Retry');
  });

  test('it renders a title named block without @title', async function (assert) {
    await render(hbs`
      <OSS::EmptyState @subtitle="Try again later">
        <:title><em>No Data</em></:title>
      </OSS::EmptyState>
    `);

    assert.dom('div.font-color-gray-900 em').hasText('No Data');
  });

  test('it prefers the title named block over @title', async function (assert) {
    await render(hbs`
      <OSS::EmptyState @title="Fallback" @subtitle="Try again later">
        <:title>No Data</:title>
      </OSS::EmptyState>
    `);

    assert.dom('div.font-color-gray-900').hasText('No Data');
  });

  test('it renders only @title when the title named block is omitted', async function (assert) {
    await render(hbs`
      <OSS::EmptyState @title="Fallback" @subtitle="Try again later">
        <:actions>
          <button type="button">Retry</button>
        </:actions>
      </OSS::EmptyState>
    `);

    assert.dom('div.font-color-gray-900').exists({ count: 1 });
    assert.dom('div.font-color-gray-900').hasText('Fallback');
  });

  module('component size', function () {
    test('it applies md sizes by default', async function (assert) {
      await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" />`);
      assert.dom('div.font-color-gray-900').hasClass('font-size-lg');
      assert.dom('div.font-color-gray-500').hasClass('font-size-md');
    });

    test('it applies md sizes when given a wrong size', async function (assert) {
      await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" @size="wrong" />`);
      assert.dom('div.font-color-gray-900').hasClass('font-size-lg');
      assert.dom('div.font-color-gray-500').hasClass('font-size-md');
    });

    test('it applies md sizes when specified', async function (assert) {
      await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" @size="md" />`);
      assert.dom('div.font-color-gray-900').hasClass('font-size-lg');
      assert.dom('div.font-color-gray-500').hasClass('font-size-md');
    });

    test('it applies sm sizes when specified', async function (assert) {
      await render(hbs`<OSS::EmptyState @title="No Data" @subtitle="Try again later" @size="sm" />`);
      assert.dom('div.font-color-gray-900').hasClass('font-size-md');
      assert.dom('div.font-color-gray-500').hasClass('font-size-sm');
    });
  });

  module('error management', function () {
    test('it throws an error without @title or a title named block', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::EmptyState] You must pass a title via @title or the "title" named block.'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::EmptyState @subtitle="Try again later" />{{/if}}`);
    });

    test('it throws an error if the @subtitle parameter is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::EmptyState] The subtitle parameter is mandatory'
        );
      });

      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::EmptyState @title="No Data" />{{/if}}`);
    });
  });
});
