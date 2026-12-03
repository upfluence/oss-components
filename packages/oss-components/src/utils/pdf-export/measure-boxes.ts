export type PdfBox = {
  top: number;
  bottom: number;
  breakBefore: boolean;
  breakAfter: boolean;
  containsForcedBreak: boolean;
  children: PdfBox[];
};

const FORCED_BREAKS = ['page', 'always', 'left', 'right', 'recto', 'verso'];

function isForcedBreak(value: string): boolean {
  return FORCED_BREAKS.includes(value);
}

function hasOwnText(element: Element): boolean {
  return Array.from(element.childNodes).some(
    (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== ''
  );
}

function measureChildren(element: Element, rootTop: number, scale: number): PdfBox[] {
  return element instanceof SVGElement || hasOwnText(element)
    ? []
    : Array.from(element.children).flatMap((child) =>
        child.getBoundingClientRect().height > 0
          ? [measure(child, rootTop, scale)]
          : measureChildren(child, rootTop, scale)
      );
}

function toCssPixels(position: number, rootTop: number, scale: number): number {
  return Math.round(((position - rootTop) / scale) * 100) / 100;
}

function measure(element: Element, rootTop: number, scale: number): PdfBox {
  const rect = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const children = measureChildren(element, rootTop, scale);

  return {
    top: toCssPixels(rect.top, rootTop, scale),
    bottom: toCssPixels(rect.bottom, rootTop, scale),
    breakBefore: isForcedBreak(style.breakBefore),
    breakAfter: isForcedBreak(style.breakAfter),
    containsForcedBreak: children.some((child) => child.breakBefore || child.breakAfter || child.containsForcedBreak),
    children
  };
}

export default function measureBoxes(root: HTMLElement): PdfBox {
  const rootRect = root.getBoundingClientRect();
  const scale = root.offsetWidth > 0 ? rootRect.width / root.offsetWidth : 1;

  return measure(root, rootRect.top, scale);
}
