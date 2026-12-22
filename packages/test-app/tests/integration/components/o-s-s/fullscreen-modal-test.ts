import EmberObject from '@ember/object';
import { click, render, settled, triggerKeyEvent } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

module('Integration | Component | o-s-s/fullscreen-modal', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.onClose = sinon.stub();
    this.onAfterClose = sinon.stub();
  });

  test('when opened, it renders named blocks', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}}>
          <:header>
            <span data-control-name="fullscreen-modal-header">Header</span>
          </:header>
          <:content>
            <span data-control-name="fullscreen-modal-content">Content</span>
          </:content>
          <:footer>
            <button type="button" data-control-name="fullscreen-modal-footer-action">Save</button>
          </:footer>
        </OSS::FullscreenModal>
      `
    );

    assert.dom('[data-control-name="fullscreen-modal-header"]').hasText('Header');
    assert.dom('[data-control-name="fullscreen-modal-content"]').hasText('Content');
    assert.dom('[data-control-name="fullscreen-modal-footer-action"]').exists();
  });

  test('when the close button is activated, it reports the close request', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await click('[data-control-name="fullscreen-modal-close-button"]');

    assert.ok(this.onClose.calledOnce);
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when Escape is pressed, it reports the close request', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await triggerKeyEvent(document, 'keydown', 'Escape');

    assert.ok(this.onClose.calledOnce);
  });

  test('when the caller cancels a close request, the modal stays open', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await click('[data-control-name="fullscreen-modal-close-button"]');

    assert.dom('.oss-fullscreen-modal-backdrop').hasClass('oss-fullscreen-modal-backdrop--open');
    assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when isOpen becomes false, it remains mounted until exit animation cleanup', async function (assert) {
    const clock = sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    this.helper = EmberObject.create({ isOpen: true } as object);

    await render(
      hbs`
        <OSS::FullscreenModal
          @isOpen={{this.helper.isOpen}}
          @onClose={{this.onClose}}
          @onAfterClose={{this.onAfterClose}}
        />
      `
    );

    this.helper.set('isOpen', false);
    await settled();

    assert.dom('.oss-fullscreen-modal-backdrop').exists();
    assert.dom('.oss-fullscreen-modal-backdrop').hasClass('oss-fullscreen-modal-backdrop--closed');
    assert.dom('.oss-fullscreen-modal').hasAttribute('inert');
    assert.ok(this.onAfterClose.notCalled);

    await clock.tickAsync(300);
    await settled();

    assert.dom('.oss-fullscreen-modal-backdrop').exists();
    assert.ok(this.onAfterClose.calledOnce);

    clock.restore();
  });

  test('when exit animation cleanup finishes, it restores body scrolling and focus', async function (assert) {
    const clock = sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    this.helper = EmberObject.create({ isOpen: true } as object);
    document.body.style.overflow = 'scroll';
    document.body.style.paddingRight = '12px';

    await render(
      hbs`
        <button type="button" data-control-name="fullscreen-modal-trigger">Open</button>
        <OSS::FullscreenModal
          @isOpen={{this.helper.isOpen}}
          @onClose={{this.onClose}}
          @onAfterClose={{this.onAfterClose}}
        />
      `
    );

    const trigger = document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-trigger"]');
    trigger?.focus();
    this.helper.set('isOpen', false);
    await settled();

    await clock.tickAsync(300);
    await settled();

    assert.strictEqual(document.body.style.overflow, 'scroll');
    assert.strictEqual(document.body.style.paddingRight, '12px');
    assert.strictEqual(document.activeElement, trigger);

    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    clock.restore();
  });
});
