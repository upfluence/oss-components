import { set } from '@ember/object';
import { click, render, settled, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/smart/toggle-buttons', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.selectedToggle = 'first';
    this.onSelection = (value: any) => {
      set(this, 'selectedToggle', value);
    };
    this.toggles = [
      {
        value: 'first',
        label: 'First'
      },
      {
        value: 'second',
        label: 'Second',
        icon: 'far fa-2'
      }
    ];
  });

  test('it renders', async function (assert) {
    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-container').exists();
  });

  test('the right class is applied when the @disabled arg is truthy', async function (assert) {
    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}} @disabled={{true}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-container').exists();
    assert.dom('.oss-smart-toggle-buttons-container').hasClass('oss-smart-toggle-buttons-container--disabled');
  });

  test('the toggle label is displayed when neither an icon nor an image is provided', async function (assert) {
    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-btn:first-child').hasText('First');
    assert.dom('.oss-smart-toggle-buttons-btn:first-child i').doesNotExist();
    assert.dom('.oss-smart-toggle-buttons-btn:first-child img').doesNotExist();
  });

  test('the toggle icon is displayed when provided', async function (assert) {
    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-btn:first-child i.far').doesNotExist();
    assert.dom('.oss-smart-toggle-buttons-btn:last-child i.far').exists();
    assert.dom('.oss-smart-toggle-buttons-btn:last-child i.far').hasClass('fa-2');
  });

  test('the toggle image is displayed when provided', async function (assert) {
    this.toggles = [
      {
        value: 'first',
        label: 'First'
      },
      {
        value: 'second',
        label: 'Second',
        image: '/@upfluence/oss-components/assets/images/no-image.svg'
      }
    ];

    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-btn:first-child img').doesNotExist();
    assert
      .dom('.oss-smart-toggle-buttons-btn:last-child img')
      .hasAttribute('src', '/@upfluence/oss-components/assets/images/no-image.svg');
  });

  test('the toggle icon takes precedence over the toggle image', async function (assert) {
    this.toggles = [
      {
        value: 'first',
        label: 'First'
      },
      {
        value: 'second',
        label: 'Second',
        icon: 'far fa-2',
        image: '/@upfluence/oss-components/assets/images/no-image.svg'
      }
    ];

    await render(
      hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
    );

    assert.dom('.oss-smart-toggle-buttons-btn:last-child i.far').exists();
    assert.dom('.oss-smart-toggle-buttons-btn:last-child i.far').hasClass('fa-2');
    assert.dom('.oss-smart-toggle-buttons-btn:last-child img').doesNotExist();
  });

  module('If @selectedToggle is passed', function () {
    test('If the selectedToggle matches an entry from the toggles, then the toggle is set to selected', async function (assert) {
      this.selectedToggle = 'second';

      await render(
        hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
      );
      assert.dom('.oss-smart-toggle-buttons-btn--selected').hasText('Second');
    });
  });

  module('When clicking on an item', () => {
    test('the toggle is selected', async function (assert) {
      await render(
        hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
      );

      await click('.oss-smart-toggle-buttons-btn:first-child');
      assert.dom('.oss-smart-toggle-buttons-btn--selected').hasText('First');

      await click('.oss-smart-toggle-buttons-btn:last-child');
      assert.dom('.oss-smart-toggle-buttons-btn--selected').hasText('Second');
    });

    test('the @onSelection method is not triggered if the item is already selected', async function (assert) {
      this.onSelectionStub = sinon.stub();

      await render(
        hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelectionStub}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
      );

      await click('.oss-smart-toggle-buttons-btn:first-child');
      assert.ok(this.onSelectionStub.notCalled);
    });

    test('the @onSelection method is not triggered if the component is disabled', async function (assert) {
      this.onSelectionStub = sinon.stub();

      await render(
        hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelectionStub}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}} @disabled={{true}} />`
      );

      await click('.oss-smart-toggle-buttons-btn:first-child');
      assert.ok(this.onSelectionStub.notCalled);
    });

    test('the @onSelection method is triggered with the selected value', async function (assert) {
      this.onSelection = sinon.spy();

      await render(
        hbs`<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>`
      );

      await click('.oss-smart-toggle-buttons-btn:last-child');
      assert.ok(this.onSelection.calledWith('second'));
    });
  });

  module('Error management', () => {
    test('it throws an error if @toggles is not provided', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Smart::ToggleButtons] The @toggles parameter of type Toggle[] is mandatory'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::Smart::ToggleButtons @onSelection={{this.onSelection}} @selectedToggle={{this.selectedToggle}}/>{{/if}}`
      );
      await settled();
    });

    test('it throws an error if @onSelection is not provided', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Smart::ToggleButtons] The @onSelection parameter of type function is mandatory'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::Smart::ToggleButtons @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}}/>{{/if}}`
      );
      await settled();
    });

    test('it throws an error if @selectedToggle is not provided', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Smart::ToggleButtons] The @selectedToggle parameter of type string or null is mandatory'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::Smart::ToggleButtons @toggles={{this.toggles}} @onSelection={{this.onSelection}}  />{{/if}}`
      );
      await settled();
    });

    test('it throws an error if @selectedToggle is not a value of toggles', async function (assert) {
      assert.expect(1);
      this.selectedToggle = 'toto';

      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::Smart::ToggleButtons] The @selectedToggle parameter should be null or a value of toggles'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::Smart::ToggleButtons @toggles={{this.toggles}} @onSelection={{this.onSelection}} @selectedToggle={{this.selectedToggle}}/>{{/if}}`
      );
      await settled();
    });
  });
});
