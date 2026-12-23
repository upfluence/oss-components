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

  test('when opened, it renders outside the caller container', async function (assert) {
    await render(
      hbs`
        <div data-control-name="fullscreen-modal-caller">
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
            <:header>Example</:header>
          </OSS::FullscreenModal>
        </div>
      `
    );

    assert.dom('.oss-fullscreen-modal').exists();
    assert.notOk(
      document
        .querySelector('[data-control-name="fullscreen-modal-caller"]')
        ?.contains(document.querySelector('.oss-fullscreen-modal'))
    );
  });

  test('when opening and closing, it slides vertically from and to the bottom', async function (this: {
    helper: EmberObject;
  }, assert) {
    assert.expect(6);
    const style = document.createElement('style');
    style.textContent = '.oss-fullscreen-modal { animation-duration: 30s !important; }';
    document.head.appendChild(style);
    this.helper = EmberObject.create({ isOpen: true } as object);

    try {
      await render(hbs`<OSS::FullscreenModal @isOpen={{this.helper.isOpen}} @onClose={{this.onClose}} />`);

      const modal = document.querySelector<HTMLElement>('.oss-fullscreen-modal');
      if (!modal) throw new Error('Fullscreen modal was not rendered');
      const opening = modal.getAnimations()[0];
      if (!opening) throw new Error('Fullscreen modal opening animation was not found');
      opening.pause();
      opening.currentTime = 0;

      let transform = new DOMMatrixReadOnly(getComputedStyle(modal).transform);
      assert.strictEqual(transform.m41, 0);
      assert.ok(transform.m42 >= modal.clientHeight * 0.99);
      assert.strictEqual(getComputedStyle(modal).opacity, '0');

      this.helper.set('isOpen', false);
      await settled();

      const closing = modal.getAnimations()[0];
      if (!closing) throw new Error('Fullscreen modal closing animation was not found');
      closing.pause();
      closing.currentTime = 30_000;

      transform = new DOMMatrixReadOnly(getComputedStyle(modal).transform);
      assert.strictEqual(transform.m41, 0);
      assert.ok(transform.m42 >= modal.clientHeight * 0.99);
      assert.strictEqual(getComputedStyle(modal).opacity, '0');
    } finally {
      style.remove();
    }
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

    await triggerKeyEvent('[data-control-name="fullscreen-modal-close-button"]', 'keydown', 'Escape');

    assert.ok(this.onClose.calledOnce);
  });

  test('when Tab reaches either end of the modal, focus wraps inside it', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:header>Example</:header>
          <:footer><button type="button" data-control-name="fullscreen-modal-save">Save</button></:footer>
        </OSS::FullscreenModal>
      `
    );

    const close = document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-close-button"]');
    const save = document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-save"]');
    save?.focus();
    save?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
    assert.dom('[data-control-name="fullscreen-modal-close-button"]').isFocused();

    close?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }));
    assert.dom('[data-control-name="fullscreen-modal-save"]').isFocused();
    assert.dom('[role="dialog"]').hasAttribute('aria-labelledby');
  });

  test('when Escape is pressed outside the modal, it does not request another close', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />
        <button type="button" data-control-name="confirmation-button">Keep editing</button>
      `
    );

    await triggerKeyEvent('[data-control-name="confirmation-button"]', 'keydown', 'Escape');

    assert.dom('.oss-fullscreen-modal').exists();
    assert.ok(this.onClose.notCalled);
  });

  test('when the caller cancels a close request, the modal stays open', async function (assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await click('[data-control-name="fullscreen-modal-close-button"]');

    assert.dom('.oss-fullscreen-modal').hasClass('oss-fullscreen-modal--open');
    assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when isOpen becomes false, it remains mounted until exit animation cleanup', async function (assert) {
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

    assert.dom('.oss-fullscreen-modal').exists();
    assert.dom('.oss-fullscreen-modal').hasClass('oss-fullscreen-modal--closed');
    assert.dom('.oss-fullscreen-modal').hasAttribute('inert');
    assert.ok(this.onAfterClose.notCalled);

    document
      .querySelector('.oss-fullscreen-modal')
      ?.dispatchEvent(
        new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
      );
    await settled();

    assert.dom('.oss-fullscreen-modal').doesNotExist();
    assert.ok(this.onAfterClose.calledOnce);
  });

  test('when exit animation cleanup finishes, it restores body scrolling and focus', async function (assert) {
    this.helper = EmberObject.create({ isOpen: false } as object);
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
    this.helper.set('isOpen', true);
    await settled();
    assert.strictEqual(document.body.style.overflow, 'hidden');
    assert.dom('[data-control-name="fullscreen-modal-close-button"]').isFocused();

    this.helper.set('isOpen', false);
    await settled();

    document
      .querySelector('.oss-fullscreen-modal')
      ?.dispatchEvent(
        new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
      );
    await settled();

    assert.strictEqual(document.body.style.overflow, 'scroll');
    assert.strictEqual(document.body.style.paddingRight, '12px');
    assert.strictEqual(document.activeElement, trigger);

    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  test('when initially closed, it does not block the page', async function (assert) {
    await render(hbs`<OSS::FullscreenModal @isOpen={{false}} @onClose={{this.onClose}} />`);

    assert.dom('.oss-fullscreen-modal').doesNotExist();
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when reopened during the exit animation, it stays open without firing onAfterClose', async function (assert) {
    this.helper = EmberObject.create({ isOpen: true } as object);
    await render(
      hbs`<OSS::FullscreenModal
        @isOpen={{this.helper.isOpen}}
        @onClose={{this.onClose}}
        @onAfterClose={{this.onAfterClose}}
      />`
    );

    this.helper.set('isOpen', false);
    await settled();
    this.helper.set('isOpen', true);
    await settled();
    document
      .querySelector('.oss-fullscreen-modal')
      ?.dispatchEvent(
        new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
      );
    await settled();

    assert.dom('.oss-fullscreen-modal').hasClass('oss-fullscreen-modal--open');
    assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');
    assert.ok(this.onAfterClose.notCalled);
    assert.strictEqual(document.body.style.overflow, 'hidden');
  });
});
