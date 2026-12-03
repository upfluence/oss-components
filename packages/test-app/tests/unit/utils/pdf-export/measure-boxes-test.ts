import { type TestContext } from '@ember/test-helpers';

import { module, test } from 'qunit';

import measureBoxes from '@upfluence/oss-components/utils/pdf-export/measure-boxes';

function block(style: string, children: Node[] = []): HTMLElement {
  const element = document.createElement('div');
  element.setAttribute('style', style);
  element.append(...children);
  return element;
}

function chart(): SVGSVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '200');
  svg.setAttribute('height', '20');
  svg.style.display = 'block';
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('width', '10');
  rect.setAttribute('height', '10');
  svg.append(rect);
  return svg;
}

module('Unit | Utility | pdf-export/measure-boxes', (hooks) => {
  hooks.beforeEach(function (this: TestContext) {
    this.root = block('width: 200px;', [
      block('height: 40px;'),
      block('display: contents;', [block('height: 30px;')]),
      block('height: 50px; margin-top: 10px;', [block('height: 20px; break-after: page;')]),
      block('height: 0;'),
      chart(),
      block('height: 30px;', [document.createTextNode('Caption'), block('height: 10px;')])
    ]);
    document.querySelector('#ember-testing')!.append(this.root);
  });

  hooks.afterEach(function (this: TestContext) {
    this.root.remove();
  });

  test('it measures the element tree relative to the root, in CSS pixels', function (this: TestContext, assert) {
    assert.deepEqual(measureBoxes(this.root), {
      top: 0,
      bottom: 180,
      breakBefore: false,
      breakAfter: false,
      containsForcedBreak: true,
      children: [
        { top: 0, bottom: 40, breakBefore: false, breakAfter: false, containsForcedBreak: false, children: [] },
        { top: 40, bottom: 70, breakBefore: false, breakAfter: false, containsForcedBreak: false, children: [] },
        {
          top: 80,
          bottom: 130,
          breakBefore: false,
          breakAfter: false,
          containsForcedBreak: true,
          children: [
            { top: 80, bottom: 100, breakBefore: false, breakAfter: true, containsForcedBreak: false, children: [] }
          ]
        },
        { top: 130, bottom: 150, breakBefore: false, breakAfter: false, containsForcedBreak: false, children: [] },
        { top: 150, bottom: 180, breakBefore: false, breakAfter: false, containsForcedBreak: false, children: [] }
      ]
    });
  });

  test('it does not descend into an element that holds its own text', function (this: TestContext, assert) {
    assert.deepEqual(measureBoxes(this.root).children[4], {
      top: 150,
      bottom: 180,
      breakBefore: false,
      breakAfter: false,
      containsForcedBreak: false,
      children: []
    });
  });
});
