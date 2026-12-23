import { type TestContext } from '@ember/test-helpers';

import { module, test } from 'qunit';

import type { PdfBox } from '@upfluence/oss-components/utils/pdf-export/measure-boxes';
import planPages from '@upfluence/oss-components/utils/pdf-export/plan-pages';

const PAGE_HEIGHT = 100;

function box(top: number, bottom: number, children: PdfBox[] = [], breaks: Partial<PdfBox> = {}): PdfBox {
  return {
    top,
    bottom,
    breakBefore: false,
    breakAfter: false,
    containsForcedBreak: children.some((child) => child.breakBefore || child.breakAfter || child.containsForcedBreak),
    children,
    ...breaks
  };
}

module('Unit | Utility | pdf-export/plan-pages', () => {
  test('it keeps content shorter than a page on a single page', function (this: TestContext, assert) {
    const root = box(0, 80, [box(0, 40), box(40, 80)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [{ top: 0, bottom: 80 }]);
  });

  test('it moves a block that does not fit to the next page', function (this: TestContext, assert) {
    const root = box(0, 150, [box(0, 70), box(80, 150)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 80 },
      { top: 80, bottom: 150 }
    ]);
  });

  test('it keeps side by side blocks on the same page', function (this: TestContext, assert) {
    const root = box(0, 160, [box(0, 50), box(60, 130), box(70, 120), box(130, 160)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 60 },
      { top: 60, bottom: 160 }
    ]);
  });

  test('it splits a block taller than a page between its children', function (this: TestContext, assert) {
    const root = box(0, 190, [box(0, 190, [box(0, 60), box(60, 120), box(120, 190)])]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 60 },
      { top: 60, bottom: 120 },
      { top: 120, bottom: 190 }
    ]);
  });

  test('it slices a block taller than a page that has no children', function (this: TestContext, assert) {
    const root = box(0, 250, [box(0, 250)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 100 },
      { top: 100, bottom: 200 },
      { top: 200, bottom: 250 }
    ]);
  });

  test('it starts a new page before a block with a forced break before', function (this: TestContext, assert) {
    const root = box(0, 60, [box(0, 20), box(20, 60, [], { breakBefore: true })]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 20 },
      { top: 20, bottom: 60 }
    ]);
  });

  test('it starts a new page after a block with a forced break after', function (this: TestContext, assert) {
    const root = box(0, 60, [box(0, 20, [], { breakAfter: true }), box(30, 60)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 20 },
      { top: 20, bottom: 60 }
    ]);
  });

  test('it honours a forced break nested in a block that fits on the page', function (this: TestContext, assert) {
    const root = box(0, 80, [box(0, 80, [box(0, 30, [], { breakAfter: true }), box(40, 80)])]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 30 },
      { top: 30, bottom: 80 }
    ]);
  });

  test('it slices a root taller than a page that has no children', function (this: TestContext, assert) {
    const root = box(0, 250);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 100 },
      { top: 100, bottom: 200 },
      { top: 200, bottom: 250 }
    ]);
  });

  test('it moves the page start instead of leaving a page without content', function (this: TestContext, assert) {
    const root = box(0, 155, [box(0, 50, [], { breakAfter: true }), box(60, 155)]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 60 },
      { top: 60, bottom: 155 }
    ]);
  });

  test('it clips the bottom padding of a split block instead of starting a page for it', function (this: TestContext, assert) {
    const root = box(0, 225, [box(0, 225, [box(0, 60), box(60, 120), box(120, 215)])]);

    assert.deepEqual(planPages(root, PAGE_HEIGHT), [
      { top: 0, bottom: 60 },
      { top: 60, bottom: 120 },
      { top: 120, bottom: 220 }
    ]);
  });

  test('it throws when the page height is not a positive number', function (this: TestContext, assert) {
    const root = box(0, 80, [box(0, 80)]);

    assert.throws(
      () => planPages(root, 0),
      (error: Error) => error.message === '[utils][pdf-export] The page height must be a positive number, got 0.'
    );
    assert.throws(
      () => planPages(root, Number.NaN),
      (error: Error) => error.message === '[utils][pdf-export] The page height must be a positive number, got NaN.'
    );
  });
});
