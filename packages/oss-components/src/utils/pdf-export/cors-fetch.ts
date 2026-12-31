function withCacheBuster(url: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}pdf-export=${Date.now()}`;
}

export default function corsFetch(url: string): Promise<Response> {
  return fetch(url, { mode: 'cors', cache: 'force-cache' })
    .catch(() => fetch(url, { mode: 'cors', cache: 'reload' }))
    .catch(() => fetch(withCacheBuster(url), { mode: 'cors', cache: 'no-store' }));
}
