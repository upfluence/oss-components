import { type TestContext } from '@ember/test-helpers';

import { setupIntl } from 'ember-intl/test-support';
import { setupTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import type PdfExportService from '@upfluence/oss-components/services/pdf-export';
import { setupToast } from '@upfluence/oss-components/test-support';

const PAGE_OBJECT = /\/Type \/Page\b(?!s)/g;
const IMAGE_OBJECT = /\/Subtype \/Image\b/g;

function buildReport(): HTMLElement {
  const root = document.createElement('div');
  root.setAttribute('style', 'width: 400px; background: white;');
  ['#5d5fef', '#16b364', '#f79009'].forEach((color, index) => {
    const section = document.createElement('div');
    section.setAttribute('style', `height: 300px; background: ${color};`);
    section.textContent = `Section ${index + 1}`;
    root.append(section);
  });
  return root;
}

async function readText(blob: Blob): Promise<string> {
  return new TextDecoder('latin1').decode(await blob.arrayBuffer());
}

module('Unit | Service | pdf-export', (hooks) => {
  setupTest(hooks);
  setupIntl(hooks, 'en-us');
  setupToast(hooks);

  hooks.beforeEach(function (this: TestContext) {
    this.service = this.owner.lookup('service:pdf-export') as PdfExportService;
    this.saveStub = sinon.stub(this.service, 'save');
    this.report = buildReport();
    document.querySelector('#ember-testing')!.append(this.report);
  });

  hooks.afterEach(function (this: TestContext) {
    this.report.remove();
    sinon.restore();
  });

  module('#export', () => {
    test('it saves the element as an A4 PDF with one page per planned page', async function (this: TestContext, assert) {
      await this.service.export(this.report, { fileName: 'report.pdf' });

      assert.true(this.saveStub.calledOnceWithExactly(sinon.match.instanceOf(Blob), 'report.pdf'));
      const blob: Blob = this.saveStub.firstCall.args[0];
      const text = await readText(blob);
      assert.strictEqual(blob.type, 'application/pdf');
      assert.true(text.startsWith('%PDF-'));
      assert.strictEqual(text.match(PAGE_OBJECT)?.length, 3);
    });

    test('it embeds one image per page, even when the pages look the same', async function (this: TestContext, assert) {
      this.report.querySelectorAll('div').forEach((section: HTMLElement) => {
        section.style.background = '#5d5fef';
        section.textContent = 'Section';
      });

      await this.service.export(this.report, { fileName: 'report.pdf' });

      const text = await readText(this.saveStub.firstCall.args[0]);
      assert.strictEqual(text.match(IMAGE_OBJECT)?.length, 3);
    });

    test('it loads the lazy images of the element before the capture', async function (this: TestContext, assert) {
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
      this.report.append(image);

      await this.service.export(this.report, { fileName: 'report.pdf' });

      assert.strictEqual(image.loading, 'eager');
      assert.true(this.saveStub.calledOnceWithExactly(sinon.match.instanceOf(Blob), 'report.pdf'));
    });

    test('it saves the PDF when the page is hidden and animation frames are paused', async function (this: TestContext, assert) {
      sinon.stub(window, 'requestAnimationFrame').returns(0);

      await this.service.export(this.report, { fileName: 'report.pdf' });

      assert.true(this.saveStub.calledOnceWithExactly(sinon.match.instanceOf(Blob), 'report.pdf'));
    });

    test('it rejects without saving when the footer is taller than a page', async function (this: TestContext, assert) {
      const footer = document.createElement('div');
      footer.setAttribute('style', 'width: 400px; height: 600px;');
      document.querySelector('#ember-testing')!.append(footer);

      await assert.rejects(this.service.export(this.report, { fileName: 'report.pdf', footer }), (error: Error) =>
        error.message.startsWith('[utils][pdf-export] The page height must be a positive number')
      );
      assert.false(this.saveStub.called);

      footer.remove();
    });

    test('it stops without saving when the signal is aborted', async function (this: TestContext, assert) {
      const controller = new AbortController();
      controller.abort();

      await assert.rejects(
        this.service.export(this.report, { fileName: 'report.pdf', signal: controller.signal }),
        (error: Error) => error.name === 'AbortError'
      );
      assert.false(this.saveStub.called);
    });

    test('it offers the download in a toast when the browser cannot download directly', async function (this: TestContext, assert) {
      sinon.stub(this.service, 'canDownloadDirectly').returns(false);

      await this.service.export(this.report, { fileName: 'report.pdf' });

      assert.false(this.saveStub.called);
      assert.true(
        this.toastInfoStub.calledOnceWithExactly(
          this.intl.t('oss-components.pdf-export.download.message'),
          this.intl.t('oss-components.pdf-export.download.title'),
          sinon.match({ timeout: 'none', onclick: sinon.match.func })
        )
      );

      this.toastInfoStub.firstCall.args[2].onclick();

      assert.true(this.saveStub.calledOnceWithExactly(sinon.match.instanceOf(Blob), 'report.pdf'));
    });

    test('it removes only its own toast once the download is clicked', async function (this: TestContext, assert) {
      sinon.stub(this.service, 'canDownloadDirectly').returns(false);
      const otherToast = { id: 1, onclick: (): void => {} };
      this.toastInfoStub.callsFake((_message: string, _title: string, { onclick }: { onclick(): void }) => {
        this.service.toast.toasts = [otherToast, { id: 2, onclick }];
      });

      await this.service.export(this.report, { fileName: 'report.pdf' });
      this.toastInfoStub.firstCall.args[2].onclick();

      assert.deepEqual(this.service.toast.toasts, [otherToast]);
    });
  });

  module('#save', (hooks) => {
    hooks.beforeEach(function (this: TestContext) {
      this.saveStub.restore();
      sinon.stub(URL, 'createObjectURL').returns('blob:pdf-export');
      this.clickStub = sinon.stub(HTMLAnchorElement.prototype, 'click');
    });

    test('it clicks a download link with the file name and removes it', function (this: TestContext, assert) {
      this.service.save(new Blob(['%PDF-'], { type: 'application/pdf' }), 'report.pdf');

      const link: HTMLAnchorElement = this.clickStub.firstCall.thisValue;
      assert.true(this.clickStub.calledOnceWithExactly());
      assert.strictEqual(link.download, 'report.pdf');
      assert.strictEqual(link.getAttribute('href'), 'blob:pdf-export');
      assert.false(link.isConnected);
    });
  });
});
