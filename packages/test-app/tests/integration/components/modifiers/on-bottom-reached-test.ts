import { associateDestroyableChild } from '@ember/destroyable';
import { set } from '@ember/object';
import { run } from '@ember/runloop';
import { getApplication, render, scrollTo, settled } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import type ToastService from '@upfluence/oss-components/services/toast';

async function scrollToBottom(selector: string, offset: number = 0): Promise<void> {
  const element = document.querySelector(selector) as HTMLElement;
  await scrollTo(selector, 0, element.scrollHeight - element.clientHeight - offset);
}

module('Integration | Component | modifiers/on-bottom-reached', function (hooks) {
  setupRenderingTest(hooks);

  test('it triggers the callback when the bottom of the div is reached', async function (assert) {
    this.bottomReached = sinon.stub();

    await render(hbs`
      <div class="scrollable" style="background: red; height: 100px; overflow: scroll"
           {{on-bottom-reached this.bottomReached}}>
        <div style="height: 250px">hello</div>
      </div>
    `);

    await scrollTo(
      '.scrollable',
      0,
      document.querySelector('.scrollable')!.scrollHeight - document.querySelector('.scrollable')!.clientHeight
    );

    assert.ok(this.bottomReached.called, 'Entered the bottom reached callback');
  });

  test('it does not trigger the callback when scrolling down but the bottom of the div is not reached', async function (assert) {
    this.bottomReached = sinon.stub();

    await render(hbs`
      <div class="scrollable" style="background: red; height: 100px; overflow: scroll"
           {{on-bottom-reached this.bottomReached}}>
        <div style="height: 250px">hello</div>
      </div>
    `);

    await scrollTo('.scrollable', 0, 20);

    assert.true(this.bottomReached.notCalled, 'Did not enter the bottom reached callback');
  });

  test('it triggers only when reaching the default 20px bottom threshold', async function (assert) {
    this.bottomReached = sinon.stub();

    await render(hbs`
      <div class="scrollable" style="background: red; height: 100px; overflow: scroll"
           {{on-bottom-reached this.bottomReached}}>
        <div style="height: 250px">hello</div>
      </div>
    `);

    const scrollableElement = document.querySelector('.scrollable') as HTMLElement;
    const maxScrollTop = scrollableElement.scrollHeight - scrollableElement.clientHeight;

    await scrollTo('.scrollable', 0, maxScrollTop - 21);
    assert.true(this.bottomReached.notCalled, 'Did not enter the bottom reached callback before threshold');
    await scrollTo('.scrollable', 0, maxScrollTop - 20);
    assert.ok(this.bottomReached.called, 'Entered the bottom reached callback at threshold');
  });

  test('it triggers when reaching a custom bottom threshold', async function (assert) {
    this.bottomReached = sinon.stub();

    await render(hbs`
      <div class="scrollable" style="background: red; height: 100px; overflow: scroll"
           {{on-bottom-reached this.bottomReached offset=50}}>
        <div style="height: 250px">hello</div>
      </div>
    `);

    const scrollableElement = document.querySelector('.scrollable') as HTMLElement;
    const maxScrollTop = scrollableElement.scrollHeight - scrollableElement.clientHeight;

    await scrollTo('.scrollable', 0, maxScrollTop - 51);
    assert.true(this.bottomReached.notCalled, 'Did not enter the bottom reached callback before custom threshold');
    await scrollTo('.scrollable', 0, maxScrollTop - 50);
    assert.ok(this.bottomReached.called, 'Entered the bottom reached callback at custom threshold');
  });

  test('it uses the latest callback and offset when they change', async function (assert) {
    this.firstCallback = sinon.stub();
    this.secondCallback = sinon.stub();
    this.callback = this.firstCallback;
    this.offset = 20;

    await render(hbs`
      <div class="scrollable" style="height: 100px; overflow: scroll"
           {{on-bottom-reached this.callback offset=this.offset}}>
        <div style="height: 250px">hello</div>
      </div>
    `);

    this.set('callback', this.secondCallback);
    this.set('offset', 50);

    await scrollToBottom('.scrollable', 50);
    assert.true(this.firstCallback.notCalled);
    assert.true(this.secondCallback.called);
  });

  test('it keeps working when a toast is pushed in the same run loop as its install, then dismissed', async function (assert) {
    const toast = this.owner.lookup('service:toast') as ToastService;
    this.bottomReached = sinon.stub();
    this.displayed = false;

    // In apps, pages and toasts render through separate renderers: a second owner gives this template its own. It
    // boots non-interactive only to skip the event dispatcher, the test owner already has one on #ember-testing.
    const pageOwner = getApplication()!.buildInstance();
    associateDestroyableChild(this.owner, pageOwner);
    await pageOwner.boot({ isInteractive: false });

    await render(
      hbs`
        {{#if this.displayed}}
          <div class="scrollable" style="height: 100px; overflow: scroll" {{on-bottom-reached this.bottomReached}}>
            <div style="height: 250px">hello</div>
          </div>
        {{/if}}
      `,
      { owner: pageOwner }
    );

    toast.info('First', 'Title', { timeout: 'none' });
    await settled();

    run(() => {
      toast.info('Second', 'Title', { timeout: 'none' });
      // Not this.set(): it flushes its own run loop, so the modifier would install before the toast is pushed.
      set(this, 'displayed', true);
    });
    await settled();

    toast.dismiss(toast.toasts[0]!.id);
    await settled();

    await scrollToBottom('.scrollable');
    assert.true(this.bottomReached.called);
  });
});
