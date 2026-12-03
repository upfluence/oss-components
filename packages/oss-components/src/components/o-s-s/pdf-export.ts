import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { next } from '@ember/runloop';
import { service } from '@ember/service';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

import type PdfExportService from '../../services/pdf-export';

interface OSSPdfExportArgs {
  fileName: string;
  width: number;
  timeout?: number;
  onSuccess(): void;
  onError(error: unknown): void;
}

const DEFAULT_TIMEOUT = 30_000;

export default class OSSPdfExport extends Component<OSSPdfExportArgs> {
  @service declare pdfExport: PdfExportService;

  portalTarget: HTMLElement = document.body;

  private controller: AbortController = new AbortController();
  private page?: HTMLElement;
  private footer?: HTMLElement;
  private started: boolean = false;
  private timeoutId?: ReturnType<typeof setTimeout>;

  constructor(owner: Owner, args: OSSPdfExportArgs) {
    super(owner, args);

    assert('[component][OSS::PdfExport] The @fileName argument is mandatory.', args.fileName);
    assert('[component][OSS::PdfExport] The @width argument is mandatory.', args.width);

    this.restartTimeout();
  }

  get pageStyle(): ReturnType<typeof htmlSafe> {
    return htmlSafe(`width: ${this.args.width}px;`);
  }

  willDestroy(): void {
    super.willDestroy();
    clearTimeout(this.timeoutId);
    this.controller.abort();
  }

  @action
  registerPage(element: HTMLElement): void {
    this.page = element;
  }

  @action
  registerFooter(element: HTMLElement): void {
    this.footer = element;
  }

  @action
  ready(): void {
    if (this.started) return;

    this.started = true;
    this.restartTimeout();
    next(this, this.capture);
  }

  private restartTimeout(): void {
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(
      () => this.fail(new Error('[component][OSS::PdfExport] The export timed out.')),
      this.args.timeout ?? DEFAULT_TIMEOUT
    );
  }

  private async capture(): Promise<void> {
    try {
      await this.pdfExport.export(this.page!, {
        fileName: this.args.fileName,
        footer: this.footer,
        signal: this.controller.signal
      });
      this.succeed();
    } catch (error) {
      this.fail(error);
    }
  }

  private get isFinished(): boolean {
    return this.isDestroying || this.isDestroyed || this.controller.signal.aborted;
  }

  private succeed(): void {
    if (this.isFinished) return;

    clearTimeout(this.timeoutId);
    this.args.onSuccess();
  }

  private fail(error: unknown): void {
    if (this.isFinished) return;

    clearTimeout(this.timeoutId);
    this.controller.abort();
    this.args.onError(error);
  }
}
