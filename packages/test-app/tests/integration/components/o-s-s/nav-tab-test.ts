import { click, render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/nav-tab', function (hooks) {
  setupRenderingTest(hooks);
  hooks.beforeEach(function () {
    this.onSelection = () => {};
    this.tabArray = [];
  });

  module('Default behavior', () => {
    test('basic render', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo' });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content span').exists();

      assert.dom('.tab-content span').hasText('Tab');
    });

    test('Tab Icon displays properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', icon: 'far fa-thumbs-up' });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content span').exists();
      assert.dom('.tab-content i').exists();

      assert.dom('.tab-content i').hasClass('fa-thumbs-up');
      assert.dom('.tab-content span').hasText('Tab');
    });

    test('Tab info-circle displays properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', infoCircle: true });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content span').exists();
      assert.dom('.tab-content i').exists();

      assert.dom('.tab-content i').hasClass('fa-info-circle');
      assert.dom('.tab-content span').hasText('Tab');
    });

    test('Tab notification dot displays properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', notificationDot: true });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content .fas.fa-circle').exists();
    });

    test('Tab tag displays properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', tag: { label: '1', skin: 'danger' } });

      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-container .upf-tag').exists();
      assert.dom('.tab-container .upf-tag').hasText('1');
      assert.dom('.tab-container .upf-tag').hasClass('upf-tag--critical');
    });

    test('Tab displays selected state properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', selected: true });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content span').exists();

      assert.dom('.tab-container .tab').hasClass('tab--selected');
      assert.dom('.tab-content span').hasText('Tab');
    });

    test('Tab displays disabled state properly', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', disabled: true });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-content span').exists();

      assert.dom('.tab-container .tab').hasClass('tab--disabled');
      assert.dom('.tab-content span').hasText('Tab');
    });

    test('Tab has the right data-control-name set', async function (assert) {
      this.tabArray.push({ label: 'Tab', key: 'foo', disabled: true });
      await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);

      assert.dom('.tab-container').exists();
      assert.dom('.tab-container .tab').exists();
      assert.dom('.tab-container .tab').hasAttribute('data-control-name', 'tab-foo');
    });
  });

  test('When clicking on Tab element, the component triggers the @onSelection method', async function (assert) {
    this.onSelection = sinon.stub();
    this.tabArray.push({ label: 'Tab', key: 'foo' });
    await render(hbs`<OSS::NavTab @tabArray={{this.tabArray}} @onSelection={{this.onSelection}} />`);
    await click('.tab');
    assert.true(this.onSelection.calledOnce);
  });

  module('Error management', function () {
    test('It throws an error if @onSelection is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::NavTab] The parameter @onSelection of type function is mandatory'
        );
      });
      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::NavTab @tabArray={{this.tabArray}} />{{/if}}`);
    });

    test('It throws an error if @tabArray is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::NavTab] The parameter @tabArray is mandatory'
        );
      });
      await renderExpectingError(this, hbs`{{#if this.show}}<OSS::NavTab @onSelection={{this.onSelection}} />{{/if}}`);
    });

    test('It throws an error if @tabArray is empty', async function (assert) {
      assert.expect(1);
      this.tabArray = [];
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::NavTab] The parameter @tabArray is mandatory'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::NavTab @onSelection={{this.onSelection}} @tabArray={{this.tabArray}} />{{/if}}`
      );
    });

    test('It throws an error if @label and @icon is missing for any element in @tabArray', async function (assert) {
      assert.expect(1);
      this.tabArray.push({ label: '', key: 'foo', icon: '' });
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::NavTab] The @label or @icon parameter is mandatory for each element in @tabArray'
        );
      });
      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::NavTab @onSelection={{this.onSelection}} @tabArray={{this.tabArray}} />{{/if}}`
      );
    });
  });
});
