import { click, find, render, scrollTo } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

module('Integration | Modifiers | modifiers/scroll-up-handler', function (hooks) {
  setupRenderingTest(hooks);

  async function renderScrollableContainer(): Promise<void> {
    await render(hbs`
      <div class="scrollable-container" style="height: 100px; overflow: auto;">
        <div style="height: 500px;"></div>
      </div>
      <button type="button" {{scroll-up-handler container=".scrollable-container"}}>Back to top</button>
    `);
  }

  test('the element is visible only while the container is scrolled', async function (assert) {
    await renderScrollableContainer();

    assert.dom('button').hasNoClass('visible');

    await scrollTo('.scrollable-container', 0, 50);
    assert.dom('button').hasClass('visible');

    await scrollTo('.scrollable-container', 0, 0);
    assert.dom('button').hasNoClass('visible');
  });

  test('clicking on the element smoothly scrolls the container to the top', async function (assert) {
    await renderScrollableContainer();
    const scrollToStub = sinon.stub(find('.scrollable-container') as HTMLElement, 'scrollTo');

    await click('button');

    assert.true(scrollToStub.calledOnceWithExactly({ top: 0, behavior: 'smooth' } as unknown as number));
  });
});
