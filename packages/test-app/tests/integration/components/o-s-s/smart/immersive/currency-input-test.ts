import { render, setupOnerror, click, findAll, typeIn, triggerKeyEvent, triggerEvent } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/smart/immersive/currency-input', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks, 'en-us');

  hooks.beforeEach(function () {
    this.onChange = sinon.stub();
    this.placeholder = 'Placeholder';
  });

  test('it renders', async function (assert) {
    await render(hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} />`);
    assert.dom('.smart-immersive-currency-input-container').exists();
  });

  test('The passed @value parameter is properly displayed in the input', async function (assert) {
    await render(hbs`<OSS::Smart::Immersive::CurrencyInput @value="12341234" @onChange={{this.onChange}} />`);
    assert.dom('input').hasValue('12341234');
  });

  test('It properly loads the correct currency when the @currency parameter is defined', async function (assert) {
    await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="EUR" @onChange={{this.onChange}} />`);
    assert.dom('.currency-selector').hasText('€');
  });

  test('It displays a blue border around the component if @value is truthy', async function (assert) {
    await render(hbs`<OSS::Smart::Immersive::CurrencyInput @value="12345" @onChange={{this.onChange}} />`);
    assert
      .dom('.smart-immersive-currency-input-container')
      .hasClass('smart-immersive-currency-input-container--filled');
  });

  test('It displays a red border around the component if @hasError exists', async function (assert) {
    await render(hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @hasError={{true}} />`);
    assert
      .dom('.smart-immersive-currency-input-container')
      .hasClass('smart-immersive-currency-input-container--errored');
  });

  module('Currency selector', () => {
    test('Clicking on the currency symbol button opens the currency selector', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @onChange={{this.onChange}} />`);
      await click('.currency-selector');
      assert.dom('.upf-infinite-select').exists();
    });

    test('Selecting a new currency in the Currency selector triggers the onChange method', async function (assert) {
      this.currency = '';
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @currency={{this.currency}} @value="" @onChange={{this.onChange}} />`
      );
      await click('.currency-selector');
      await click('.upf-infinite-select__item:nth-child(5)');
      assert.true(this.onChange.calledOnceWith('AUD', ''));
    });

    test('Selecting a new currency in the Currency selector with pending amount change, triggers the onChange method with the correct amount', async function (assert) {
      this.currency = '';
      this.value = '';
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @currency={{this.currency}} @value={{this.value}} @onChange={{this.onChange}} />`
      );

      this.set('value', '12345');

      await click('.currency-selector');
      await click('.upf-infinite-select__item:nth-child(5)');
      assert.true(this.onChange.calledOnceWith('AUD', '12345'));
    });

    test('Typing in the search input filters the results', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @onChange={{this.onChange}} />`);
      await click('.currency-selector');
      assert.dom('.upf-infinite-select').exists();
      await typeIn('.upf-infinite-select input', 'usd');
      const clickableRows = findAll('.upf-infinite-select__item');
      assert.strictEqual(clickableRows.length, 1);
      assert.dom(clickableRows[0]).hasText('$ USD');
    });

    test('Searching by currency symbol works', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @onChange={{this.onChange}} />`);
      await click('.currency-selector');
      assert.dom('.upf-infinite-select').exists();
      await typeIn('.upf-infinite-select input', '€');
      const clickableRows = findAll('.upf-infinite-select__item');
      assert.strictEqual(clickableRows.length, 1);
      assert.dom(clickableRows[0]).hasText('€ EUR');
    });

    test('The passed @currency parameter changes are properly tracked in the input', async function (assert) {
      this.currency = 'USD';
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @currency={{this.currency}} @value="" @onChange={{this.onChange}} />`
      );
      assert.dom('.currency-selector').hasText('$');
      this.set('currency', 'EUR');
      assert.dom('.currency-selector').hasText('€');
    });

    test('Passing the @allowedCurrencies parameter overwrites the selectable options', async function (assert) {
      this.allowedCurrencies = [
        { code: 'USD', symbol: '$' },
        { code: 'EUR', symbol: '€' }
      ];
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency={{this.currency}} @value="" @onChange={{this.onChange}}
                                         @allowedCurrencies={{this.allowedCurrencies}} />`);
      await click('.currency-selector');
      const clickableRows = findAll('.upf-infinite-select__item');
      assert.strictEqual(clickableRows.length, 2);
    });

    module('Selected currency highlighting', () => {
      test('The selected currency has the selected class', async function (assert) {
        await render(
          hbs`<OSS::Smart::Immersive::CurrencyInput @currency="EUR" @value="" @onChange={{this.onChange}} />`
        );
        await click('.currency-selector');

        assert.dom('.oss-infinite-select-option--selected').exists({ count: 1 });
        assert.dom('.oss-infinite-select-option--selected .oss-infinite-select-option__title').hasText('EUR');
      });

      test('The selected currency has a check icon', async function (assert) {
        await render(
          hbs`<OSS::Smart::Immersive::CurrencyInput @currency="EUR" @value="" @onChange={{this.onChange}} />`
        );
        await click('.currency-selector');

        assert.dom('.oss-infinite-select-option--selected .fa-check').exists({ count: 1 });
      });

      test('Only the selected currency symbol is highlighted with primary color', async function (assert) {
        await render(
          hbs`<OSS::Smart::Immersive::CurrencyInput @currency="EUR" @value="" @onChange={{this.onChange}} />`
        );
        await click('.currency-selector');

        assert.dom('.oss-infinite-select-option--selected .font-color-primary-500').hasText('€');
        assert
          .dom('.oss-infinite-select-option:not(.oss-infinite-select-option--selected) .font-color-primary-500')
          .doesNotExist();
      });
    });
  });

  module('Currency Input', () => {
    test('Typing numbers in the currency input triggers the onChange method', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @onChange={{this.onChange}} />`);
      await typeIn('input', '8');
      assert.ok(this.onChange.calledOnce);
      assert.dom('input').hasValue('8');
    });

    test('Typing non-numeric characters does not apply changes', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @onChange={{this.onChange}} />`);
      await typeIn('input', '8');
      assert.ok(this.onChange.calledOnce);
      // @ts-expect-error the modifiers argument is missing from the helper typings
      await triggerKeyEvent('input', 'keydown', 'A', { code: 'a' });
      assert.dom('input').hasValue('8');
    });

    test('Placeholder is correctly displayed when provided', async function (assert) {
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @currency="" @value="" @placeholder={{this.placeholder}} @onChange={{this.onChange}} />`
      );
      assert.dom('input').hasAttribute('placeholder', 'Placeholder');
    });
  });

  module('When the paste event is received', function (hooks) {
    hooks.beforeEach(function () {
      this.value = '1234567890';
    });

    test('The value stored in the clipboard is inserted in the input', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @value={{this.value}} />`);
      assert.dom('input').hasValue('1234567890');
      await triggerEvent('input', 'paste', {
        clipboardData: {
          getData: sinon.stub().returns('123')
        }
      });

      assert.dom('input').hasValue('1234567890123');
    });

    test('The non-numeric characters are escaped', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @value={{this.value}} />`);
      assert.dom('input').hasValue('1234567890');
      await triggerEvent('input', 'paste', {
        clipboardData: {
          getData: sinon.stub().returns('1withletter0')
        }
      });

      assert.dom('input').hasValue('123456789010');
    });

    test('When selection is applied, it replaces the selection', async function (assert) {
      await render(hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @value={{this.value}} />`);
      assert.dom('input').hasValue('1234567890');
      const input = document.querySelector('input.ember-text-field') as HTMLInputElement;
      input.setSelectionRange(4, 6);
      await triggerEvent('input', 'paste', {
        clipboardData: {
          getData: sinon.stub().returns('0')
        }
      });

      assert.dom('input').hasValue('123407890');
    });
  });

  module('Loading', (hooks) => {
    hooks.beforeEach(function () {
      this.loading = true;
    });

    test('When the component is loading, it displays an animated div instead of the input', async function (assert) {
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @placeholder={{this.placeholder}}
                                                  @loading={{this.loading}} />`
      );

      assert.dom('.smart-immersive-currency-input-container input').doesNotExist();
      assert.dom('.loading-placeholder').exists();
      assert.dom('.loading-placeholder').hasText(this.placeholder);
    });

    test('Once loading is over, it displays an animation', async function (assert) {
      await render(
        hbs`<OSS::Smart::Immersive::CurrencyInput @onChange={{this.onChange}} @value="12345"
                                                  @placeholder="Placeholder" @loading={{this.loading}} />`
      );
      this.set('loading', false);
      assert.dom('.smart-immersive-currency-input-container').hasClass('smart-rotating-gradient');
    });
  });

  test('It throws an error if @onChange is not passed', async function (assert) {
    assert.expect(1);
    setupOnerror((error: any) => {
      assert.strictEqual(
        error.message,
        'Assertion Failed: [component][OSS::Smart::Immersive::CurrencyInput] The parameter @onChange of type function is mandatory'
      );
    });
    await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Smart::Immersive::CurrencyInput />{{/if}}`);
  });
});
