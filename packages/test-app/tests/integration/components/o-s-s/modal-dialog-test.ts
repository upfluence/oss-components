import EmberObject from '@ember/object';
import { render, setupOnerror, settled, triggerKeyEvent, click, type TestContext } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/modal-dialog', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    this.closeModal = sinon.stub();
  });

  test('it renders', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md" />`
    );
    assert.dom('.oss-modal-dialog').exists();
  });

  test('On escape button the modal is closed', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md" />`
    );

    await triggerKeyEvent('.oss-modal-dialog', 'keyup', 27);
    assert.ok(this.closeModal.calledOnce);
  });

  test('when it is removed without having locked the page, the body styles are left as they were', async function (assert) {
    assert.expect(3);
    this.state = EmberObject.create({ isOpen: true } as object);
    // The page is already locked, so there is no scrollbar to hide.
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = '12px';

    try {
      await render(
        hbs`{{#if this.state.isOpen}}<OSS::ModalDialog @title="Example modal" @close={{this.closeModal}} />{{/if}}`
      );
      this.state.set('isOpen', false);
      await settled();

      assert.dom('.oss-modal-dialog').doesNotExist();
      assert.strictEqual(document.body.style.overflow, 'hidden');
      assert.strictEqual(document.body.style.paddingRight, '12px');
    } finally {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  });

  module('focus', function (hooks) {
    hooks.beforeEach(function (this: TestContext) {
      this.portalTarget = document.getElementById('ember-testing');
      this.state = EmberObject.create({ isOpen: false } as object);
    });

    test('when opened, it takes the focus and leaves the page usable, then gives the focus back', async function (this: TestContext, assert) {
      await render(
        hbs`
          <button type="button" data-control-name="modal-trigger">Open</button>
          {{#if this.state.isOpen}}
            {{#in-element this.portalTarget insertBefore=null}}
              <OSS::ModalDialog @title="Example modal" @close={{this.closeModal}} />
            {{/in-element}}
          {{/if}}
        `
      );
      const trigger = document.querySelector<HTMLElement>('[data-control-name="modal-trigger"]');
      trigger?.focus();
      this.state.set('isOpen', true);
      await settled();
      assert.dom('.oss-modal-dialog').isFocused();
      assert.dom('[inert]', this.portalTarget).doesNotExist();

      this.state.set('isOpen', false);
      await settled();
      assert.dom('[data-control-name="modal-trigger"]').isFocused();
    });

    test('when an input is autofocused, it keeps the focus', async function (this: TestContext, assert) {
      await render(
        hbs`
          <OSS::ModalDialog @title="Example modal" @close={{this.closeModal}}>
            <:content><input type="text" data-control-name="modal-input" {{enable-input-autofocus}} /></:content>
          </OSS::ModalDialog>
        `
      );

      assert.dom('[data-control-name="modal-input"]').isFocused();
    });

    test('when the user has moved to another part of the page, closing it does not take the focus back', async function (this: TestContext, assert) {
      this.state.set('isOpen', true);
      await render(
        hbs`
          <input type="text" data-control-name="chat-input" />
          {{#if this.state.isOpen}}
            <OSS::ModalDialog @title="Example modal" @close={{this.closeModal}} />
          {{/if}}
        `
      );

      document.querySelector<HTMLElement>('[data-control-name="chat-input"]')?.focus();
      this.state.set('isOpen', false);
      await settled();
      assert.dom('[data-control-name="chat-input"]').isFocused();
    });
  });

  test('The cross button at the top right of the modal closes the modal', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md" />`
    );

    await click('.fa-times');
    assert.ok(this.closeModal.calledOnce);
  });

  test('The title parameter is properly displayed', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md" />`
    );

    assert.dom('.oss-modal-dialog .title').hasText('Example modal');
  });

  test('The subtitle parameter is properly displayed', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @subtitle="Subtitle" @close={{this.closeModal}} @size="md" />`
    );

    assert.dom('.oss-modal-dialog .subtitle').hasText('Subtitle');
  });

  test('The icon parameter is properly displayed', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="Example modal" @icon="fab fa-instagram" @close={{this.closeModal}} @size="md" />`
    );

    assert.dom('.oss-modal-dialog header i.fab').hasClass('fa-instagram');
  });

  test('The illustration named-block is properly displayed', async function (assert) {
    await render(
      hbs`
      <OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md">
        <:illustration>
          <p class="illustration-container">Illustration</p>
        </:illustration>
      </OSS::ModalDialog>`
    );

    assert.dom('.illustration-container').exists();
  });

  test('The content named-block is properly displayed', async function (assert) {
    await render(
      hbs`
      <OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md">
        <:content>
          <p>This is the content</p>
        </:content>
      </OSS::ModalDialog>`
    );

    assert.dom('.oss-modal-dialog--content').hasText('This is the content');
  });

  test('The footer named-block is properly displayed', async function (assert) {
    await render(
      hbs`
      <OSS::ModalDialog @title="Example modal" @subtitle="subtitle" @close={{this.closeModal}} @size="md">
        <:footer>
          footer content
        </:footer>
      </OSS::ModalDialog>`
    );

    assert.dom('.oss-modal-dialog footer').hasText('footer content');
  });

  module('Queue management - if the @enqueue param is truthy', (hooks) => {
    hooks.beforeEach(function () {
      this.clock = sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    });

    hooks.afterEach(function () {
      this.clock.restore();
    });

    module('When rendering two modals', () => {
      test('The second modal is not displayed', async function (assert) {
        await render(
          hbs`<OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                              data-control-name="modal-a" />
              <OSS::ModalDialog @title="MODAL B" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                              data-control-name="modal-b" />`
        );
        assert.dom('[data-control-name="modal-a"]').exists();
        assert.dom('[data-control-name="modal-b"]').doesNotExist();
      });

      test('When Modal A is closed, Modal B is displayed', async function (assert) {
        this.helper = EmberObject.create({
          displayModalA: true
        } as object);
        await render(
          hbs`
          {{#if this.helper.displayModalA}}
            <OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                              data-control-name="modal-a" />
          {{/if}}
          <OSS::ModalDialog @title="MODAL B" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                            data-control-name="modal-b" />`
        );
        assert.dom('[data-control-name="modal-a"]').exists();
        assert.dom('[data-control-name="modal-b"]').doesNotExist();
        await click('.fa-times');
        assert.ok(this.closeModal.calledOnce);
        this.helper.set('displayModalA', false);
        await settled();
        await this.clock.tickAsync(1000);
        await settled();
        assert.dom('[data-control-name="modal-a"]').doesNotExist();
        assert.dom('[data-control-name="modal-b"]').exists();
      });
    });

    module('When rendering multiple modals', () => {
      test('Only the first modal is displayed', async function (assert) {
        await render(
          hbs`<OSS::ModalDialog @title="MODAL C" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                              data-control-name="modal-c" />
              <OSS::ModalDialog @title="MODAL B" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                                data-control-name="modal-b" />
              <OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                                data-control-name="modal-a" />`
        );
        assert.dom('[data-control-name="modal-c"]').exists();
        assert.dom('[data-control-name="modal-a"]').doesNotExist();
        assert.dom('[data-control-name="modal-b"]').doesNotExist();
      });

      test('Open & close modal flow check', async function (assert) {
        this.helper = EmberObject.create({
          displayModalA: true,
          displayModalB: true,
          displayModalC: true
        } as object);
        await render(
          hbs`
            {{#if this.helper.displayModalA}}
              <OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                                data-control-name="modal-a" />
            {{/if}}
            {{#if this.helper.displayModalB}}
              <OSS::ModalDialog @title="MODAL B" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                                data-control-name="modal-b" />
            {{/if}}
            {{#if this.helper.displayModalC}}
              <OSS::ModalDialog @title="MODAL C" @subtitle="subtitle" @close={{this.closeModal}} @enqueue={{true}}
                                data-control-name="modal-c" />
            {{/if}}
          `
        );
        assert.dom('[data-control-name="modal-a"]').exists();
        assert.dom('[data-control-name="modal-b"]').doesNotExist();
        assert.dom('[data-control-name="modal-c"]').doesNotExist();

        await click('.fa-times');
        assert.ok(this.closeModal.calledOnce);
        this.helper.set('displayModalA', false);
        assert.false(this.helper.displayModalA);

        await settled();
        await this.clock.tickAsync(1000);
        await settled();
        assert.dom('[data-control-name="modal-a"]').doesNotExist();
        assert.dom('[data-control-name="modal-b"]').exists();
        assert.dom('[data-control-name="modal-c"]').doesNotExist();

        await click('.fa-times');
        assert.ok(this.closeModal.calledTwice);
        this.helper.set('displayModalB', false);
        assert.false(this.helper.displayModalB);

        await settled();
        await this.clock.tickAsync(1000);
        await settled();
        assert.dom('[data-control-name="modal-a"]').doesNotExist();
        assert.dom('[data-control-name="modal-b"]').doesNotExist();
        assert.dom('[data-control-name="modal-c"]').exists();
      });
    });
  });

  test('If the enqueue parameter is falsy, rendering multiple modals opens all of them', async function (assert) {
    await render(
      hbs`<OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}}
                            data-control-name="modal-a" />
          <OSS::ModalDialog @title="MODAL B" @subtitle="subtitle" @close={{this.closeModal}}
                            data-control-name="modal-b" />`
    );
    assert.dom('[data-control-name="modal-a"]').exists();
    assert.dom('[data-control-name="modal-b"]').exists();
  });

  module('Clicking outside', function () {
    test('It triggers the close action', async function (assert) {
      await render(
        hbs`<OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}}
                              data-control-name="modal-a" />`
      );

      assert.ok(this.closeModal.notCalled);
      await click('.oss-modal-dialog-backdrop');
      assert.ok(this.closeModal.calledOnce);
    });

    test('If the disableClickOutside parameter is truthy, it does not trigger the close action', async function (assert) {
      await render(
        hbs`<OSS::ModalDialog @title="MODAL A" @subtitle="subtitle" @close={{this.closeModal}}
                              data-control-name="modal-a" @disableClickOutside={{true}}/>`
      );

      assert.ok(this.closeModal.notCalled);
      await click('.oss-modal-dialog-backdrop');
      assert.ok(this.closeModal.notCalled);
    });
  });

  module('Error management', function () {
    test('The component throws an error if the title parameter is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::ModalDialog] The title parameter is mandatory'
        );
      });

      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::ModalDialog @close={{this.closeModal}}></OSS::ModalDialog>{{/if}}`
      );
    });

    test('The component throws an error if the close parameter is not passed', async function (assert) {
      assert.expect(1);
      setupOnerror((error: any) => {
        assert.strictEqual(
          error.message,
          'Assertion Failed: [component][OSS::ModalDialog] The close function is mandatory'
        );
      });

      await renderExpectingError(
        this,
        hbs`{{#if this.show}}<OSS::ModalDialog @title="Test"></OSS::ModalDialog>{{/if}}`
      );
    });
  });
});
