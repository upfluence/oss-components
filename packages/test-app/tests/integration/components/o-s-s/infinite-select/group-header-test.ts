import { click, render, setupOnerror } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/infinite-select/group-header', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders the title only by default', async function (assert) {
    await render(hbs`<OSS::InfiniteSelect::GroupHeader @title="Fruits" />`);

    assert.dom('.oss-infinite-select-group-header').hasText('Fruits');
    assert.dom('.oss-infinite-select-group-header i').doesNotExist();
    assert.dom('.oss-infinite-select-group-header .upf-link').doesNotExist();
  });

  module('for @icon argument', () => {
    test('it renders the icon with the regular style by default', async function (assert) {
      await render(hbs`<OSS::InfiniteSelect::GroupHeader @title="Fruits" @icon="fa-bolt" />`);

      assert.dom('.oss-infinite-select-group-header i').hasClass('far').hasClass('fa-bolt');
    });

    test('it renders the icon with the given style', async function (assert) {
      await render(hbs`<OSS::InfiniteSelect::GroupHeader @title="Fruits" @icon="fas fa-bolt" />`);

      assert.dom('.oss-infinite-select-group-header i').hasClass('fas').hasClass('fa-bolt');
    });
  });

  test('it renders the link and calls its onClick function when clicked', async function (assert) {
    this.link = { label: 'Learn', icon: 'far fa-book-open', onClick: sinon.stub() };
    await render(hbs`<OSS::InfiniteSelect::GroupHeader @title="Fruits" @link={{this.link}} />`);

    assert.dom('.oss-infinite-select-group-header .upf-link').hasText('Learn');
    assert.dom('.oss-infinite-select-group-header .upf-link i').hasClass('fa-book-open');

    await click('.oss-infinite-select-group-header .upf-link');
    assert.true(this.link.onClick.calledOnce);
  });

  test('it throws an error when @title is missing', async function (assert) {
    assert.expect(1);
    setupOnerror((error: Error) => {
      assert.strictEqual(
        error.message,
        'Assertion Failed: [component][OSS::InfiniteSelect::GroupHeader] @title is required'
      );
    });
    await renderExpectingError(this, hbs`{{#if this.show}}<OSS::InfiniteSelect::GroupHeader />{{/if}}`);
  });
});
