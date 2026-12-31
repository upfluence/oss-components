import EmberObject from '@ember/object';
import { click, render, settled, triggerKeyEvent, type TestContext } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

const CLOSE_BUTTON = '[data-control-name="fullscreen-modal-close-button"]';

async function pressEscape(target: string | Element): Promise<void> {
  await triggerKeyEvent(target, 'keydown', 'Escape');
  await triggerKeyEvent(target, 'keyup', 'Escape');
}

module('Integration | Component | o-s-s/fullscreen-modal', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function (this: TestContext) {
    this.onClose = sinon.stub();
    this.onAfterClose = sinon.stub();
    this.portalTarget = document.getElementById('ember-testing');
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
    assert.dom('[role="dialog"]').hasAttribute('aria-labelledby');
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

  test('when its content is scrollable, it can be focused to be scrolled with the keyboard', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:content>Long text</:content>
        </OSS::FullscreenModal>
      `
    );

    document.querySelector<HTMLElement>('.oss-fullscreen-modal__content')?.focus();
    assert.dom('.oss-fullscreen-modal__content').isFocused();
  });

  test('when animations are disabled, it still closes', async function (this: TestContext, assert) {
    assert.expect(2);
    const style = document.createElement('style');
    style.textContent = '.oss-fullscreen-modal { animation: none !important; }';
    document.head.append(style);
    this.state = EmberObject.create({ isOpen: true } as object);

    try {
      await render(
        hbs`
          <OSS::FullscreenModal
            @isOpen={{this.state.isOpen}}
            @onClose={{this.onClose}}
            @onAfterClose={{this.onAfterClose}}
          />
        `
      );
      this.state.set('isOpen', false);
      await settled();

      assert.dom('.oss-fullscreen-modal').doesNotExist();
      assert.ok(this.onAfterClose.calledOnce);
    } finally {
      style.remove();
    }
  });

  module('when the page has other elements', function (hooks) {
    hooks.beforeEach(function (this: TestContext) {
      this.state = EmberObject.create({ isDisplayed: true } as object);
      this.addToPage = (html: string): HTMLElement => {
        const element = document.createElement('div');
        element.innerHTML = html;
        this.portalTarget.append(element);
        this.added.push(element);
        return element;
      };
      this.added = [];
    });

    hooks.afterEach(function (this: TestContext) {
      this.added.forEach((element: HTMLElement) => element.remove());
    });

    test('they are inert while it is displayed, then usable again', async function (this: TestContext, assert) {
      const page = this.addToPage('<button type="button">Behind</button>');
      const alreadyInert = this.addToPage('<button type="button">Unavailable</button>');
      alreadyInert.inert = true;

      await render(
        hbs`{{#if this.state.isDisplayed}}<OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />{{/if}}`
      );
      assert.true(page.inert);
      assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');

      this.state.set('isDisplayed', false);
      await settled();
      assert.false(page.inert);
      assert.true(alreadyInert.inert, 'what was inert before stays inert');
    });

    test('the toasts and what is added later stay usable', async function (this: TestContext, assert) {
      const toasts = this.addToPage('<div class="toasts-container"></div>');

      await render(hbs`<OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />`);
      const dropdown = this.addToPage('<button type="button">Option</button>');

      assert.false(toasts.inert);
      assert.false(dropdown.inert);
      dropdown.querySelector('button')?.focus();
      assert.dom('button', dropdown).isFocused();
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

  test('when its content is portaled in the same render, that content stays usable', async function (this: TestContext, assert) {
    await render(
      hbs`
        <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}}>
          <:content>
            {{#in-element this.portalTarget insertBefore=null}}
              <div data-control-name="fullscreen-modal-calendar"><button type="button">1</button></div>
            {{/in-element}}
          </:content>
        </OSS::FullscreenModal>
      `
    );

    assert.dom('[data-control-name="fullscreen-modal-calendar"]').doesNotHaveAttribute('inert');
    await pressEscape('[data-control-name="fullscreen-modal-calendar"] button');
    assert.ok(this.onClose.notCalled, 'Escape in a portaled element does not close the modal');
  });

  module('when @onClose opens a confirmation', function () {
    test('with OSS::Dialog, the page stays locked once it is cancelled', async function (this: TestContext, assert) {
      assert.expect(5);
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
        assert.dom('.oss-dialog').exists();

        await click('[data-control-name="dialog-secondary-action-button"]');
        assert.dom('.oss-dialog').doesNotExist();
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

    test('it takes the focus and gives it back once cancelled', async function (this: TestContext, assert) {
      this.state = EmberObject.create({ confirming: false } as object);
      this.requestClose = () => this.state.set('confirming', true);
      this.mainAction = { label: 'Discard', action: sinon.stub() };
      this.secondaryAction = { label: 'Cancel', action: () => this.state.set('confirming', false) };

      await render(
        hbs`
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.requestClose}} />
          {{#if this.state.confirming}}
            {{#in-element this.portalTarget insertBefore=null}}
              <OSS::Dialog
                @title="Discard?"
                @mainAction={{this.mainAction}}
                @secondaryAction={{this.secondaryAction}}
              />
            {{/in-element}}
          {{/if}}
        `
      );
      await click(CLOSE_BUTTON);
      assert.dom('.oss-dialog').isFocused();
      assert.dom('.oss-fullscreen-modal').hasAttribute('inert');

      await click('[data-control-name="dialog-secondary-action-button"]');
      assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');
      assert.dom(CLOSE_BUTTON).isFocused();
    });

    test('when two dialogs are open above the modal, it stays inert until both are closed', async function (this: TestContext, assert) {
      this.state = EmberObject.create({ first: false, second: false } as object);
      this.closeDialog = sinon.stub();
      await render(
        hbs`
          <OSS::FullscreenModal @isOpen={{true}} @onClose={{this.onClose}} />
          {{#in-element this.portalTarget insertBefore=null}}
            <div>{{#if this.state.first}}<OSS::ModalDialog @title="First" @close={{this.closeDialog}} />{{/if}}</div>
            <div>{{#if this.state.second}}<OSS::ModalDialog @title="Second" @close={{this.closeDialog}} />{{/if}}</div>
          {{/in-element}}
        `
      );
      this.state.set('first', true);
      await settled();
      this.state.set('second', true);
      await settled();

      this.state.set('first', false);
      await settled();
      assert.dom('.oss-fullscreen-modal').hasAttribute('inert');

      this.state.set('second', false);
      await settled();
      assert.dom('.oss-fullscreen-modal').doesNotHaveAttribute('inert');
    });

    test('when both close in the same render, the modal is inert while it slides out and the page is restored', async function (this: TestContext, assert) {
      this.state = EmberObject.create({ isOpen: false, confirming: false } as object);
      this.requestClose = () => this.state.set('confirming', true);
      this.mainAction = {
        label: 'Discard',
        action: () => this.state.setProperties({ isOpen: false, confirming: false })
      };
      this.secondaryAction = { label: 'Cancel', action: sinon.stub() };

      await render(
        hbs`
          <button type="button" data-control-name="fullscreen-modal-trigger">Open</button>
          <OSS::FullscreenModal @isOpen={{this.state.isOpen}} @onClose={{this.requestClose}} />
          {{#if this.state.confirming}}
            {{#in-element this.portalTarget insertBefore=null}}
              <OSS::Dialog
                @title="Discard?"
                @mainAction={{this.mainAction}}
                @secondaryAction={{this.secondaryAction}}
              />
            {{/in-element}}
          {{/if}}
        `
      );
      document.querySelector<HTMLElement>('[data-control-name="fullscreen-modal-trigger"]')?.focus();
      this.state.set('isOpen', true);
      await settled();
      await click(CLOSE_BUTTON);
      await click('[data-control-name="dialog-primary-action-button"]');
      assert.dom('.oss-fullscreen-modal').hasAttribute('inert');

      document
        .querySelector('.oss-fullscreen-modal')
        ?.dispatchEvent(
          new AnimationEvent('animationend', { animationName: 'oss-fullscreen-modal-slide-out', bubbles: true })
        );
      await settled();
      assert.dom('.oss-fullscreen-modal').doesNotExist();
      assert.strictEqual(document.querySelectorAll('#ember-testing > [inert]').length, 0);
      assert.dom('[data-control-name="fullscreen-modal-trigger"]').isFocused();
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
