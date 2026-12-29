import {
  click,
  focus,
  typeIn,
  render,
  scrollTo,
  settled,
  setupOnerror,
  triggerEvent,
  triggerKeyEvent,
  waitFor
} from '@ember/test-helpers';
import { tracked } from '@glimmer/tracking';

import { hbs } from 'ember-cli-htmlbars';
import { setupIntl } from 'ember-intl/test-support';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

function _isFocused(element) {
  return element === document.activeElement;
}

const FAKE_DATA = [
  { name: 'Batman', characters: 'Bruce Wayne' },
  { name: 'Superman', characters: 'Kal-El' },
  { name: 'Green Arrow', characters: 'Oliver Queen' },
  { name: 'Wonder Woman', characters: 'Princess Diana' },
  { name: 'Martian Manhunter', characters: 'Martian Manhunter' },
  { name: 'Robin/Nightwing', characters: 'Dick Grayson' },
  { name: 'Spider Man', characters: 'Peter Parker' },
  { name: 'Iron Man', characters: 'Tony Stark' },
  { name: 'Thor', characters: 'Thor Odinson' },
  { name: 'Hulk', characters: 'Bruce Banner' },
  { name: 'Wolverine', characters: 'James Howlett' }
];

const FAKE_DATA_GROUPED = [
  { name: 'banana', label: 'banana', groupKey: 'fruit' },
  { name: 'lettuce', label: 'lettuce', groupKey: 'vegetable' },
  { name: 'orange', label: 'orange', groupKey: 'fruit' },
  { name: 'carrot', label: 'carrot', groupKey: 'vegetable' },
  { name: 'apple', label: 'apple', groupKey: 'fruit' },
  { name: 'spinach', label: 'spinach', groupKey: 'vegetable' },
  { name: 'other', label: 'other' }
];

class TriggerState {
  @tracked element = null;
  @tracked opened = false;

  register = (element) => {
    this.element = element;
  };
}

class ItemsState {
  @tracked items;

  constructor(items) {
    this.items = items;
  }
}

module('Integration | Component | o-s-s/infinite-select', function (hooks) {
  setupRenderingTest(hooks);
  setupIntl(hooks, 'en-us');

  test('the index values from the @items array are available in the option named block', async function (assert) {
    this.items = FAKE_DATA;
    this.checkedIndex = 0;
    this.onSelect = () => {};

    await render(
      hbs`<OSS::InfiniteSelect
            @items={{this.items}}
            @searchEnabled={{false}}
            @onSelect={{this.onSelect}}
          >
            <:option as |item index|>
              <div class="index">{{index}}</div>
            </:option>
          </OSS::InfiniteSelect>
        `
    );

    assert.dom('.index:nth-of-type(1)').hasText(this.checkedIndex.toString());
  });

  module('search is enabled', function () {
    module('with onSearch hook', function () {
      test('it calls the onSearch hook with the typed keyword', async function (assert) {
        assert.expect(2);
        this.onSearch = (keyword) => {
          assert.strictEqual(keyword, 'b', 'Enters the onSearch hook');
        };

        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect
                @items={{this.items}} @searchEnabled={{true}} @onSearch={{this.onSearch}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select input.upf-input').exists();
        await typeIn('.upf-infinite-select input.upf-input', 'b');
      });

      test('it uses the passed placeholder when present', async function (assert) {
        this.onSearch = () => {};
        this.onSelect = () => {};

        await render(
          hbs`
            <OSS::InfiniteSelect
              @items={{this.items}} @searchEnabled={{true}} @onSearch={{this.onSearch}} @searchPlaceholder="Foobar"
              @onSelect={{this.onSelect}}/>
          `
        );

        assert.dom('.upf-infinite-select input.upf-input').exists();
        assert.dom('.upf-infinite-select input.upf-input').hasAttribute('placeholder', 'Foobar');
      });
    });
  });

  module('item selection', function () {
    module('onSelect is passed', function () {
      test('it calls the onSelect hook with the clicked item', async function (assert) {
        assert.expect(1);
        this.items = FAKE_DATA;
        this.onSelect = (item) => {
          assert.strictEqual(item.name, 'Batman');
        };

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        await click('.upf-infinite-select__items-container .upf-infinite-select__item:first-child');
      });
    });
  });

  module('loading states', function () {
    module('full content loading', function () {
      test('should display rows of skeleton loading in place of the content', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @loading={{true}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select__items-container .upf-infinite-select__item').doesNotExist();
        assert.dom('.upf-infinite-select__items-container .upf-skeleton-effect').exists({ count: 5 });
      });
    });

    module('additional content loading', function () {
      test('should display rows of skeleton loading after the existing content', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @loadingMore={{true}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert
          .dom('.upf-infinite-select__items-container .upf-infinite-select__item')
          .exists({ count: FAKE_DATA.length });
        assert.dom('.upf-infinite-select__items-container .upf-skeleton-effect').exists({ count: 3 });
      });
    });
  });

  module('it renders', function () {
    module('with itemLabel', function () {
      test('it uses the passed itemLabel argument as display key', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @itemLabel="characters" @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert
          .dom('.upf-infinite-select__items-container .upf-infinite-select__item')
          .exists({ count: FAKE_DATA.length });

        const displayedNames = [];
        document.querySelectorAll('.upf-infinite-select__items-container .upf-infinite-select__item').forEach((x) => {
          displayedNames.push(x.textContent.trim());
        });

        assert.deepEqual(
          displayedNames,
          FAKE_DATA.map((x) => x.characters)
        );
      });
    });

    module('with option block', function () {
      test('it uses the passed block to display options', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`
            <OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}>
              <:option as |opt|>
                Comics - {{opt.name}}
              </:option>
            </OSS::InfiniteSelect>
          `
        );

        assert
          .dom('.upf-infinite-select__items-container .upf-infinite-select__item')
          .exists({ count: FAKE_DATA.length });

        const displayedNames = [];
        document.querySelectorAll('.upf-infinite-select__items-container .upf-infinite-select__item').forEach((x) => {
          displayedNames.push(x.textContent.trim());
        });

        assert.deepEqual(
          displayedNames,
          FAKE_DATA.map((x) => `Comics - ${x.name}`)
        );
      });
    });

    module('with empty items', function () {
      test('it should render the empty state', async function (assert) {
        this.items = [];
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select__items-container').hasClass('upf-infinite-select__items-container--empty');
        assert.dom(
          '.upf-infinite-select__items-container [data-control-name="infinite-select-empty-state-illustration"]'
        );
      });
    });

    module('with inline', function () {
      test('it should render with undefined arg', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select.upf-infinite-select--absolute').exists({ count: 1 });
      });
      test('it should render with falsy arg', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select.upf-infinite-select--absolute').exists({ count: 1 });
      });
      test('it should render with truthy arg', async function (assert) {
        this.items = FAKE_DATA;
        this.onSelect = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{true}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
        );

        assert.dom('.upf-infinite-select').exists({ count: 1 });
        assert.dom('.upf-infinite-select--absolute').doesNotExist();
      });
    });
  });

  module('with onBottomReached', function () {
    test('it should trigger onBottomReach function', async function (assert) {
      this.items = FAKE_DATA;
      this.onSelect = () => {};
      this.loadingMore = false;
      this.onBottomReached = sinon.stub().callsFake(() => {
        this.set('loadingMore', true);
      });

      await render(
        hbs`
          <OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                               @loadingMore={{this.loadingMore}} @onBottomReached={{this.onBottomReached}} />
        `
      );

      await scrollTo('.upf-infinite-select__items-container', 0, 1500);
      this.set('loadingMore', false);
      await scrollTo('.upf-infinite-select__items-container', 0, 1500);

      assert.ok(this.onBottomReached.calledTwice);
    });
  });

  module('Keyboard control management', function (hooks) {
    hooks.beforeEach(function () {
      this.items = FAKE_DATA;
      this.onSelect = () => {};
      this.onSearch = () => {};
    });

    module('If keyboard is disabled', function (hooks) {
      hooks.beforeEach(function () {
        this.enableKeyboard = false;
      });

      test('The first element should not be focused on load', async function (assert) {
        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}} />`
        );

        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
      });

      test('The keyboard controls are disabled', async function (assert) {
        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}} />`
        );

        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[1]));
      });
    });

    module('If keyboard is enabled', function (hooks) {
      hooks.beforeEach(function () {
        this.enableKeyboard = true;
      });

      module('If Search is enabled', function () {
        test('Search input should be focused', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @onSearch={{this.onSearch}}/>`
          );

          assert.ok(_isFocused(document.querySelector('.upf-input')));
          assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
        });

        test('On keydown Enter it should focus the first element', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @onSearch={{this.onSearch}}/>`
          );

          assert.ok(_isFocused(document.querySelector('.upf-input')));

          await triggerKeyEvent('.upf-input', 'keydown', 'Enter');

          assert.notOk(_isFocused(document.querySelector('.upf-input')));
          assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
        });

        test('On keydown ArrowDown it should focus the first element', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @onSearch={{this.onSearch}}/>`
          );

          assert.ok(_isFocused(document.querySelector('.upf-input')));

          await triggerKeyEvent('.upf-input', 'keydown', 'ArrowDown');

          assert.notOk(_isFocused(document.querySelector('.upf-input')));
          assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
        });

        test('On keydown Enter after a search it should focus the first result', async function (assert) {
          this.items = FAKE_DATA;
          this.onSearch = (keyword) => {
            this.set(
              'items',
              FAKE_DATA.filter((item) => item.name.includes(keyword))
            );
          };
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSearch={{this.onSearch}}
                                     @onSelect={{this.onSelect}} @enableKeyboard={{this.enableKeyboard}} />`
          );

          await triggerEvent('.upf-infinite-select__item:last-of-type', 'mouseenter');
          await typeIn('.upf-infinite-select--search input', FAKE_DATA[0].name, { delay: 0 });
          await triggerKeyEvent('.upf-infinite-select--search input', 'keydown', 'Enter');

          assert.dom('.upf-infinite-select__item').exists({ count: 1 });
          assert.dom('.upf-infinite-select__item').isFocused();
        });

        test('On keydown ArrowDown the focused element shows its focus state', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @onSearch={{this.onSearch}}/>`
          );

          await triggerKeyEvent('.upf-input', 'keydown', 'ArrowDown');

          assert
            .dom(document.querySelectorAll('.upf-infinite-select__item')[0])
            .doesNotHaveClass('upf-infinite-select__item--disabled-focus');
        });

        test('On keydown Enter it should call the onClose action', async function (assert) {
          this.onClose = sinon.stub();

          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @onSearch={{this.onSearch}} @onClose={{this.onClose}}/>`
          );

          assert.ok(_isFocused(document.querySelector('.upf-input')));
          assert.ok(this.onClose.notCalled);

          await triggerKeyEvent('.upf-input', 'keydown', 'Escape');

          assert.ok(this.onClose.calledOnce);
        });
      });

      test('The first element should be focuses on load', async function (assert) {
        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}/>`
        );

        assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
      });

      test('On keydown ArrowUp & ArrowDown it should control the focused element', async function (assert) {
        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}/>`
        );

        assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
        assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[1]));

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowUp');

        assert.notOk(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[1]));
        assert.ok(_isFocused(document.querySelectorAll('.upf-infinite-select__item')[0]));
      });

      test('On keydown Enter it should select the focused element', async function (assert) {
        this.onSelect = sinon.stub();

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}/>`
        );

        const element = document.querySelectorAll('.upf-infinite-select__item')[0];
        assert.ok(_isFocused(element));
        assert.ok(this.onSelect.notCalled);

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

        assert.ok(this.onSelect.calledOnceWith(FAKE_DATA[0]));
      });

      test('On keydown Enter it should not select a disabled Option row', async function (assert) {
        this.onSelect = sinon.stub();
        this.noop = () => {};

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}>
                <:option as |item index|>
                  <OSS::InfiniteSelect::Option @title={{item.name}} @disabled={{eq index 1}} @onSelect={{this.noop}} />
                </:option>
              </OSS::InfiniteSelect>`
        );

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

        assert.true(this.onSelect.notCalled);
      });

      test('On keydown Enter it should call the onSelect of the focused Option row', async function (assert) {
        this.onSelect = sinon.stub();
        this.onOptionSelect = sinon.stub();

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}>
                <:option as |item|>
                  <OSS::InfiniteSelect::Option @title={{item.name}} @onSelect={{this.onOptionSelect}} />
                </:option>
              </OSS::InfiniteSelect>`
        );

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

        assert.true(this.onOptionSelect.calledOnceWithExactly(true, sinon.match.instanceOf(MouseEvent)));
        assert.true(this.onSelect.notCalled);
      });

      module('with Option rows', function () {
        test('On render it should focus the first row', async function (assert) {
          await renderWithOptionRows();

          assert.dom('.upf-infinite-select__item:nth-of-type(1)').isFocused();
        });

        test('On keydown ArrowDown it should focus the Option of the next row', async function (assert) {
          await renderWithOptionRows();

          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item:nth-of-type(2) > .oss-infinite-select-option').isFocused();
        });

        test('On keydown ArrowUp it should focus the Option of the previous row', async function (assert) {
          await renderWithOptionRows();

          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowUp');

          assert.dom('.upf-infinite-select__item:nth-of-type(2) > .oss-infinite-select-option').isFocused();
        });

        test('On keydown ArrowDown it should show the tooltip of the focused Option', async function (assert) {
          await renderWithOptionRows();

          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
          await waitFor('.upf-tooltip');

          assert.dom('.upf-tooltip .title-container .title').hasText('Superman');
        });

        async function renderWithOptionRows() {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}}>
                  <:option as |item|>
                    <OSS::InfiniteSelect::Option @title={{item.name}} @tooltip={{hash title=item.name}} @onSelect={{this.onSelect}} />
                  </:option>
                </OSS::InfiniteSelect>`
          );
        }
      });

      module('when more items are loaded', function () {
        test('it should keep the focus on the current row', async function (assert) {
          this.state = new ItemsState(FAKE_DATA.slice(0, 3));
          await renderWithItemsState();
          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

          this.state.items = FAKE_DATA;
          await waitFor('.upf-infinite-select__item', { count: 11 });

          assert.dom('.upf-infinite-select__item:nth-of-type(2)').isFocused();
        });

        test('it should keep the focus on the current row when the items are grouped', async function (assert) {
          this.state = new ItemsState(FAKE_DATA_GROUPED.slice(0, 4));
          await renderWithItemsState();
          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

          this.state.items = FAKE_DATA_GROUPED;
          await waitFor('.upf-infinite-select__item', { count: 7 });

          assert
            .dom('[data-control-name="infinite-select-group-fruit"] .upf-infinite-select__item:nth-of-type(2)')
            .isFocused();
        });

        module('when the new items are displayed before the current row', function (hooks) {
          hooks.beforeEach(function () {
            this.onSelect = sinon.stub();
            this.state = new ItemsState(FAKE_DATA_GROUPED.slice(0, 4));
          });

          test('On keydown Enter it should select the current row', async function (assert) {
            await renderWithItemsState();
            await focusLettuceAndLoadMore(this.state);

            await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

            assert.true(this.onSelect.calledOnceWithExactly(FAKE_DATA_GROUPED[1]));
          });

          test('On keydown ArrowDown it should focus the row after the current one', async function (assert) {
            await renderWithItemsState();
            await focusLettuceAndLoadMore(this.state);

            await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

            assert
              .dom('[data-control-name="infinite-select-group-vegetable"] .upf-infinite-select__item:nth-of-type(2)')
              .isFocused();
          });

          async function focusLettuceAndLoadMore(state) {
            await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
            await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

            state.items = FAKE_DATA_GROUPED;
            await waitFor('.upf-infinite-select__item', { count: 7 });
          }
        });

        async function renderWithItemsState() {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.state.items}} @inline={{false}} @searchEnabled={{false}}
                                     @onSelect={{this.onSelect}} @enableKeyboard={{this.enableKeyboard}} />`
          );
        }
      });

      module('with the mouse', function () {
        test('On mouseenter it should not move the focus to the hovered row', async function (assert) {
          await renderList();

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');

          assert.dom('.upf-infinite-select__item:nth-of-type(3)').isNotFocused();
          assert.dom('.upf-infinite-select__item:nth-of-type(1)').isFocused();
        });

        test('On mouseenter it should disable the keyboard focus style on every row', async function (assert) {
          await renderList();

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');

          assert.dom('.upf-infinite-select__item--disabled-focus').exists({ count: FAKE_DATA.length });
        });

        test('On keydown ArrowDown after a mouseenter it should focus the row after the hovered one', async function (assert) {
          await renderList();

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');
          await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item:nth-of-type(4)').isFocused();
          assert.dom('.upf-infinite-select__item--disabled-focus').doesNotExist();
        });

        async function renderList() {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} />`
          );
        }
      });

      module('with @autoFocus set to false', function () {
        test('On render it should not focus any row', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                     @enableKeyboard={{this.enableKeyboard}} @autoFocus={{false}} />`
          );

          assert.dom('.upf-infinite-select__item:focus').doesNotExist();
        });

        test('On render it should not focus the search field', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @onSearch={{this.onSearch}} @enableKeyboard={{this.enableKeyboard}} @autoFocus={{false}} />`
          );

          assert.dom('.upf-infinite-select input').isNotFocused();
        });

        test('On keydown ArrowDown in the search field it should focus the first row', async function (assert) {
          await render(
            hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{true}} @onSelect={{this.onSelect}}
                                     @onSearch={{this.onSearch}} @enableKeyboard={{this.enableKeyboard}} @autoFocus={{false}} />`
          );

          await focus('.upf-infinite-select input');
          await triggerKeyEvent('.upf-input', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item:nth-of-type(1)').isFocused();
        });
      });

      module('with a @triggerElement', function (hooks) {
        hooks.beforeEach(function () {
          this.trigger = new TriggerState();
          this.onSelect = sinon.stub();
          this.onClose = sinon.stub();
          this.onParentKeydown = sinon.stub();
        });

        test('On render it should keep the focus on the trigger without active row', async function (assert) {
          await renderWithTrigger(this.trigger);

          assert.dom('#infinite-select-trigger').isFocused();
          assert.dom('.upf-infinite-select__item--active').doesNotExist();
        });

        test('On keydown ArrowDown it should activate the first row and keep the focus on the trigger', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item:nth-of-type(1)').hasClass('upf-infinite-select__item--active');
          assert.dom('#infinite-select-trigger').isFocused();
        });

        test('On a second keydown ArrowDown it should activate the next row', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item--active').exists({ count: 1 });
          assert.dom('.upf-infinite-select__item:nth-of-type(2)').hasClass('upf-infinite-select__item--active');
        });

        test('On keydown ArrowUp without active row it should activate the last row', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowUp');

          assert.dom('.upf-infinite-select__item--active').exists({ count: 1 });
          assert.dom('.upf-infinite-select__item:last-of-type').hasClass('upf-infinite-select__item--active');
        });

        test('On keydown Enter it should select the active row', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Enter');

          assert.true(this.onSelect.calledOnceWithExactly(FAKE_DATA[0]));
        });

        test('On keydown Enter without active row it should not select anything and let the event through', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Enter');

          assert.true(this.onSelect.notCalled);
          assert.true(this.onParentKeydown.calledOnceWithExactly(sinon.match.instanceOf(KeyboardEvent)));
        });

        test('On keydown Escape it should call onClose', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Escape');

          assert.true(this.onClose.calledOnceWithExactly());
        });

        test('The handled keys should not reach the parent elements', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowUp');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Enter');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Escape');

          assert.true(this.onParentKeydown.notCalled);
        });

        test('On mouseenter it should keep the focus on the trigger without active row style', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');

          assert.dom('#infinite-select-trigger').isFocused();
          assert.dom('.upf-infinite-select__item--active').doesNotExist();
        });

        test('On keydown ArrowDown after a mouseenter it should activate the row after the hovered one', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item--active').exists({ count: 1 });
          assert.dom('.upf-infinite-select__item:nth-of-type(4)').hasClass('upf-infinite-select__item--active');
        });

        test('On keydown Enter after a mouseenter it should select the hovered row', async function (assert) {
          await renderWithTrigger(this.trigger);

          await triggerEvent('.upf-infinite-select__item:nth-of-type(3)', 'mouseenter');
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Enter');

          assert.true(this.onSelect.calledOnceWithExactly(FAKE_DATA[2]));
        });

        test('When the trigger is passed after the render, it should listen to its keys', async function (assert) {
          this.trigger.opened = true;
          await render(
            hbs`<input id="infinite-select-trigger" />
                {{#if this.trigger.opened}}
                  <OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @autoFocus={{false}}
                                       @triggerElement={{this.trigger.element}} @onSelect={{this.onSelect}} />
                {{/if}}`
          );

          this.trigger.element = document.querySelector('#infinite-select-trigger');
          await settled();
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'ArrowDown');

          assert.dom('.upf-infinite-select__item:nth-of-type(1)').hasClass('upf-infinite-select__item--active');
        });

        test('When the list is destroyed, it should stop listening to the trigger keys', async function (assert) {
          await renderWithTrigger(this.trigger);

          this.trigger.opened = false;
          await settled();
          await triggerKeyEvent('#infinite-select-trigger', 'keydown', 'Escape');

          assert.true(this.onClose.notCalled);
        });

        async function renderWithTrigger(trigger) {
          await render(
            hbs`<div {{on "keydown" this.onParentKeydown}}>
                  <input id="infinite-select-trigger" {{did-insert this.trigger.register}} />
                  {{#if this.trigger.opened}}
                    <OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @autoFocus={{false}}
                                         @triggerElement={{this.trigger.element}} @onSelect={{this.onSelect}}
                                         @onClose={{this.onClose}} />
                  {{/if}}
                </div>`
          );

          await focus('#infinite-select-trigger');
          trigger.opened = true;
          await settled();
        }
      });

      test('On keydown Enter it should select the focused element in display order when items are grouped', async function (assert) {
        this.items = FAKE_DATA_GROUPED;
        this.onSelect = sinon.stub();

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}}/>`
        );

        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

        assert.true(this.onSelect.calledOnceWithExactly(FAKE_DATA_GROUPED[2]));
      });

      test('On keydown Tab/Escape it should call the onClose action', async function (assert) {
        this.onClose = sinon.stub();

        await render(
          hbs`<OSS::InfiniteSelect @items={{this.items}} @inline={{false}} @searchEnabled={{false}} @onSelect={{this.onSelect}}
                                   @enableKeyboard={{this.enableKeyboard}} @onClose={{this.onClose}}/>`
        );

        assert.ok(this.onClose.notCalled);
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Tab');
        assert.ok(this.onClose.calledOnce);
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Escape');
        assert.ok(this.onClose.calledTwice);
      });
    });
  });

  module('Skin', function (hooks) {
    hooks.beforeEach(function () {
      this.items = FAKE_DATA;
      this.onSelect = () => {};
    });

    test('When @skin is not specified the "default" skin is applied', async function (assert) {
      await render(
        hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}}/>`
      );

      assert.dom('.upf-infinite-select').hasClass('upf-infinite-select--default');
    });

    test('it should render with the smart skin', async function (assert) {
      await render(
        hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}} @skin="smart"/>`
      );

      assert.dom('.upf-infinite-select').hasClass('upf-infinite-select--smart');
    });
  });

  module('Action', function (hooks) {
    hooks.beforeEach(function () {
      this.items = FAKE_DATA;
      this.onSelect = () => {};
      this.onActionClick = sinon.stub();
      this.action = {
        skin: 'tertiary',
        label: 'Footer action',
        icon: 'fa-plus',
        onClick: this.onActionClick
      };
    });

    test('it should render the action button in the footer', async function (assert) {
      await render(
        hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}} @action={{this.action}} />`
      );

      assert.dom('.upf-infinite-select .upf-btn').exists();
      assert.dom('.upf-infinite-select .upf-btn').hasClass('upf-btn--default');
      assert.dom('.upf-infinite-select .upf-btn .fa-plus').exists();
      assert.dom('.upf-infinite-select .upf-btn').hasText('Footer action');
    });

    test('On action button click it should call the passed onClick action', async function (assert) {
      await render(
        hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}} @action={{this.action}} />`
      );
      await click('.upf-infinite-select .upf-btn');
      assert.ok(this.onActionClick.calledOnce);
    });

    test('When action is not passed it should not render the action button in the footer', async function (assert) {
      await render(
        hbs`<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} @onSelect={{this.onSelect}} />`
      );
      assert.dom('.upf-infinite-select .upf-btn').doesNotExist();
    });
  });

  module('Error management', function () {
    module('On item selection, if onSelect is not passed', function () {
      test('it should throw an error', async function (assert) {
        assert.expect(1);
        setupOnerror((error) => {
          assert.strictEqual(
            error.message,
            'Assertion Failed: [component][OSS::InfiniteSelect] `onSelect` action is mandatory'
          );
        });

        await renderExpectingError(
          this,
          hbs`{{#if this.show}}<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{false}} />{{/if}}`
        );
      });
    });

    module('When the search is enabled, if no onSearch hook has been passed', function () {
      test('should throw an error', async function (assert) {
        assert.expect(1);
        setupOnerror((error) => {
          assert.strictEqual(
            error.message,
            'Assertion Failed: [component][OSS::InfiniteSelect] Search is enabled without an `onSearch` action being passed'
          );
        });

        await renderExpectingError(
          this,
          hbs`{{#if this.show}}<OSS::InfiniteSelect @items={{this.items}} @searchEnabled={{true}} />{{/if}}`
        );
      });
    });
  });

  module('When data has groupKey', function (hooks) {
    hooks.beforeEach(function () {
      this.items = FAKE_DATA_GROUPED;
      this.onSelect = () => {};
    });

    test('For each different groupKey, a group is created', async function (assert) {
      await renderGrouped();

      assert.dom('.upf-infinite-select__items-container ul').exists({ count: 3 });
      assert
        .dom('.upf-infinite-select__items-container ul:nth-of-type(1)')
        .hasAttribute('data-control-name', 'infinite-select-group-fruit');
      assert
        .dom('.upf-infinite-select__items-container ul:nth-of-type(2)')
        .hasAttribute('data-control-name', 'infinite-select-group-vegetable');
      assert
        .dom('.upf-infinite-select__items-container ul:nth-of-type(3)')
        .hasAttribute('data-control-name', 'infinite-select-group-_ungrouped_');
    });

    test('Items are placed in their respective group', async function (assert) {
      await renderGrouped();

      const groupFruitItems = Array.from(
        document.querySelectorAll('.upf-infinite-select__items-container ul:nth-of-type(1) .upf-infinite-select__item')
      ).map((element) => element.textContent.trim());
      const groupVegetableItems = Array.from(
        document.querySelectorAll('.upf-infinite-select__items-container ul:nth-of-type(2) .upf-infinite-select__item')
      ).map((element) => element.textContent.trim());
      const groupUngroupedItems = Array.from(
        document.querySelectorAll('.upf-infinite-select__items-container ul:nth-of-type(3) .upf-infinite-select__item')
      ).map((element) => element.textContent.trim());

      assert.deepEqual(groupFruitItems, ['banana', 'orange', 'apple']);
      assert.deepEqual(groupVegetableItems, ['lettuce', 'carrot', 'spinach']);
      assert.deepEqual(groupUngroupedItems, ['other']);
    });

    module('Separators', function () {
      test('A separator is rendered between each group', async function (assert) {
        await renderGrouped();

        assert.dom('.upf-infinite-select__items-container hr.group-separator').exists({ count: 2 });
      });

      test('There is no separator after the last group', async function (assert) {
        await renderGrouped();

        assert.dom('.upf-infinite-select__items-container ul:last-of-type + hr.group-separator').doesNotExist();
      });
    });

    module('with the @groups argument', function (hooks) {
      hooks.beforeEach(function () {
        this.onSelect = sinon.stub();
        this.onLinkClick = sinon.stub();
        this.groups = {
          fruit: { title: 'Fruits', icon: 'fa-apple-whole', link: { label: 'Learn', onClick: this.onLinkClick } },
          vegetable: { title: 'Vegetables' }
        };
      });

      test('The header is rendered at the top of each group that has an entry', async function (assert) {
        await renderGroupedWithHeaders();

        assert.dom('.oss-infinite-select-group-header').exists({ count: 2 });
        assert
          .dom('[data-control-name="infinite-select-group-fruit"] > :first-child')
          .hasAttribute('data-control-name', 'infinite-select-group-header-fruit')
          .hasText('Fruits Learn');
        assert
          .dom('[data-control-name="infinite-select-group-vegetable"] > :first-child')
          .hasAttribute('data-control-name', 'infinite-select-group-header-vegetable')
          .hasText('Vegetables');
      });

      test('Clicking on a header does not select an item', async function (assert) {
        await renderGroupedWithHeaders();
        await click('[data-control-name="infinite-select-group-header-fruit"]');

        assert.true(this.onSelect.notCalled);
      });

      test('Clicking on the link of a header only calls its onClick function', async function (assert) {
        await renderGroupedWithHeaders();
        await click('[data-control-name="infinite-select-group-header-fruit"] .upf-link');

        assert.true(this.onLinkClick.calledOnce);
        assert.true(this.onSelect.notCalled);
      });

      test('The headers are skipped by the keyboard navigation', async function (assert) {
        await renderGroupedWithHeaders();
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'ArrowDown');
        await triggerKeyEvent('.upf-infinite-select__items-container', 'keydown', 'Enter');

        assert.true(this.onSelect.calledOnceWithExactly(FAKE_DATA_GROUPED[1]));
      });
    });
  });

  async function renderGrouped() {
    await render(
      hbs`<OSS::InfiniteSelect
            @items={{this.items}}
            @searchEnabled={{false}}
            @onSelect={{this.onSelect}}
          >
            <:option as |item index|>
              <div class="index">{{item.label}}</div>
            </:option>
          </OSS::InfiniteSelect>`
    );
  }

  async function renderGroupedWithHeaders() {
    await render(
      hbs`<OSS::InfiniteSelect
            @items={{this.items}}
            @groups={{this.groups}}
            @searchEnabled={{false}}
            @onSelect={{this.onSelect}}
          >
            <:option as |item|>
              {{item.label}}
            </:option>
          </OSS::InfiniteSelect>`
    );
  }
});
