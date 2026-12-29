import { render, scrollTo, waitFor, waitUntil, type TestContext } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

module('Integration | Component | modifiers/scroll-shadow', function (hooks) {
  setupRenderingTest(hooks);

  const itemNumbers: Array<number> = new Array(6).fill(null).map((_, i) => i);

  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  module('when container has scrollbar', function (hooks) {
    hooks.beforeEach(function () {
      this.itemNumbers = itemNumbers;
    });

    test('it should have scroll shadow class', async function (assert) {
      await render(hbs`
        <div style="position: relative">
          <div class="items-container" style="max-height: 80px;overflow: auto;" {{scroll-shadow}}>
            {{#each this.itemNumbers as |itemNumber|}}
              <div>Item {{itemNumber}}</div>
            {{/each}}
          </div>
        </div>
      `);
      await waitFor('.scroll-shadow', { timeout: 2000 });

      assert.dom('.items-container').hasClass('scroll-shadow');
    });

    module('when using color', function () {
      test('with default color', async function (assert) {
        await render(hbs`
          <div style="position: relative">
            <div class="items-container" style="max-height: 80px;overflow: auto;" {{scroll-shadow}}>
              {{#each this.itemNumbers as |itemNumber|}}
                <div>Item {{itemNumber}}</div>
              {{/each}}
            </div>
          </div>
        `);
        await waitFor('.scroll-shadow--default', { timeout: 2000 });

        assert.dom('.items-container').hasClass('scroll-shadow--default');
      });

      test('with field color', async function (assert) {
        await render(hbs`
          <div style="position: relative">
            <div class="items-container" style="max-height: 80px;overflow: auto;" {{scroll-shadow color="field"}}>
              {{#each this.itemNumbers as |itemNumber|}}
                <div>Item {{itemNumber}}</div>
              {{/each}}
            </div>
          </div>
        `);
        await waitFor('.scroll-shadow--field', { timeout: 2000 });

        assert.dom('.items-container').hasClass('scroll-shadow--field');
      });
    });
  });

  module('when container has not scrollbar', function (hooks) {
    hooks.beforeEach(function () {
      this.itemNumbers = itemNumbers;
    });

    test('it should not have scroll shadow classes', async function (assert) {
      await render(hbs`
        <div style="position: relative">
          <div class="items-container" {{scroll-shadow}}>
            {{#each this.itemNumbers as |itemNumber|}}
              <div>Item {{itemNumber}}</div>
            {{/each}}
          </div>
        </div>
      `);

      assert.dom('.items-container').doesNotHaveClass('scroll-shadow');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--white');
    });
  });

  module('when followScroll is true', (hooks) => {
    hooks.beforeEach(function (this: TestContext) {
      this.itemNumbers = itemNumbers;
    });

    test('it shows only the bottom shadow when the content is scrolled to the top', async function (this: TestContext, assert) {
      await renderFollowScrollContainer();

      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });

      assert.dom('.items-container').hasClass('scroll-shadow--bottom');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--top');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow');
    });

    test('it shows only the top shadow when the content is scrolled to the bottom', async function (this: TestContext, assert) {
      await renderFollowScrollContainer();

      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });
      await scrollTo('.items-container', 0, 1000);
      await waitFor('.items-container.scroll-shadow--top:not(.scroll-shadow--bottom)', { timeout: 2000 });

      assert.dom('.items-container').hasClass('scroll-shadow--top');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--bottom');
    });

    test('it shows both shadows when the content is scrolled to the middle', async function (this: TestContext, assert) {
      await renderFollowScrollContainer();

      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });
      await scrollTo('.items-container', 0, 20);
      await waitFor('.items-container.scroll-shadow--top', { timeout: 2000 });

      assert.dom('.items-container').hasClass('scroll-shadow--top');
      assert.dom('.items-container').hasClass('scroll-shadow--bottom');
    });

    test('it removes the shadows when the content stops overflowing', async function (this: TestContext, assert) {
      await renderFollowScrollContainer();

      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });
      (document.querySelector('.items-container') as HTMLElement).style.maxHeight = 'none';
      await waitUntil(() => !document.querySelector('.items-container.scroll-shadow--bottom'), { timeout: 2000 });

      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--bottom');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--top');
    });

    test('it removes the shadows when a text change stops the overflow of a fixed-height container', async function (this: TestContext, assert) {
      this.text = 'Item '.repeat(100);
      await render(hbs`
        <div style="position: relative">
          <div class="items-container" style="height: 80px;width: 100px;overflow-y: scroll;" {{scroll-shadow followScroll=true}}>
            <div class="item-text">{{this.text}}</div>
          </div>
        </div>
      `);

      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });
      (document.querySelector('.item-text')?.firstChild as Text).data = 'Item';
      await waitUntil(() => !document.querySelector('.items-container.scroll-shadow--bottom'), { timeout: 2000 });

      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--bottom');
      assert.dom('.items-container').doesNotHaveClass('scroll-shadow--top');
    });

    test('the gradient stops where the scrollbar starts', async function (this: TestContext, assert) {
      await renderFollowScrollContainer();
      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });

      const { offsetWidth, clientWidth } = document.querySelector('.items-container') as HTMLElement;
      assert.dom('.items-container').hasPseudoElementStyle('::after', { right: `${offsetWidth - clientWidth}px` });
    });

    test('it keeps the color class when the class attribute is updated along with the content', async function (this: TestContext, assert) {
      this.itemNumbers = [];
      await render(hbs`
        <div style="position: relative">
          <div
            class="items-container {{unless this.itemNumbers.length 'items-container--empty'}}"
            style="max-height: 80px;overflow: auto;"
            {{scroll-shadow followScroll=true}}
          >
            {{#each this.itemNumbers as |itemNumber|}}
              <div>Item {{itemNumber}}</div>
            {{/each}}
          </div>
        </div>
      `);

      this.set('itemNumbers', itemNumbers);
      await waitFor('.items-container.scroll-shadow--bottom', { timeout: 2000 });

      assert.dom('.items-container').doesNotHaveClass('items-container--empty');
      assert.dom('.items-container').hasClass('scroll-shadow--default');
    });

    test('it applies the color class', async function (this: TestContext, assert) {
      await render(hbs`
        <div style="position: relative">
          <div class="items-container" style="max-height: 80px;overflow: auto;" {{scroll-shadow followScroll=true color="field"}}>
            {{#each this.itemNumbers as |itemNumber|}}
              <div>Item {{itemNumber}}</div>
            {{/each}}
          </div>
        </div>
      `);

      assert.dom('.items-container').hasClass('scroll-shadow--field');
    });
  });

  module('when container change scrollbar dynamically', function (hooks) {
    const originalResizeObserver = window.ResizeObserver;

    hooks.beforeEach(function () {
      this.itemNumbers = itemNumbers;
    });

    hooks.afterEach(function () {
      window.ResizeObserver = originalResizeObserver;
    });

    test('it should call ResizeObserver', async function (assert) {
      const resizeObserverStub = sinon.stub(ResizeObserverMock.prototype, 'observe');
      window.ResizeObserver = ResizeObserverMock;

      await render(hbs`
        <div style="position: relative">
          <div class="items-container" {{scroll-shadow}}>
            {{#each this.itemNumbers as |itemNumber|}}
              <div>Item {{itemNumber}}</div>
            {{/each}}
          </div>
        </div>
      `);

      const container: HTMLElement | null = document.querySelector('.items-container');
      container!.style.maxHeight = '80px';
      container!.style.overflow = 'auto';

      assert.ok(resizeObserverStub.calledOnce);
    });
  });

  async function renderFollowScrollContainer(): Promise<void> {
    await render(hbs`
      <div style="position: relative">
        <div class="items-container" style="max-height: 80px;overflow: auto;" {{scroll-shadow followScroll=true}}>
          {{#each this.itemNumbers as |itemNumber|}}
            <div>Item {{itemNumber}}</div>
          {{/each}}
        </div>
      </div>
    `);
  }
});
