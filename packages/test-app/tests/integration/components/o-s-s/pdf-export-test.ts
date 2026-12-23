import { clearRender, render, settled, waitUntil, type TestContext } from '@ember/test-helpers';

import { hbs } from 'ember-cli-htmlbars';
import { setupRenderingTest } from 'ember-qunit';
import { module, test } from 'qunit';
import sinon from 'sinon';

import type PdfExportService from '@upfluence/oss-components/services/pdf-export';

module('Integration | Component | o-s-s/pdf-export', (hooks) => {
  setupRenderingTest(hooks);

  hooks.beforeEach(function (this: TestContext) {
    const pdfExport = this.owner.lookup('service:pdf-export') as PdfExportService;
    this.exportStub = sinon.stub(pdfExport, 'export').resolves();
    this.onSuccess = sinon.stub();
    this.onError = sinon.stub();
  });

  test('it renders the content and the footer off-screen, at the given width', async function (this: TestContext, assert) {
    await renderComponent();

    assert.dom(document.querySelector('body > .oss-pdf-export')).exists();
    assert.dom(document.querySelector('.oss-pdf-export__page')).hasAttribute('style', 'width: 400px;');
    assert.dom(document.querySelector('.oss-pdf-export__page .report-content')).hasText('Report');
    assert.dom(document.querySelector('.oss-pdf-export__footer')).hasAttribute('style', 'width: 400px;');
    assert.dom(document.querySelector('.oss-pdf-export__footer .report-footer')).hasText('Footer');
  });

  test('it exports the page with its footer once the content is ready', async function (this: TestContext, assert) {
    await renderComponent();
    await waitUntil(() => this.exportStub.called);

    assert.true(
      this.exportStub.calledOnceWithExactly(document.querySelector('.oss-pdf-export__page'), {
        fileName: 'report.pdf',
        footer: document.querySelector('.oss-pdf-export__footer'),
        signal: sinon.match.instanceOf(AbortSignal)
      })
    );
  });

  test('it calls @onSuccess when the export succeeds', async function (this: TestContext, assert) {
    await renderComponent();
    await waitUntil(() => this.onSuccess.called);

    assert.true(this.onSuccess.calledOnceWithExactly());
    assert.false(this.onError.called);
  });

  test('it calls @onError with the error when the export fails', async function (this: TestContext, assert) {
    const error = new Error('capture failed');
    this.exportStub.rejects(error);

    await renderComponent();
    await waitUntil(() => this.onError.called);

    assert.true(this.onError.calledOnceWithExactly(error));
    assert.false(this.onSuccess.called);
  });

  test('it calls @onError without exporting when the content never becomes ready', async function (this: TestContext, assert) {
    await render(hbs`
      <OSS::PdfExport @fileName="report.pdf" @width={{400}} @timeout={{10}}
                      @onSuccess={{this.onSuccess}} @onError={{this.onError}}>
        <:content>
          <div class="report-content">Report</div>
        </:content>
      </OSS::PdfExport>
    `);
    await waitUntil(() => this.onError.called);

    assert.true(this.onError.calledOnceWithExactly(sinon.match.instanceOf(Error)));
    assert.false(this.exportStub.called);
  });

  test('it calls @onError without exporting when the content reports a failure, even if it is ready afterwards', async function (this: TestContext, assert) {
    const error = new Error('posts not loaded');
    this.load = (_element: HTMLElement, [pdf]: [{ ready(): void; failed(error: unknown): void }]) => {
      pdf.failed(error);
      pdf.ready();
    };

    await render(hbs`
      <OSS::PdfExport @fileName="report.pdf" @width={{400}} @onSuccess={{this.onSuccess}} @onError={{this.onError}}>
        <:content as |pdf|>
          <div class="report-content" {{did-insert this.load pdf}}>Report</div>
        </:content>
      </OSS::PdfExport>
    `);

    assert.true(this.onError.calledOnceWithExactly(error));
    assert.false(this.exportStub.called);
  });

  test('it does not export when the content is ready after the component is destroyed', async function (this: TestContext, assert) {
    this.storeReady = (_element: HTMLElement, [ready]: [() => void]) => (this.ready = ready);

    await render(hbs`
      <OSS::PdfExport @fileName="report.pdf" @width={{400}} @onSuccess={{this.onSuccess}} @onError={{this.onError}}>
        <:content as |pdf|>
          <div class="report-content" {{did-insert this.storeReady pdf.ready}}>Report</div>
        </:content>
      </OSS::PdfExport>
    `);
    await clearRender();
    this.ready();
    await settled();

    assert.false(this.exportStub.called);
    assert.false(this.onError.called);
  });

  test('it calls @onError and aborts the export when it times out', async function (this: TestContext, assert) {
    this.exportStub.returns(new Promise(() => {}));
    this.timeout = 10;

    await renderComponent();
    await waitUntil(() => this.onError.called);

    assert.true(this.onError.calledOnceWithExactly(sinon.match.instanceOf(Error)));
    assert.true(this.exportStub.firstCall.args[1].signal.aborted);
  });

  test('it aborts the export without callback when it is destroyed', async function (this: TestContext, assert) {
    this.exportStub.returns(new Promise(() => {}));

    await renderComponent();
    await waitUntil(() => this.exportStub.called);
    await clearRender();

    assert.true(this.exportStub.firstCall.args[1].signal.aborted);
    assert.false(this.onSuccess.called);
    assert.false(this.onError.called);
  });

  async function renderComponent(): Promise<void> {
    await render(hbs`
      <OSS::PdfExport @fileName="report.pdf" @width={{400}} @timeout={{this.timeout}}
                      @onSuccess={{this.onSuccess}} @onError={{this.onError}}>
        <:content as |pdf|>
          <div class="report-content" {{did-insert pdf.ready}}>Report</div>
        </:content>
        <:footer>
          <div class="report-footer">Footer</div>
        </:footer>
      </OSS::PdfExport>
    `);
  }
});
