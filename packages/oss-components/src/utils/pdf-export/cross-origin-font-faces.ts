import corsFetch from './cors-fetch';

export type FontFaceCache = Map<string, Promise<string[]>>;

const FONT_FACE_RULE = /@font-face\s*{[^}]*}/g;
const CSS_URL = /url\(\s*(['"]?)(.*?)\1\s*\)/g;

function isReadable(sheet: CSSStyleSheet): boolean {
  try {
    return sheet.cssRules !== null;
  } catch {
    return false;
  }
}

function toAbsoluteUrl(url: string, baseUrl: string): string {
  try {
    return new URL(url, baseUrl).href;
  } catch {
    return url;
  }
}

async function fetchFontFaces(href: string): Promise<string[]> {
  const response = await corsFetch(href);
  if (!response.ok) throw new Error(`[utils][pdf-export] The style sheet ${href} could not be fetched.`);

  const css = await response.text();
  return (css.match(FONT_FACE_RULE) ?? []).map((rule) =>
    rule.replace(CSS_URL, (_match, quote: string, url: string) => `url(${quote}${toAbsoluteUrl(url, href)}${quote})`)
  );
}

function cachedFontFaces(href: string, cache: FontFaceCache): Promise<string[]> {
  const cached = cache.get(href);
  if (cached) return cached;

  const request = fetchFontFaces(href).catch(() => {
    cache.delete(href);
    return [];
  });
  cache.set(href, request);
  return request;
}

export default async function exposeCrossOriginFontFaces(cache: FontFaceCache): Promise<() => void> {
  const hrefs = Array.from(document.styleSheets).flatMap((sheet) =>
    sheet.href && !isReadable(sheet) ? [sheet.href] : []
  );
  const rules = (await Promise.all(hrefs.map((href) => cachedFontFaces(href, cache)))).flat();
  if (rules.length === 0) return () => {};

  const style = document.createElement('style');
  style.textContent = rules.join('\n');
  document.head.append(style);
  if (style.sheet) style.sheet.disabled = true;

  return () => style.remove();
}
