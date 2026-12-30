import EmberObject from '@ember/object';
import { click, render, settled, triggerKeyEvent, type TestContext } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

const CLOSE_BUTTON = '[data-control-name="fullscreen-modal-close-button"]';

function pressTab(options: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true, ...options });
  (document.activeElement ?? document.body).dispatchEvent(event);
  return event;
}

async function pressEscape(target: string | Element): Promise<void> {
  await triggerKeyEvent(target, 'keydown', 'Escape');
  await triggerKeyEvent(target, 'keyup', 'Escape');
}

module('Integration | Component | o-s-s/fullscreen-modal', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function (this: TestContext) {
    this.onClose = sinon.stub();
    this.onAfterClose = sinon.stub();
  });

  test('when opened, it renders named blocks', async function (this: TestContext, assert) {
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

  test('when opened, it renders outside the caller container', async function (this: TestContext, assert) {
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

  test('when opening and closing, it slides vertically from and to the bottom', async function (this: TestContext & {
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

  test('when the close button is activated, it reports the close request', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await click('[data-control-name="fullscreen-modal-close-button"]');

    assert.ok(this.onClose.calledOnce);
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when Escape is pressed, it reports the close request', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}} />
      `
    );

    await pressEscape(CLOSE_BUTTON);

    assert.ok(this.onClose.calledOnce);
  });

  test('when Tab reaches either end of the modal, focus wraps inside it', async function (this: TestContext, assert) {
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

  test('when Escape is pressed outside the modal, it does not request another close', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />
        <button type="button" data-control-name="confirmation-button">Keep editing</button>
      `
    );

    await pressEscape('[data-control-name="confirmation-button"]');

    assert.dom('.oss-fullscreen-modal').exists();
    assert.ok(this.onClose.notCalled);
  });

  test('when the caller cancels a close request, the modal stays open', async function (this: TestContext, assert) {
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

  test('when isOpen becomes false, it remains mounted until exit animation cleanup', async function (this: TestContext, assert) {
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

  test('when exit animation cleanup finishes, it restores body scrolling and focus', async function (this: TestContext, assert) {
    this.helper = EmberObject.create({ isOpen: false } as object);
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
    assert.strictEqual(getComputedStyle(document.body).overflow, 'hidden');
    assert.dom('[data-control-name="fullscreen-modal-close-button"]').isFocused();

    this.helper.set('isOpen', false);
    await settled();

    document
      .querySelector('.oss-fullscreen-modal')
      ?.dispatchEvent(
        new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
      );
    await settled();

    assert.notStrictEqual(getComputedStyle(document.body).overflow, 'hidden');
    assert.strictEqual(document.body.style.paddingRight, '12px');
    assert.strictEqual(document.activeElement, trigger);

    document.body.style.paddingRight = '';
  });

  test('when initially closed, it does not block the page', async function (this: TestContext, assert) {
    await render(hbs`<OSS::FullscreenModal @isOpen={{false}} @onClose={{this.onClose}} />`);

    assert.dom('.oss-fullscreen-modal').doesNotExist();
    assert.ok(this.onAfterClose.notCalled);
  });

  test('when reopened during the exit animation, it stays open without firing onAfterClose', async function (this: TestContext, assert) {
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
    assert.strictEqual(getComputedStyle(document.body).overflow, 'hidden');
  });

  test('when Escape was pressed in a dropdown that closed, its release does not close the modal', async function (this: TestContext, assert) {
    await render(hbs`<OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />`);

    await triggerKeyEvent(CLOSE_BUTTON, 'keyup', 'Escape');

    assert.ok(this.onClose.notCalled);
  });

  test('when the last control has a negative tabindex, focus still wraps', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:footer>
            <button type="button" data-control-name="fullscreen-modal-save">Save</button>
            <button type="button" tabindex="-1" data-control-name="fullscreen-modal-skipped">Skipped</button>
            <button type="button" style="visibility: hidden">Hidden</button>
          </:footer>
        </OSS::FullscreenModal>
      `
    );

    document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-save"]')?.focus();
    pressTab();
    assert.dom(CLOSE_BUTTON).isFocused();

    pressTab({ shiftKey: true });
    assert.dom('[data-control-name="fullscreen-modal-save"]').isFocused();
  });

  test('when focus is in a dropdown portaled to the body, Tab goes through it then back to the modal', async function (this: TestContext, assert) {
    this.body = document.body;
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:content>
            {{#in-element this.body insertBefore=null}}
              <ul>
                <li tabindex="0" data-control-name="dropdown-first-item">First</li>
                <li tabindex="0" data-control-name="dropdown-last-item">Last</li>
              </ul>
            {{/in-element}}
          </:content>
        </OSS::FullscreenModal>
      `
    );

    document.querySelector<HTMLElement>('[data-control-name="dropdown-first-item"]')?.focus();
    assert.notOk(pressTab().defaultPrevented);

    document.querySelector<HTMLElement>('[data-control-name="dropdown-last-item"]')?.focus();
    assert.ok(pressTab().defaultPrevented);
    assert.dom(CLOSE_BUTTON).isFocused();
  });

  test('when the focused element is removed from the modal, Escape still requests to close it', async function (this: TestContext, assert) {
    this.state = EmberObject.create({ step: 1 } as object);
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:content>
            {{#if (eq this.state.step 1)}}
              <button type="button" data-control-name="fullscreen-modal-next-step">Next</button>
            {{/if}}
          </:content>
        </OSS::FullscreenModal>
      `
    );

    document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-next-step"]')?.focus();
    this.state.set('step', 2);
    await settled();
    assert.strictEqual(document.activeElement, document.body);

    await pressEscape(document.body);
    assert.ok(this.onClose.calledOnce);
  });

  test('when an input of the modal has the autofocus modifier, it is focused, then focus goes back to the trigger', async function (this: TestContext, assert) {
    this.state = EmberObject.create({ isOpen: false } as object);
    await render(
      hbs`
        <button type="button" data-control-name="fullscreen-modal-trigger">Open</button>
        <OSS::FullscreenModal @isOpen={{this.state.isOpen}} @onClose={{this.onClose}}>
          <:content>
            <input type="text" data-control-name="fullscreen-modal-input" {{enable-input-autofocus}} />
          </:content>
        </OSS::FullscreenModal>
      `
    );

    document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-trigger"]')?.focus();
    this.state.set('isOpen', true);
    await settled();
    assert.dom('[data-control-name="fullscreen-modal-input"]').isFocused();

    this.state.set('isOpen', false);
    await settled();
    document
      .querySelector('.oss-fullscreen-modal')
      ?.dispatchEvent(
        new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
      );
    await settled();
    assert.dom('[data-control-name="fullscreen-modal-trigger"]').isFocused();
  });

  test('when the content has no control, it can still be reached with Tab to be scrolled', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:content>Long text</:content>
        </OSS::FullscreenModal>
      `
    );

    assert.dom(CLOSE_BUTTON).isFocused();
    assert.notOk(pressTab().defaultPrevented, 'the browser moves the focus to the content');

    pressTab({ shiftKey: true });
    assert.dom('.oss-fullscreen-modal__content').isFocused();
  });

  test('when the last control is an editable region, focus wraps to it', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:footer>
            <div contenteditable="true" data-control-name="fullscreen-modal-editor">Text</div>
            <div contenteditable="false">Read only</div>
          </:footer>
        </OSS::FullscreenModal>
      `
    );

    pressTab({ shiftKey: true });
    assert.dom('[data-control-name="fullscreen-modal-editor"]').isFocused();
  });

  test('when the last control is an iframe, focus wraps to it', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:footer>
            <iframe title="Preview" srcdoc="<p>Preview</p>" data-control-name="fullscreen-modal-iframe"></iframe>
          </:footer>
        </OSS::FullscreenModal>
      `
    );

    pressTab({ shiftKey: true });
    assert.dom('[data-control-name="fullscreen-modal-iframe"]').isFocused();
  });

  module('when the last control is a radio group', function () {
    test('with a checked option, focus wraps from and to that option', async function (this: TestContext, assert) {
      await render(
        hbs`
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
            <:footer>
              <input type="radio" name="mode" aria-label="One" data-control-name="fullscreen-modal-radio-one" checked />
              <input type="radio" name="mode" aria-label="Two" />
            </:footer>
          </OSS::FullscreenModal>
        `
      );

      document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-radio-one"]')?.focus();
      pressTab();
      assert.dom(CLOSE_BUTTON).isFocused();

      pressTab({ shiftKey: true });
      assert.dom('[data-control-name="fullscreen-modal-radio-one"]').isFocused();
    });

    test('without a checked option, focus wraps from any of its options', async function (this: TestContext, assert) {
      await render(
        hbs`
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
            <:footer>
              <input type="radio" name="mode" aria-label="One" data-control-name="fullscreen-modal-radio-one" />
              <input type="radio" name="mode" aria-label="Two" />
            </:footer>
          </OSS::FullscreenModal>
        `
      );

      document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-radio-one"]')?.focus();
      pressTab();
      assert.dom(CLOSE_BUTTON).isFocused();
    });
  });

  test('when opened above an OSS::ModalDialog, Escape only requests to close the full-screen modal', async function (this: TestContext, assert) {
    this.state = EmberObject.create({ isOpen: false } as object);
    this.closeDialog = sinon.stub();
    await render(
      hbs`
        <OSS::ModalDialog @title="Below" @close={{this.closeDialog}} />
        <OSS::FullscreenModal @isOpen={{this.state.isOpen}} @onClose={{this.onClose}} />
      `
    );

    this.state.set('isOpen', true);
    await settled();
    await pressEscape(CLOSE_BUTTON);

    assert.ok(this.onClose.calledOnce);
    assert.ok(this.closeDialog.notCalled);
  });

  module('when @onClose opens a confirmation', function () {
    test('with OSS::Dialog, focus moves to it, stays in it, and comes back once it is cancelled', async function (this: TestContext, assert) {
      assert.expect(8);
      this.state = EmberObject.create({ confirming: false } as object);
      this.requestClose = () => this.state.set('confirming', true);
      this.mainAction = { label: 'Discard', action: sinon.stub() };
      this.secondaryAction = { label: 'Cancel', action: () => this.state.set('confirming', false) };
      document.body.style.paddingRight = '12px';

      try {
        await render(
          hbs`
            <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.requestClose}} />
            {{#if this.state.confirming}}
              <OSS::Dialog
                @title="Discard?"
                @mainAction={{this.mainAction}}
                @secondaryAction={{this.secondaryAction}}
              />
            {{/if}}
          `
        );
        await click(CLOSE_BUTTON);
        assert.dom('.oss-dialog').isFocused();

        document.querySelector<HTMLElement>('[data-control-name="dialog-secondary-action-button"]')?.focus();
        pressTab();
        assert.dom('[data-control-name="dialog-primary-action-button"]').isFocused();
        pressTab({ shiftKey: true });
        assert.dom('[data-control-name="dialog-secondary-action-button"]').isFocused();

        await click('[data-control-name="dialog-secondary-action-button"]');
        assert.dom('.oss-dialog').doesNotExist();
        assert.dom(CLOSE_BUTTON).isFocused();
        assert.strictEqual(
          getComputedStyle(document.body).overflow,
          'hidden',
          'the page is still locked behind the modal'
        );
        assert.strictEqual(document.body.style.overflow, '', 'no inline overflow is left behind');
        assert.strictEqual(document.body.style.paddingRight, '12px', 'the original padding is kept');
      } finally {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    });

    test('when it is removed together with the modal, the body styles are left as they were', async function (this: TestContext, assert) {
      assert.expect(3);
      this.state = EmberObject.create({ isDisplayed: true, confirming: false } as object);
      this.closeDialog = sinon.stub();
      document.body.style.paddingRight = '12px';

      try {
        await render(
          hbs`
            {{#if this.state.isDisplayed}}
              <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />
              {{#if this.state.confirming}}
                <OSS::ModalDialog @title="Discard?" @close={{this.closeDialog}} />
              {{/if}}
            {{/if}}
          `
        );
        this.state.set('confirming', true);
        await settled();
        this.state.set('isDisplayed', false);
        await settled();

        assert.dom('.oss-fullscreen-modal').doesNotExist();
        assert.strictEqual(document.body.style.overflow, '');
        assert.strictEqual(document.body.style.paddingRight, '12px');
      } finally {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    });

    test('with OSS::ModalDialog, the Escape press that opens it does not dismiss it, the next one does', async function (this: TestContext, assert) {
      this.state = EmberObject.create({ confirming: false } as object);
      this.requestClose = sinon.stub().callsFake(() => this.state.set('confirming', true));
      this.closeDialog = () => this.state.set('confirming', false);

      await render(
        hbs`
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.requestClose}} />
          {{#if this.state.confirming}}
            <OSS::ModalDialog @title="Discard?" @close={{this.closeDialog}} />
          {{/if}}
        `
      );

      await pressEscape(CLOSE_BUTTON);
      assert.dom('.oss-modal-dialog').exists();

      await pressEscape('.oss-modal-dialog');
      assert.dom('.oss-modal-dialog').doesNotExist();
      assert.dom('.oss-fullscreen-modal').exists();
      assert.ok(this.requestClose.calledOnce);
    });
  });
});
