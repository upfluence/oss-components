import type RouterService from '@ember/routing/router-service';
import { render, setupOnerror, click } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import { renderExpectingError } from 'test-app/tests/helpers/render-expecting-error';

module('Integration | Component | o-s-s/link', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders with icon only', async function (assert: Assert) {
    await render(hbs`<OSS::Link @icon="fab fa-facebook" />`);

    assert.dom('.upf-link i').hasClass('fa-facebook');
  });

  test('it renders with label only', async function (assert: Assert) {
    await render(hbs`<OSS::Link @label="Super Label" />`);

    assert.dom('.upf-link span').hasText('Super Label');
  });

  test('it renders with both label and icon', async function (assert: Assert) {
    await render(hbs`<OSS::Link @icon="fab fa-facebook" @label="Facebook" />`);

    assert.dom('.upf-link i').hasClass('fa-facebook');
    assert.dom('.upf-link span').hasClass('margin-left-xxx-sm');
    assert.dom('.upf-link span').hasText('Facebook');
  });

  test('it opens link with href and target', async function (assert: Assert) {
    const windowOpenStub = sinon.stub(window, 'open');

    await render(hbs`
      <OSS::Link @icon="fab fa-facebook" @label="Facebook"
                 @link={{hash href="https://www.google.fr" target="_blank"}} />
    `);

    await click('.upf-link');
    assert.true(windowOpenStub.calledOnceWithExactly('https://www.google.fr', '_blank'));
    sinon.restore();
  });

  test('it transits to the route', async function (assert: Assert) {
    const router = this.owner.lookup('service:router') as RouterService;
    const transitionToStub = sinon.stub(router, 'transitionTo' as keyof RouterService);

    await render(hbs`<OSS::Link @icon="fab fa-facebook" @label="Facebook" @transitionTo="workflow.create" />`);

    await click('.upf-link');
    assert.true(transitionToStub.calledOnceWithExactly('workflow.create'));
  });

  test('it fails if no label nor icon argument are present', async function (assert: Assert) {
    assert.expect(1);
    setupOnerror((error: Error) => {
      assert.strictEqual(
        error.message,
        'Assertion Failed: [component][OSS::Link] You must pass either a @label or an @icon argument.'
      );
    });

    await renderExpectingError(this, hbs`{{#if this.show}}<OSS::Link />{{/if}}`);
  });
});
