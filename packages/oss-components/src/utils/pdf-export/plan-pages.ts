import type { PdfBox } from './measure-boxes';

export type PdfPage = {
  top: number;
  bottom: number;
};

type BoxGroup = {
  top: number;
  bottom: number;
  boxes: PdfBox[];
  breakBefore: boolean;
  breakAfter: boolean;
};

const EPSILON = 0.5;

function groupSideBySideBoxes(boxes: PdfBox[]): BoxGroup[] {
  const sorted = [...boxes].sort((a, b) => a.top - b.top);

  return sorted.reduce<BoxGroup[]>((groups, box) => {
    const current = groups[groups.length - 1];

    if (current && box.top < current.bottom - EPSILON) {
      current.bottom = Math.max(current.bottom, box.bottom);
      current.boxes.push(box);
      current.breakBefore ||= box.breakBefore;
      current.breakAfter ||= box.breakAfter;
      return groups;
    }

    groups.push({
      top: box.top,
      bottom: box.bottom,
      boxes: [box],
      breakBefore: box.breakBefore,
      breakAfter: box.breakAfter
    });
    return groups;
  }, []);
}

export default function planPages(root: PdfBox, pageHeight: number): PdfPage[] {
  if (!Number.isFinite(pageHeight) || pageHeight <= EPSILON) {
    throw new Error(`[utils][pdf-export] The page height must be a positive number, got ${pageHeight}.`);
  }

  const breaks: number[] = [root.top];
  let pageTop = root.top;
  let contentBottom = root.top;

  const addBreak = (position: number): void => {
    breaks.push(position);
    pageTop = position;
  };

  const startPageAt = (position: number): void => {
    if (position <= pageTop + EPSILON || position >= root.bottom - EPSILON) return;

    if (contentBottom <= pageTop + EPSILON) {
      breaks[breaks.length - 1] = position;
      pageTop = position;
      return;
    }

    addBreak(position);
  };

  const sliceUntil = (bottom: number): void => {
    const end = Math.min(bottom, root.bottom);

    while (end - pageTop > pageHeight + EPSILON) {
      addBreak(pageTop + pageHeight);
    }
  };

  const place = (boxes: PdfBox[]): void => {
    groupSideBySideBoxes(boxes).forEach((group) => {
      if (group.breakBefore) startPageAt(group.top);

      const fitsOnPage = group.bottom - pageTop <= pageHeight + EPSILON;
      const fitsOnEmptyPage = group.bottom - group.top <= pageHeight + EPSILON;
      const singleBox = group.boxes.length === 1 ? group.boxes[0] : undefined;

      if (!fitsOnPage && fitsOnEmptyPage) {
        startPageAt(group.top);
      }

      if (singleBox && singleBox.children.length > 0 && (singleBox.containsForcedBreak || !fitsOnEmptyPage)) {
        place(singleBox.children);
      } else {
        sliceUntil(group.bottom);
        contentBottom = Math.max(contentBottom, group.bottom);
      }

      if (group.breakAfter) startPageAt(group.bottom);
    });
  };

  place([root]);

  return breaks.map((top, index) => ({
    top,
    bottom: Math.min(breaks[index + 1] ?? root.bottom, top + pageHeight)
  }));
}
