import { click, render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

module('Integration | Helper | redirect-to', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.url = 'https://github.com/upfluence/oss-components';
  });

  test('it redirects to the url on the current tab if not target is passed', async function (assert) {
    this.redirectStub = sinon.stub(window, 'open');
    await render(hbs`<div {{on "click" (redirect-to url=this.url)}}>link</div>`);
    await click('div');
    assert.ok(this.redirectStub.calledOnceWithExactly(this.url, '_self'));
    sinon.restore();
  });

  test('it redirects to the url on the provided target', async function (assert) {
    this.redirectStub = sinon.stub(window, 'open');
    await render(hbs`<div {{on "click" (redirect-to url=this.url target="_blank")}}>link</div>`);
    await click('div');
    assert.ok(this.redirectStub.calledOnceWithExactly(this.url, '_blank'));
    sinon.restore();
  });

  module('Error management', function () {
    test('it throws an error if the url argument is missing', async function (assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(error.message, 'Assertion Failed: [helper][OSS::redirect-to] url argument is mandatory.');
      });

      await render(hbs`<div {{on "click" (redirect-to)}}>link</div>`);
    });

    test('it throws an error if the target is not a valid one', async function (assert) {
      assert.expect(1);
      setupOnerror((error: Error) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [helper][OSS::redirect-to] the target argument must be a valid one: https://www.w3schools.com/tags/att_a_target.asp.'
        );
      });

      await render(hbs`<div {{on "click" (redirect-to url=this.url target="_foo")}}>link</div>`);
    });
  });
});
