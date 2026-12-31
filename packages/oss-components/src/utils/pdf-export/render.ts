import { jsPDF } from 'jspdf';
import { createContext, destroyContext, domToForeignObjectSvg } from 'modern-screenshot';

import corsFetch from './cors-fetch';
import exposeCrossOriginFontFaces, { type FontFaceCache } from './cross-origin-font-faces';
import type { PdfPage } from './plan-pages';

export type RenderOptions = {
  pages: PdfPage[];
  footer?: HTMLElement;
  scale: number;
  quality: number;
  fontFaces: FontFaceCache;
  signal?: AbortSignal;
};

const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const PAGE_IMAGE_ALIAS = 'oss-pdf-export-page';
const FOOTER_IMAGE_ALIAS = 'oss-pdf-export-footer';
const USER_AGENT = navigator.userAgent;
const NEEDS_REDRAW =
  (USER_AGENT.includes('AppleWebKit') && !USER_AGENT.includes('Chrome')) || USER_AGENT.includes('Firefox');
const REDRAW_DELAY = 100;
const MAX_REDRAWS = 3;
const FONT_AWESOME_ALT_TEXT = /content: '(.+?) \/ [^']*';/g;
const INVALID_XML_CHARACTERS = /[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

function wait(delay: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function redrawCount(element: HTMLElement): number {
  return NEEDS_REDRAW ? Math.min(element.querySelectorAll('img').length, MAX_REDRAWS) : 0;
}

function standardStyleProperties(): string[] {
  return Array.from(getComputedStyle(document.documentElement)).filter((property) => !property.startsWith('--'));
}

function stripContentAltText(svg: SVGSVGElement): void {
  svg.querySelectorAll('style').forEach((style) => {
    style.textContent = (style.textContent ?? '').replace(FONT_AWESOME_ALT_TEXT, "content: '$1';");
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function fetchImage(url: string): Promise<string | false> {
  if (url.startsWith('data:')) return false;

  try {
    const response = await corsFetch(url);
    return response.ok ? await blobToDataUrl(await response.blob()) : false;
  } catch {
    return false;
  }
}

async function cloneToSvgImage(element: HTMLElement): Promise<HTMLImageElement> {
  const context = await createContext(element, {
    width: element.offsetWidth,
    height: element.offsetHeight,
    backgroundColor: '#ffffff',
    fetchFn: fetchImage,
    includeStyleProperties: standardStyleProperties(),
    onCreateForeignObjectSvg: stripContentAltText
  });

  try {
    const svg = await domToForeignObjectSvg(context);
    const markup = new XMLSerializer().serializeToString(svg).replace(INVALID_XML_CHARACTERS, '');
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    await image.decode();
    return image;
  } finally {
    destroyContext(context);
  }
}

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('[utils][pdf-export] The page could not be encoded.'));
          return;
        }
        blob.arrayBuffer().then((buffer) => resolve(new Uint8Array(buffer)), reject);
      },
      'image/jpeg',
      quality
    );
  });
}

async function rasterize(
  image: HTMLImageElement,
  area: { top: number; width: number; height: number; redraws: number },
  { scale, quality }: Pick<RenderOptions, 'scale' | 'quality'>
): Promise<Uint8Array> {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(area.width * scale);
  canvas.height = Math.max(1, Math.round(area.height * scale));

  const context = canvas.getContext('2d');
  if (!context) throw new Error('[utils][pdf-export] Canvas 2D context is not available.');

  const draw = (): void => {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, area.top, area.width, area.height, 0, 0, canvas.width, canvas.height);
  };

  draw();
  for (let index = 0; index < area.redraws; index++) {
    await wait(REDRAW_DELAY);
    draw();
  }

  try {
    return await canvasToJpeg(canvas, quality);
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

async function rasterizeFooter(footer: HTMLElement, options: RenderOptions): Promise<Uint8Array> {
  const image = await cloneToSvgImage(footer);

  try {
    return await rasterize(
      image,
      { top: 0, width: footer.offsetWidth, height: footer.offsetHeight, redraws: redrawCount(footer) },
      options
    );
  } finally {
    image.src = '';
  }
}

async function assemblePdf(element: HTMLElement, options: RenderOptions): Promise<Blob> {
  const { pages, footer, signal } = options;
  const width = element.offsetWidth;
  const footerJpeg = footer ? await rasterizeFooter(footer, options) : undefined;
  const footerHeight = footer ? footer.offsetHeight * (A4_WIDTH_PT / footer.offsetWidth) : 0;
  signal?.throwIfAborted();

  const image = await cloneToSvgImage(element);
  const redraws = redrawCount(element);
  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });

  try {
    for (const [index, page] of pages.entries()) {
      signal?.throwIfAborted();
      if (index > 0) pdf.addPage();

      const height = page.bottom - page.top;
      const jpeg = await rasterize(image, { top: page.top, width, height, redraws }, options);
      pdf.addImage(jpeg, 'JPEG', 0, 0, A4_WIDTH_PT, height * (A4_WIDTH_PT / width), `${PAGE_IMAGE_ALIAS}-${index}`);

      if (footerJpeg)
        pdf.addImage(footerJpeg, 'JPEG', 0, A4_HEIGHT_PT - footerHeight, A4_WIDTH_PT, footerHeight, FOOTER_IMAGE_ALIAS);
    }

    return pdf.output('blob');
  } finally {
    image.src = '';
  }
}

export default async function renderPdf(element: HTMLElement, options: RenderOptions): Promise<Blob> {
  const removeFontFaces = await exposeCrossOriginFontFaces(options.fontFaces);

  try {
    return await assemblePdf(element, options);
  } finally {
    removeFontFaces();
  }
}
