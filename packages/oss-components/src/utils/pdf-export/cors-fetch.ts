function withCacheBuster(url: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}pdf-export=${Date.now()}`;
}

export default async function corsFetch(url: string): Promise<Response> {
  try {
    return await fetch(url, { mode: 'cors', cache: 'force-cache' });
  } catch {
    return fetch(withCacheBuster(url), { mode: 'cors', cache: 'no-store' });
  }
}
