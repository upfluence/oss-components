import Service, { service } from '@ember/service';

import type { IntlService } from 'ember-intl';

import type { FontFaceCache } from '../utils/pdf-export/cross-origin-font-faces';
import measureBoxes from '../utils/pdf-export/measure-boxes';
import planPages from '../utils/pdf-export/plan-pages';
import type ToastService from './toast';

export type PdfExportOptions = {
  fileName: string;
  footer?: HTMLElement;
  signal?: AbortSignal;
};

const A4_HEIGHT_TO_WIDTH = 297 / 210;
const RENDER_SCALE = 2;
const JPEG_QUALITY = 0.92;
const IMAGE_DECODE_TIMEOUT = 5000;
const OBJECT_URL_LIFETIME = 60_000;
const HIDDEN_PAGE_FRAME_DELAY = 100;

function nextFrame(): Promise<void> {
  return Promise.race([
    new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
    new Promise<void>((resolve) => setTimeout(resolve, HIDDEN_PAGE_FRAME_DELAY))
  ]);
}

function decodeImage(image: HTMLImageElement): Promise<void> {
  return Promise.race([
    image.decode().catch(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, IMAGE_DECODE_TIMEOUT))
  ]);
}

export default class PdfExportService extends Service {
  @service declare intl: IntlService;
  @service declare toast: ToastService;

  private fontFaces: FontFaceCache = new Map();

  async export(element: HTMLElement, { fileName, footer, signal }: PdfExportOptions): Promise<void> {
    await this.waitForAssets(footer ? [element, footer] : [element]);
    signal?.throwIfAborted();

    const visibleFooter = footer && footer.offsetWidth > 0 && footer.offsetHeight > 0 ? footer : undefined;
    const footerHeight = visibleFooter
      ? visibleFooter.offsetHeight * (element.offsetWidth / visibleFooter.offsetWidth)
      : 0;
    const pages = planPages(measureBoxes(element), element.offsetWidth * A4_HEIGHT_TO_WIDTH - footerHeight);
    const { default: renderPdf } = await import('../utils/pdf-export/render');
    const blob = await renderPdf(element, {
      pages,
      footer: visibleFooter,
      signal,
      scale: RENDER_SCALE,
      quality: JPEG_QUALITY,
      fontFaces: this.fontFaces
    });
    signal?.throwIfAborted();

    if (this.canDownloadDirectly()) this.save(blob, fileName);
    else this.offerDownload(blob, fileName);
  }

  save(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), OBJECT_URL_LIFETIME);
  }

  canDownloadDirectly(): boolean {
    return window.self === window.top || (navigator.userActivation?.isActive ?? true);
  }

  private offerDownload(blob: Blob, fileName: string): void {
    const download = (): void => {
      this.save(blob, fileName);
      this.toast.toasts.filter(({ onclick }) => onclick === download).forEach(({ id }) => this.toast.dismiss(id));
    };

    this.toast.info(
      this.intl.t('oss-components.pdf-export.download.message'),
      this.intl.t('oss-components.pdf-export.download.title'),
      { timeout: 'none', onclick: download }
    );
  }

  private async waitForAssets(elements: HTMLElement[]): Promise<void> {
    const images = elements.flatMap((element) => Array.from(element.querySelectorAll('img')));
    images.forEach((image) => (image.loading = 'eager'));
    elements.forEach((element) => element.getBoundingClientRect());

    await document.fonts.ready;
    await Promise.all(images.map(decodeImage));
    await nextFrame();
    await nextFrame();
  }
}

declare module '@ember/service' {
  interface Registry {
    'pdf-export': PdfExportService;
  }
}
