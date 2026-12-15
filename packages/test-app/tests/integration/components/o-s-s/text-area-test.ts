import { render, typeIn, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/text-area', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.value = 'Data';

    this.textareaSelector = '.oss-textarea-container  .oss-textarea';
  });

  test('it renders', async function (assert) {
    await render(hbs`<OSS::TextArea @label='test' />`);
    assert.dom('.oss-textarea-container').exists();
  });

  module('@resize', function () {
    test('Default has no class resize', async function (assert) {
      await render(hbs`<OSS::TextArea />`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-v');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-h');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-none');
    });

    test('When resize is vertical should have class resize-v', async function (assert) {
      this.resize = 'vertical';
      await render(hbs`<OSS::TextArea @resize={{this.resize}}/>`);
      assert.dom(this.textareaSelector).hasClass('oss-textarea--resize-v');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-h');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-none');
    });

    test('When resize is horizontal should have class resize-h', async function (assert) {
      this.resize = 'horizontal';
      await render(hbs`<OSS::TextArea @resize={{this.resize}}/>`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-v');
      assert.dom(this.textareaSelector).hasClass('oss-textarea--resize-h');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-none');
    });

    test('When resize is none should have class resize-none', async function (assert) {
      this.resize = 'none';
      await render(hbs`<OSS::TextArea @resize={{this.resize}}/>`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-v');
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--resize-h');
      assert.dom(this.textareaSelector).hasClass('oss-textarea--resize-none');
    });
  });

  module('@rows', function () {
    test('Default height', async function (assert) {
      await render(hbs`<OSS::TextArea />`);

      assert.strictEqual(document.querySelector(this.textareaSelector).offsetHeight, 52);
    });

    test('Row change height', async function (assert) {
      this.rows = 2;
      await render(hbs`<OSS::TextArea @rows={{this.rows}}/>`);

      const twoRowHeight = document.querySelector(this.textareaSelector).offsetHeight;
      assert.ok(twoRowHeight > 36);

      await this.set('rows', 8);
      const heightRowHeight = document.querySelector(this.textareaSelector).offsetHeight;

      assert.ok(heightRowHeight > twoRowHeight);
    });
  });

  module('@maxLength', function () {
    test('it leaves the textarea unlimited by default', async function (assert) {
      await render(hbs`<OSS::TextArea />`);

      assert.dom(this.textareaSelector).doesNotHaveAttribute('maxlength');
    });

    test('it applies the limit to the native textarea', async function (assert) {
      await render(hbs`<OSS::TextArea @maxLength={{100}} />`);

      assert.dom(this.textareaSelector).hasAttribute('maxlength', '100');
    });

    test('it supports a zero-character limit', async function (assert) {
      await render(hbs`<OSS::TextArea @maxLength={{0}} />`);

      assert.dom(this.textareaSelector).hasAttribute('maxlength', '0');
    });

    test('it updates the limit when the argument changes', async function (assert) {
      this.maxLength = 100;
      await render(hbs`<OSS::TextArea @maxLength={{this.maxLength}} />`);

      this.set('maxLength', 50);

      assert.dom(this.textareaSelector).hasAttribute('maxlength', '50');
    });

    test('it removes the limit when the argument is cleared', async function (assert) {
      this.maxLength = 100;
      await render(hbs`<OSS::TextArea @maxLength={{this.maxLength}} />`);

      this.set('maxLength', undefined);

      assert.dom(this.textareaSelector).doesNotHaveAttribute('maxlength');
    });
  });

  test('When the field is updated, the @onChange method is called', async function (assert) {
    this.onChange = sinon.spy();

    await render(hbs`<OSS::TextArea @value={{this.value}} @onChange={{this.onChange}}/>`);
    await typeIn(this.textareaSelector, 'b');

    assert.ok(this.onChange.calledOnceWithExactly('Datab'));
  });

  module('Extra attributes', () => {
    test('passing an extra class is applied to the component', async function (assert) {
      await render(hbs`<OSS::TextArea class="my-extra-class" />`);
      assert.dom('.my-extra-class').exists();
    });

    test('passing data-control-name works', async function (assert) {
      await render(hbs`<OSS::TextArea data-control-name="description-input" />`);
      const inputWrapper: Element | null = document.querySelector('.oss-textarea-container');

      assert.strictEqual(inputWrapper?.getAttribute('data-control-name'), 'description-input');
    });
  });

  module('error management', () => {
    test('it throws an error if @resize is not a correct value', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::TextArea] The @resize parameter should be a value of resize'
        );
      });

      this.resize = 'NotACorrectValue';
      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::TextArea @resize={{this.resize}} />{{/if}}`);
    });

    test('when @hasError is true, textarea has errored class', async function (assert) {
      await render(hbs`<OSS::TextArea @hasError={{true}} />`);
      assert.dom(this.textareaSelector).hasClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasClass('oss-textarea-container--errored');
    });

    test('when @hasError is false, textarea does not have errored class', async function (assert) {
      await render(hbs`<OSS::TextArea @hasError={{false}} />`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasNoClass('oss-textarea-container--errored');
    });

    test('when @errorMessage is provided, textarea has errored class', async function (assert) {
      await render(hbs`<OSS::TextArea @errorMessage="This is an error" />`);
      assert.dom(this.textareaSelector).hasClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasClass('oss-textarea-container--errored');
      assert.dom('.font-color-error-500').exists();
      assert.dom('.font-color-error-500').hasText('This is an error');
    });

    test('when @errorMessage is empty string, textarea does not have errored class', async function (assert) {
      await render(hbs`<OSS::TextArea @errorMessage="" />`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasNoClass('oss-textarea-container--errored');
    });

    test('when both @hasError and @errorMessage are provided, textarea has errored class', async function (assert) {
      await render(hbs`<OSS::TextArea @hasError={{true}} @errorMessage="Error message" />`);
      assert.dom(this.textareaSelector).hasClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasClass('oss-textarea-container--errored');
      assert.dom('.font-color-error-500').exists();
      assert.dom('.font-color-error-500').hasText('Error message');
    });

    test('when neither @hasError nor @errorMessage are provided, textarea does not have errored class', async function (assert) {
      await render(hbs`<OSS::TextArea />`);
      assert.dom(this.textareaSelector).hasNoClass('oss-textarea--errored');
      assert.dom('.oss-textarea-container').hasNoClass('oss-textarea-container--errored');
    });
  });
});
