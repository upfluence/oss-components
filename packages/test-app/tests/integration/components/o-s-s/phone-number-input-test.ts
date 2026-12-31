import {
  render,
  setupOnerror,
  triggerEvent,
  triggerKeyEvent,
  click,
  findAll,
  typeIn,
  settled
} from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { addTranslations, setLocale } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/phone-number-input', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.onChange = sinon.stub();
  });

  test('it renders', async function (assert) {
    await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

    assert.dom('.phone-number-container').exists();
  });

  test('The passed @number parameter is properly displayed in the input', async function (assert) {
    await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="12341234" @onChange={{this.onChange}} />`);

    assert.dom('input').hasValue('12341234');
  });

  test('It properly loads the correct country when the @prefix parameter is defined', async function (assert) {
    await render(hbs`<OSS::PhoneNumberInput @prefix="+33" @number="" @onChange={{this.onChange}} />`);

    assert.dom('.country-selector .fflag.fflag-FR').exists();
  });

  module('Country selector', () => {
    test('Clicking on the Flag button opens the country selector', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      assert.dom('.upf-infinite-select').exists();
    });

    test('Opening the country selector focuses the search input', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      assert.dom('.upf-infinite-select input').isFocused();
    });

    test('Selecting a new country in the Country selector triggers the onChange method', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      await click('.upf-infinite-select__item:nth-child(5)');
      assert.ok(this.onChange.calledOnce);
      assert.dom('.country-selector .fflag.fflag-CH').exists();
    });

    test('Typing in the search input filters the results', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      assert.dom('.upf-infinite-select').exists();
      await typeIn('.upf-infinite-select input', 'fran');
      const clickableRows = findAll('.upf-infinite-select__item');
      assert.strictEqual(clickableRows.length, 1);
      assert.dom(clickableRows[0]).hasText('France (+33)');
    });

    test('The search placeholder follows the locale', async function (assert) {
      await addTranslations('fr-fr', { 'oss-components': { 'phone-input': { search: 'Rechercher' } } });
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      assert.dom('.upf-infinite-select input').hasAttribute('placeholder', 'Search');

      await setLocale(['fr-fr', 'en-us']);
      assert.dom('.upf-infinite-select input').hasAttribute('placeholder', 'Rechercher');
    });

    test('Searching by Country Code Prefix works', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);

      await click('.country-selector');
      assert.dom('.upf-infinite-select').exists();
      await typeIn('.upf-infinite-select input', '33');
      const clickableRows = findAll('.upf-infinite-select__item');
      assert.strictEqual(clickableRows.length, 2);
      assert.dom(clickableRows[0]).hasText('France (+33)');
    });

    module('Selected country highlighting', () => {
      test('The selected country has the selected class', async function (assert) {
        await render(hbs`<OSS::PhoneNumberInput @prefix="+33" @number="" @onChange={{this.onChange}} />`);
        await click('.country-selector');

        assert.dom('.oss-infinite-select-option--selected').exists({ count: 1 });
        assert.dom('.oss-infinite-select-option--selected .oss-infinite-select-option__title').hasText('France');
      });

      test('The selected country has a check icon', async function (assert) {
        await render(hbs`<OSS::PhoneNumberInput @prefix="+33" @number="" @onChange={{this.onChange}} />`);
        await click('.country-selector');

        assert.dom('.oss-infinite-select-option--selected .fa-check').exists({ count: 1 });
      });
    });
  });

  module('Phone Number Input', (hooks) => {
    hooks.beforeEach(function () {
      this.onValidation = sinon.stub();
    });

    test('Typing numbers in the Phone input triggers the onChange method', async function (assert) {
      await render(
        hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      await typeIn('input', '8');
      assert.ok(this.onChange.calledOnce);
      assert.ok(this.onValidation.calledWithExactly(true));
      assert.dom('input').hasValue('8');
    });

    test('Typing non-numeric characters does not apply changes', async function (assert) {
      await render(
        hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      await typeIn('input', '8');
      assert.ok(this.onChange.calledOnce);
      // @ts-expect-error the modifiers argument is missing from the helper typings
      await triggerKeyEvent('input', 'keydown', 'A', { code: 'a' });
      assert.ok(this.onValidation.calledWithExactly(true));
      assert.dom('input').hasValue('8');
    });

    test('it displays an error if the number contains a + symbol', async function (assert) {
      this.prefix = '+1';
      this.number = '';

      await render(
        hbs`<OSS::PhoneNumberInput @prefix={{this.prefix}} @number={{this.number}} @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      await typeIn('input', '+1');
      await settled();

      assert.ok(this.onValidation.calledWithExactly(false));
      assert.dom('.font-color-error-500').exists();
    });

    test('the + symbol error follows a locale switch in place', async function (assert) {
      this.prefix = '+1';
      this.number = '';
      await addTranslations('fr-fr', {
        'oss-components': { 'phone-input': { invalid_input: 'Veuillez sélectionner votre pays' } }
      });

      await render(
        hbs`<OSS::PhoneNumberInput @prefix={{this.prefix}} @number={{this.number}} @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      await typeIn('input', '+1');

      assert.dom('.font-color-error-500').hasText('Please select your country from the selector');

      await setLocale(['fr-fr', 'en-us']);

      assert.dom('.font-color-error-500').hasText('Veuillez sélectionner votre pays');
    });
  });

  module('When the paste event is received', function (hooks) {
    hooks.beforeEach(function () {
      this.onChange = () => {};
      this.onValidation = sinon.spy();
      this.number = '1234567890';
    });

    test('The value stored in the clipboard is inserted in the input', async function (assert) {
      await render(
        hbs`<OSS::PhoneNumberInput @prefix="" @number={{this.number}} @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      assert.dom('input').hasValue('1234567890');
      await triggerEvent('input', 'paste', {
        clipboardData: {
          getData: sinon.stub().returns('123')
        }
      });

      assert.dom('input').hasValue('1234567890123');
    });

    test('The non-numeric characters are escaped', async function (assert) {
      await render(
        hbs`<OSS::PhoneNumberInput @prefix="" @number={{this.number}} @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
      assert.dom('input').hasValue('1234567890');
      await triggerEvent('input', 'paste', {
        clipboardData: {
          getData: sinon.stub().returns('1withletter0')
        }
      });

      assert.dom('input').hasValue('123456789010');
    });

    test('When selection is applied, it replaces the selection', async function (assert) {
      await render(
        hbs`<OSS::PhoneNumberInput @prefix="" @number={{this.number}} @onChange={{this.onChange}} @validates={{this.onValidation}} />`
      );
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

  module('@hasError parameter', () => {
    test('A red border is displayed if the parameter is true', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @hasError={{true}}
                                              @onChange={{this.onChange}} />`);
      assert.dom('.phone-number-input').hasClass('phone-number-input--error');
    });

    test('No border is displayed if the parameter is not passed', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);
      assert.dom('.phone-number-input').doesNotHaveClass('phone-number-input--error');
    });
  });

  module('@errorMessage parameter', () => {
    test('It displays the error message if the parameter is passed', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @errorMessage="This is an error"
                                              @onChange={{this.onChange}} />`);
      assert.dom('.font-color-error-500').hasText('This is an error');
    });

    test('A red border is displayed if the parameter is true', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @errorMessage="This is an error"
                                              @onChange={{this.onChange}} />`);
      assert.dom('.phone-number-input').hasClass('phone-number-input--error');
    });

    test('It does not display the error message if the parameter is not passed', async function (assert) {
      await render(hbs`<OSS::PhoneNumberInput @prefix="" @number="" @onChange={{this.onChange}} />`);
      assert.dom('.font-color-error-500').doesNotExist();
    });
  });

  module('Error management', function () {
    test('It throws an error if @prefix is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::PhoneNumberInput] The parameter @prefix of type string is mandatory'
        );
      });
      this.onChange = () => {};
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::PhoneNumberInput @number="" @onChange={{this.onChange}} />{{/if}}`
      );
      await settled();
    });

    test('It throws an error if @number is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::PhoneNumberInput] The parameter @number of type string is mandatory'
        );
      });
      this.onChange = () => {};
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::PhoneNumberInput @prefix="" @onChange={{this.onChange}} />{{/if}}`
      );
      await settled();
    });

    test('It throws an error if @onChange is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::PhoneNumberInput] The parameter @onChange of type function is mandatory'
        );
      });
      this.onChange = () => {};
      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::PhoneNumberInput @number="" @prefix="" />{{/if}}`);
      await settled();
    });
  });
});
