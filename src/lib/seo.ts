/** Domínio oficial do site; usado em canonical, prévias de link e sitemap. */
export const SITE_URL = "https://devgustavo.com.br";

export function getSiteUrl() {
  return SITE_URL;
}

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${getSiteUrl()}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

