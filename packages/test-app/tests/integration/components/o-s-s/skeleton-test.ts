import { render, find, findAll, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/skeleton', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(hbs`<OSS::Skeleton/>`);
    assert.dom('.upf-skeleton-effect').exists();
  });

  module('@height parameters', () => {
    test('Default height', async function (assert) {
      await render(hbs`<OSS::Skeleton/>`);

      assert.dom('.upf-skeleton-effect').hasStyle({ height: '36px' });
    });

    test('The style height should correspond to parameter value', async function (assert) {
      this.height = 400;

      await render(hbs`<OSS::Skeleton @height={{this.height}}/>`);

      assert.dom('.upf-skeleton-effect').hasStyle({ height: '400px' });
    });

    test('The style percentage height should correspond to parameter value', async function (assert) {
      this.height = '100%';
      await render(hbs`<div style="height:250px"><OSS::Skeleton @height={{this.height}}/></div>`);
      assert.dom('.upf-skeleton-effect').hasStyle({ height: '250px' });
    });
  });

  module('@width parameters', () => {
    test('Default width', async function (assert) {
      await render(hbs`<OSS::Skeleton/>`);

      assert.dom('.upf-skeleton-effect').hasStyle({ width: '36px' });
    });

    test('The style width should correspond to parameter value', async function (assert) {
      this.width = 400;

      await render(hbs`<OSS::Skeleton @width={{this.width}}/>`);

      assert.dom('.upf-skeleton-effect').hasStyle({ width: '400px' });
    });

    test('The style percentage width should correspond to parameter value', async function (assert) {
      this.width = '100%';
      await render(hbs`<div style="width:250px"><OSS::Skeleton @width={{this.width}}/></div>`);
      assert.dom('.upf-skeleton-effect').hasStyle({ width: '250px' });
    });
  });

  module('@gap parameters', () => {
    test('Default gap', async function (assert) {
      await render(hbs`<OSS::Skeleton @multiple={{2}} />`);

      assert.dom('.fx-1').hasClass('fx-gap-px-9');
    });

    test('The has class corresponding to gap', async function (assert) {
      this.gap = 12;

      await render(hbs`<OSS::Skeleton @gap={{this.gap}} @multiple={{2}} />`);

      assert.dom('.fx-1').hasClass('fx-gap-px-12');
    });
  });

  module('@multiple parameters', () => {
    test('Default has one skeleton effect', async function (assert) {
      await render(hbs`<OSS::Skeleton/>`);

      const items = findAll('.upf-skeleton-effect');

      assert.strictEqual(items.length, 1);
    });

    test('The content has multiple skeleton effect', async function (assert) {
      this.multiple = 4;

      await render(hbs`<OSS::Skeleton @multiple={{this.multiple}}/>`);

      const items = findAll('.upf-skeleton-effect');

      assert.strictEqual(items.length, 4);
    });
  });

  module('@randomize parameters', (hooks) => {
    hooks.beforeEach(function () {
      this.multiple = 4;
      this.width = 200;
    });

    test('Default randomize is false', async function (assert) {
      await render(hbs`<OSS::Skeleton @width={{this.width}}/>`);

      const item = find('.upf-skeleton-effect') as HTMLElement;

      assert.strictEqual(this.width, item?.offsetWidth);
    });

    test('Randomize width is within a 15% range', async function (assert) {
      await render(hbs`<OSS::Skeleton @multiple={{this.multiple}} @width={{this.width}} @randomize={{true}}/>`);

      const item = find('.upf-skeleton-effect') as HTMLElement;

      assert.ok(item.offsetWidth <= 230);
      assert.ok(item.offsetWidth >= 170);
    });
  });

  test('@direction default value is row', async function (assert) {
    await render(hbs`<OSS::Skeleton @multiple="3" />`);

    assert.dom('.fx-1').hasClass(`fx-row`);
  });

  test('@direction value is column if specified', async function (assert) {
    await render(hbs`<OSS::Skeleton @direction="column" @multiple="2" />`);

    assert.dom('.fx-1').hasClass(`fx-col`);
  });

  module('Extra attributes', () => {
    test('passing an extra class is applied to the component', async function (assert) {
      await render(hbs`<OSS::Skeleton class="my-extra-class" />`);
      assert.dom('.my-extra-class').exists();
    });

    test('passing data-control-name works', async function (assert) {
      await render(hbs`<OSS::Skeleton data-control-name="layout-sidebar" />`);
      const inputWrapper: Element | null = find('.upf-skeleton-effect');
      assert.strictEqual(inputWrapper?.getAttribute('data-control-name'), 'layout-sidebar');
    });
  });

  module('Error management', () => {
    test('it throws an error if @direct is provided and does not match required values', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Skeleton] The @direction argument should be a value of row,column,col'
        );
      });
      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Skeleton @direction="toto"/>{{/if}}`);
    });
  });
});
