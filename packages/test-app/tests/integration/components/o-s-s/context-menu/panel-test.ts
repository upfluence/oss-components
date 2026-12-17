import { setComponentTemplate } from '@ember/component';
import {
  click,
  render,
  settled,
  triggerEvent,
  triggerKeyEvent,
  waitUntil,
  type TestContext
} from '@ember/test-helpers';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { SUBPANEL_OFFSET } from '@upfluence/oss-components/components/o-s-s/context-menu/panel';

class ReferenceTargetState {
  @tracked element: HTMLElement | null = null;
}

class MenuItemsState {
  @tracked items: unknown[];

  constructor(items: unknown[]) {
    this.items = items;
  }
}

module('Integration | Component | o-s-s/context-menu/panel', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks, 'en-us');

  hooks.beforeEach(function () {
    this.subItems = [
      { title: 'Sub Item 1.1', action: sinon.stub() },
      { title: 'Sub Item 1.2', action: sinon.stub() },
      { title: 'Sub Item 1.3', action: sinon.stub() }
    ];
    this.items = [
      { title: 'Item 1', action: sinon.stub(), items: this.subItems },
      {
        title: 'Item 2',
        action: sinon.stub()
      }
    ];

    this.onCloseStub = sinon.stub();
  });

  test('it renders properly', async function (assert) {
    await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

    assert.dom('.context-menu-panel__dropdown').exists();
    assert.dom('.context-menu-panel__dropdown li .oss-infinite-select-option').exists({ count: 2 });
  });

  test('When referenceTarget is passed, it attaches and moves with the target', async function (assert) {
    await render(hbs`
      {{#if this.isInitialized}}
        <OSS::ContextMenu::Panel @items={{this.items}}
                                 @referenceTarget={{this.referenceTarget}}
                                 @placement="bottom-start" />
      {{/if}}
      <OSS::Button id="first_button" @label="first" />
      <OSS::Button id="second_button" @label="second" />
    `);

    const buttonRef = document.querySelector('#second_button') as HTMLElement;

    this.set('referenceTarget', buttonRef);
    this.set('isInitialized', true);
    await settled();
    const panelRef = document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement;
    assert.strictEqual(panelRef.style.top, '36px');
    await waitUntil(() => panelRef.style.left === '63.5px', { timeout: 300 });
    assert.strictEqual(panelRef.style.left, '63.5px');
    buttonRef.style.marginLeft = '50px';
    await settled();
    assert.strictEqual(panelRef.style.top, '36px');
    await waitUntil(() => panelRef.style.left === '113.5px', { timeout: 300 });
    assert.strictEqual(panelRef.style.left, '113.5px');
  });

  module('placement', function () {
    test('When placement is set to right-start, it positions the panel accordingly', async function (assert) {
      await render(hbs`
      {{#if this.isInitialized}}
        <OSS::ContextMenu::Panel @items={{this.items}}
                                 @referenceTarget={{this.referenceTarget}}
                                 @placement="right-start" />
      {{/if}}
      <OSS::Button id="trigger" @label="Trigger" />
    `);

      const buttonRef = document.querySelector('#trigger') as HTMLElement;

      this.set('referenceTarget', buttonRef);
      this.set('isInitialized', true);
      const panelRef = document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement;
      const qunitTestContainer = buttonRef.offsetParent as HTMLElement;
      const leftPosition = buttonRef.getBoundingClientRect().left - qunitTestContainer.getBoundingClientRect().left;
      await settled();
      const expectedLeftPosition =
        Number(((leftPosition + buttonRef.getBoundingClientRect().width) * 2).toFixed(4)) + 'px';
      const expectedTopPosition = 0 + 'px';
      assert.strictEqual(expectedLeftPosition, panelRef.style.left);
      assert.strictEqual(expectedTopPosition, panelRef.style.top);
    });

    test('When placement is set to bottom-start, it positions the panel accordingly', async function (assert) {
      await render(hbs`
      {{#if this.isInitialized}}
        <OSS::ContextMenu::Panel @items={{this.items}}
                                 @referenceTarget={{this.referenceTarget}}
                                 @placement="bottom-start" />
      {{/if}}
      <OSS::Button id="trigger" @label="Trigger" />
    `);

      const buttonRef = document.querySelector('#trigger') as HTMLElement;

      this.set('referenceTarget', buttonRef);
      this.set('isInitialized', true);
      const panelRef = document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement;
      const qunitTestContainer = buttonRef.offsetParent as HTMLElement;
      const topPosition = buttonRef.getBoundingClientRect().top - qunitTestContainer.getBoundingClientRect().top;
      await settled();
      const expectedLeftPosition = 0 + 'px';
      const expectedTopPosition =
        Number(((topPosition + buttonRef.getBoundingClientRect().height) * 2).toFixed(4)) + 'px';
      assert.strictEqual(expectedLeftPosition, panelRef.style.left);
      assert.strictEqual(expectedTopPosition, panelRef.style.top);
    });
  });

  module('placement bottom-end', function () {
    test('it aligns the panel on the right of its reference target', async function (this: TestContext, assert) {
      this.reference = new ReferenceTargetState();
      await render(hbs`
        <div style="display: flex; justify-content: center;">
          <OSS::Button id="trigger" @label="Trigger" />
        </div>
        {{#if this.reference.element}}
          <OSS::ContextMenu::Panel @items={{this.items}}
                                   @referenceTarget={{this.reference.element}}
                                   @placement="bottom-end" />
        {{/if}}
      `);

      this.reference.element = document.querySelector('#trigger') as HTMLElement;
      await settled();

      const panelRight = (
        document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement
      ).getBoundingClientRect().right;
      const buttonRight = (document.querySelector('#trigger') as HTMLElement).getBoundingClientRect().right;
      assert.strictEqual(Math.round(panelRight), Math.round(buttonRight));
    });
  });

  module('Offset', function () {
    test('When offset is 0, panel is stuck to his reference target', async function (assert) {
      this.offset = 0;
      await render(hbs`
      {{#if this.isInitialized}}
        <OSS::ContextMenu::Panel @items={{this.items}}
                                 @referenceTarget={{this.referenceTarget}}
                                 @placement="bottom-start"
                                 @offset={{this.offset}} />
      {{/if}}
      <OSS::Button id="trigger" @label="Trigger" />
    `);

      const buttonRef = document.querySelector('#trigger') as HTMLElement;

      this.set('referenceTarget', buttonRef);
      this.set('isInitialized', true);
      const panelRef = document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement;
      await settled();
      assert.strictEqual(panelRef.style.top, '36px');
    });

    test('When offset is defined, panel is is moved by that many pixels than defined to his reference target', async function (assert) {
      this.offset = 20;
      await render(hbs`
      {{#if this.isInitialized}}
        <OSS::ContextMenu::Panel @items={{this.items}}
                                 @referenceTarget={{this.referenceTarget}}
                                 @placement="bottom-start"
                                 @offset={{this.offset}} />
      {{/if}}
      <OSS::Button id="trigger" @label="Trigger" />
    `);

      const buttonRef = document.querySelector('#trigger') as HTMLElement;

      this.set('referenceTarget', buttonRef);
      this.set('isInitialized', true);
      const panelRef = document.querySelector('.context-menu-panel__scrollable-container') as HTMLElement;
      await settled();
      assert.strictEqual(panelRef.style.top, '56px');
    });
  });

  module('When items are passed', function () {
    module('if items has subitems', function () {
      test('Clicking on item opens a submenu on the right of the trigger element', async function (assert) {
        await render(hbs`
          {{#if this.isInitialized}}
            <OSS::ContextMenu::Panel @items={{this.items}}
                                     @referenceTarget={{this.referenceTarget}}
                                     @placement="bottom-start"
                                     @offset={{this.offset}} />
          {{/if}}
          <OSS::Button id="trigger" @label="Trigger" />
        `);

        const buttonRef = document.querySelector('#trigger') as HTMLElement;

        this.set('referenceTarget', buttonRef);
        this.set('isInitialized', true);

        assert.dom('div.context-menu-panel__scrollable-container').exists({ count: 1 });
        await click('div.context-menu-panel__scrollable-container li:nth-of-type(1) .oss-infinite-select-option');
        assert.dom('div.context-menu-panel__scrollable-container').exists({ count: 2 });
        const panels = document.querySelectorAll('div.context-menu-panel__scrollable-container');
        const triggerPosition = (
          panels[0]?.querySelector('div.context-menu-panel__dropdown li:nth-of-type(1)') as HTMLElement
        ).getBoundingClientRect();
        assert.strictEqual(triggerPosition.x + triggerPosition.width, panels[1]?.getBoundingClientRect().x);
        assert.strictEqual(triggerPosition.y + SUBPANEL_OFFSET / 2, panels[1]?.getBoundingClientRect().y);
      });

      test('Submenu items are properly displayed', async function (assert) {
        await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

        assert.dom('div.context-menu-panel__dropdown').exists({ count: 1 });
        await click('div.context-menu-panel__dropdown li:nth-of-type(1) .oss-infinite-select-option');
        assert.dom('div.context-menu-panel__dropdown').exists({ count: 2 });
        const panels = document.querySelectorAll('div.context-menu-panel__dropdown');
        assert.strictEqual(panels[1]?.querySelectorAll('li').length, 3);
        assert.strictEqual(
          (panels[1]?.querySelector('li:nth-of-type(1)') as HTMLElement).textContent?.trim(),
          'Sub Item 1.1'
        );
        assert.strictEqual(
          (panels[1]?.querySelector('li:nth-of-type(2)') as HTMLElement).textContent?.trim(),
          'Sub Item 1.2'
        );
        assert.strictEqual(
          (panels[1]?.querySelector('li:nth-of-type(3)') as HTMLElement).textContent?.trim(),
          'Sub Item 1.3'
        );
      });
    });

    test('If item has custom component it render the component instead of default one', async function (assert) {
      class TestComponent extends Component {}
      setComponentTemplate(hbs`<div data-control-name="custom-row">{{@item.title}}</div>` as any, TestComponent);
      this.owner.register('component:test-component', TestComponent);

      this.items = [{ title: 'custom', action: () => console.log('Item 1 clicked'), rowRenderer: TestComponent }];
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

      assert.dom('.context-menu-panel__dropdown li [data-control-name="custom-row"]').exists();
    });

    test('Clicking on a custom row triggers its action once', async function (this: TestContext, assert) {
      class TestComponent extends Component {}
      setComponentTemplate(hbs`<div data-control-name="custom-row">{{@item.title}}</div>` as any, TestComponent);
      this.customAction = sinon.stub();
      this.items = [{ title: 'custom', action: this.customAction, rowRenderer: TestComponent }];
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} @onClose={{this.onCloseStub}} />`);

      await click('.context-menu-panel__dropdown li [data-control-name="custom-row"]');

      assert.true(this.customAction.calledOnceWithExactly(undefined));
      assert.true(this.onCloseStub.calledOnceWithExactly());
    });

    module('if an item has a tooltip', () => {
      test('it renders the tooltip on the disabled option', async function (this: TestContext, assert) {
        this.items = [
          { title: 'Item 1', action: sinon.stub() },
          { title: 'Item 2', disabled: true, tooltip: { title: 'Not available' }, action: sinon.stub() }
        ];
        await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

        await assert
          .tooltip('.context-menu-panel__dropdown li:nth-of-type(2) .oss-infinite-select-option')
          .hasTitle('Not available');
      });
    });

    module('if an item has the danger skin', () => {
      test('it renders the option with the danger variant', async function (this: TestContext, assert) {
        this.items = [
          { title: 'Item 1', action: sinon.stub() },
          { title: 'Delete', skin: 'danger', action: sinon.stub() }
        ];
        await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

        assert
          .dom('.context-menu-panel__dropdown li:nth-of-type(1) .oss-infinite-select-option')
          .doesNotHaveClass('oss-infinite-select-option--danger');
        assert
          .dom('.context-menu-panel__dropdown li:nth-of-type(2) .oss-infinite-select-option')
          .hasClass('oss-infinite-select-option--danger');
      });
    });
  });

  module('When using the keyboard', (hooks) => {
    hooks.beforeEach(function (this: TestContext) {
      this.items = [
        { title: 'Item 1', action: sinon.stub(), items: this.subItems },
        { title: 'Item 2', action: sinon.stub() },
        { title: 'Item 3', disabled: true, action: sinon.stub() }
      ];
    });

    test('On Enter, it triggers the action of the focused item and closes the menu', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

      assert.true(this.items[1].action.calledOnceWithExactly(sinon.match.instanceOf(MouseEvent)));
      assert.true(this.onCloseStub.calledOnceWithExactly());
    });

    test('On Enter on a disabled item, it does not trigger its action', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

      assert.true(this.items[2].action.notCalled);
      assert.true(this.onCloseStub.notCalled);
    });

    test('On Enter on an item with sub items, it opens its sub menu', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

      assert.dom('div.context-menu-panel__dropdown').exists({ count: 2 });
    });

    test('On Enter on an item with sub items, it does not close the menu', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

      assert.true(this.onCloseStub.notCalled);
    });

    test('On Escape, it closes the menu', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Escape');

      assert.true(this.onCloseStub.calledOnceWithExactly({ restoreFocus: true }));
    });

    test('On Tab, it closes the menu', async function (this: TestContext, assert) {
      await renderPanel();

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Tab');

      assert.true(this.onCloseStub.calledOnceWithExactly({ restoreFocus: true }));
    });

    test('On Enter after the focused item was removed, it does nothing', async function (this: TestContext, assert) {
      this.menu = new MenuItemsState(this.items);
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.menu.items}} @onClose={{this.onCloseStub}} />`);

      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
      this.menu.items = this.items.slice(0, 2);
      await settled();
      await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

      assert.true(this.onCloseStub.notCalled);
    });
  });

  test('When no items are passed, it displays the empty state', async function (assert) {
    await render(hbs`<OSS::ContextMenu::Panel  />`);

    assert.dom('.upf-infinite-select__items-container--empty').exists();
  });

  test('When mouse leave the panel, it triggers onMouseLeave action', async function (assert) {
    this.onMouseLeaveStub = sinon.stub();
    await render(hbs`<OSS::ContextMenu::Panel  @onMouseLeave={{this.onMouseLeaveStub}} />`);
    assert.ok(this.onMouseLeaveStub.notCalled);
    await triggerEvent('.context-menu-panel__dropdown', 'mouseleave');
    assert.ok(this.onMouseLeaveStub.calledOnce);
  });

  module('When clicking on an item', function () {
    test('It triggers the item action', async function (assert) {
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} />`);

      assert.ok(this.items[1].action.notCalled);
      await click('div.context-menu-panel__dropdown li:nth-of-type(2) .oss-infinite-select-option');
      assert.ok(this.items[1].action.calledOnce);
    });

    test('When action returns false, the menu should stay open', async function (assert) {
      this.items[1].action.returns(false);
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} @onClose={{this.onCloseStub}} />`);

      assert.ok(this.onCloseStub.notCalled);
      await click('div.context-menu-panel__dropdown li:nth-of-type(2) .oss-infinite-select-option');
      assert.ok(this.onCloseStub.notCalled);
    });

    test('When action returns true or undefined, the menu should close', async function (assert) {
      await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} @onClose={{this.onCloseStub}} />`);

      assert.ok(this.onCloseStub.notCalled);
      await click('div.context-menu-panel__dropdown li:nth-of-type(2) .oss-infinite-select-option');
      assert.ok(this.onCloseStub.calledOnce);
    });
  });

  async function renderPanel(): Promise<void> {
    await render(hbs`<OSS::ContextMenu::Panel @items={{this.items}} @onClose={{this.onCloseStub}} />`);
  }
});
