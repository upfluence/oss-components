import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { next } from '@ember/runloop';
import { service } from '@ember/service';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

import type PdfExportService from '../../services/pdf-export';

export interface OSSPdfExportArgs {
  /** The name of the downloaded file */
  fileName: string;
  /** The width, in pixels, at which the content is rendered. The page is scaled to the A4 width. */
  width: number;
  /**
   * The delay, in milliseconds, allowed for the content to call ready, then again for the capture
   * @default 30000
   */
  timeout?: number;
  /** Called once the PDF file is downloaded, or offered for download */
  onSuccess(): void;
  /** Called when the export fails or times out */
  onError(error: unknown): void;
}

export interface OSSPdfExportSignature {
  Args: OSSPdfExportArgs;
  Blocks: {
    /**
     * The content exported to the PDF. It calls the yielded `ready` action once it is fully rendered,
     * or `failed` when it cannot be, so that no incomplete file is downloaded.
     */
    content: [{ ready: () => void; failed: (error: unknown) => void }];
    /** Optional footer repeated at the bottom of every page */
    footer: [];
  };
  Element: HTMLDivElement;
}

const DEFAULT_TIMEOUT = 30_000;

export default class OSSPdfExport extends Component<OSSPdfExportSignature> {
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
    if (this.started || this.isFinished) return;

    this.started = true;
    this.restartTimeout();
    next(this, this.capture);
  }

  @action
  fail(error: unknown): void {
    if (this.isFinished) return;

    clearTimeout(this.timeoutId);
    this.controller.abort();
    this.args.onError(error);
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
}
