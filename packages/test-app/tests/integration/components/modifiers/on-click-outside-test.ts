import { click, render } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

module('Integration | Component | modifiers/on-click-outside', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.stopPropagation = (event: Event) => event.stopPropagation();
  });

  test('it calls the callback on a click outside the element only', async function (assert) {
    this.callback = sinon.stub();

    await render(hbs`
      <div class="inside" {{on-click-outside this.callback}}>inside</div>
      <div class="outside">outside</div>
    `);

    await click('.inside');
    assert.true(this.callback.notCalled);

    await click('.outside');
    assert.true(this.callback.calledOnce);
    assert.strictEqual(this.callback.firstCall.args[0], document.querySelector('.inside'));
  });

  test('it uses the latest callback when it changes', async function (assert) {
    this.firstCallback = sinon.stub();
    this.secondCallback = sinon.stub();
    this.callback = this.firstCallback;

    await render(hbs`
      <div class="inside" {{on-click-outside this.callback}}>inside</div>
      <div class="outside">outside</div>
    `);

    this.set('callback', this.secondCallback);
    await click('.outside');

    assert.true(this.firstCallback.notCalled);
    assert.true(this.secondCallback.calledOnce);
  });

  test('it listens in the capture phase once useCapture is turned on', async function (assert) {
    this.callback = sinon.stub();
    this.useCapture = false;

    await render(hbs`
      <div class="inside" {{on-click-outside this.callback useCapture=this.useCapture}}>inside</div>
      <div class="outside" {{on "click" this.stopPropagation}}>outside</div>
    `);

    await click('.outside');
    assert.true(this.callback.notCalled);

    this.set('useCapture', true);
    await click('.outside');
    assert.true(this.callback.calledOnce);
  });
});
