import { render, setupOnerror, typeIn, triggerKeyEvent } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { addTranslations, setLocale } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/email-input', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(hbs`<OSS::EmailInput @value="" />`);
    assert.dom('.oss-input-container').exists();
  });

  test('it renders the @placeholder', async function (assert) {
    await render(hbs`<OSS::EmailInput @value="" @placeholder="test" />`);
    assert.dom('.oss-input-container input').hasProperty('placeholder', 'test');
  });

  test('it renders the translated placeholder when no @placeholder is passed', async function (assert) {
    await addTranslations('fr-fr', {
      'oss-components': { 'email-input': { placeholder: 'ex. : jean.dupont@exemple.fr' } }
    });
    await render(hbs`<OSS::EmailInput @value="" />`);

    assert.dom('.oss-input-container input').hasProperty('placeholder', 'e.g., john.doe@example.com');

    await setLocale(['fr-fr', 'en-us']);

    assert.dom('.oss-input-container input').hasProperty('placeholder', 'ex. : jean.dupont@exemple.fr');
  });

  test('it displays the error message when the @errorMessage is non-empty', async function (assert) {
    await render(hbs`<OSS::EmailInput @value="" @errorMessage="This is the error message" />`);
    assert.dom('.oss-input-container').hasClass('oss-input-container--errored');
    assert.dom('.text-color-error').hasText('This is the error message');
  });

  ['error', 'warning', 'success'].forEach((type) => {
    test(`it properly displays the feedback message when the @feedbackMessage type is ${type} and has a value`, async function (assert) {
      this.feedbackMessage = { type, value: `This is a ${type} message` };

      await render(hbs`<OSS::EmailInput @value="foo@bar.com" @feedbackMessage={{this.feedbackMessage}} />`);

      assert.dom('.oss-input-container').hasClass(`oss-input-container--${type}`);
      assert.dom(`.oss-input-container + .font-color-${type}-500`).exists();
      assert.dom(`.oss-input-container + .font-color-${type}-500`).hasText(`This is a ${type} message`);
    });

    test(`it only displays the input in the feedback style when the @feedbackMessage type is ${type} w/ no value`, async function (assert) {
      this.feedbackMessage = { type, value: undefined };

      await render(hbs`<OSS::EmailInput @value="foo@bar.com" @feedbackMessage={{this.feedbackMessage}} />`);

      assert.dom('.oss-input-container').hasClass(`oss-input-container--${type}`);
      assert.dom(`.oss-input-container + .font-color-${type}-500`).doesNotExist();
    });
  });

  test('If the email regex isnt matched, then the error message is displayed', async function (assert) {
    this.value = '';
    await render(hbs`<OSS::EmailInput @value={{this.value}} />`);
    await typeIn('input', 'foo@f');
    assert.dom('.text-color-error').hasText('Please enter a valid email address.');
  });

  test('If the email regex isnt matched, the error message follows a locale switch in place', async function (assert) {
    await addTranslations('fr-fr', {
      'oss-components': { 'email-input': { regex_error: 'Veuillez saisir une adresse e-mail valide.' } }
    });
    this.value = '';
    await render(hbs`<OSS::EmailInput @value={{this.value}} />`);
    await typeIn('input', 'foo@f');

    assert.dom('.text-color-error').hasText('Please enter a valid email address.');

    await setLocale(['fr-fr', 'en-us']);

    assert.dom('.text-color-error').hasText('Veuillez saisir une adresse e-mail valide.');
  });

  test('If the email regex is matched, and the @validates method is passed, then the status of the validation is returned', async function (assert) {
    assert.expect(1);
    this.value = 'john.doe@example.com';
    this.validates = (x: boolean) => {
      assert.true(x);
    };
    await render(hbs`<OSS::EmailInput @value={{this.value}} @validates={{this.validates}} />`);
    await typeIn('input', 'a');
  });

  test('If the email regex isnt matched, and the @validates method is passed, then the status of the validation is returned', async function (assert) {
    assert.expect(1);
    this.value = 'foo@f';
    this.validates = (x: boolean) => {
      assert.false(x);
    };
    await render(hbs`<OSS::EmailInput @value={{this.value}} @validates={{this.validates}} />`);
    await typeIn('input', 'a');
  });

  test('it throws an error when the @value parameter is missing', async function (assert) {
    assert.expect(1);
    setupOnerror((error: any) => {
      assert.strictEqual(
        error.message,
        'Assertion Failed: [component][OSS::EmailInput] The @value parameter is mandatory'
      );
    });

    await renderExpectingError(this, hbs`{{#if this.show}}<OSS::EmailInput />{{/if}}`);
  });

  module('for the @onChange method', (hooks) => {
    hooks.beforeEach(function () {
      this.value = '';
      this.onChange = sinon.stub();
    });

    test('it is called when a new character is typed', async function (assert) {
      await render(hbs`<OSS::EmailInput @value={{this.value}} @onChange={{this.onChange}} />`);
      await typeIn('input', 'a');
      assert.true(this.onChange.calledOnceWithExactly('a'));
    });

    test('it returns null value', async function (assert) {
      this.value = null;
      await render(hbs`<OSS::EmailInput @value={{this.value}} @onChange={{this.onChange}} />`);
      await triggerKeyEvent('input', 'keyup', 'Backspace');
      assert.true(this.onChange.calledOnceWithExactly(null));
    });

    test('if defined, it transforms the result to lowercase', async function (assert) {
      await render(hbs`<OSS::EmailInput @value={{this.value}} @onChange={{this.onChange}} />`);
      await typeIn('input', 'A');
      assert.true(this.onChange.calledOnceWithExactly('a'));
    });
  });
});
