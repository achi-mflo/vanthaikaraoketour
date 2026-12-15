import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLocale, type Locale, locales } from '../config/site';
import { t, type UiKey } from './ui';

export function getLocaleFromUrl(url: URL): Locale {
  const [, maybeLocale] = url.pathname.split('/');
  if (locales.includes(maybeLocale as Locale)) {
    return maybeLocale as Locale;
  }
  return defaultLocale;
}

export function localizedPath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\//, '');
  return getRelativeLocaleUrl(locale, clean);
}

export function switchLocalePath(currentUrl: URL, targetLocale: Locale): string {
  const currentLocale = getLocaleFromUrl(currentUrl);
  let pathname = currentUrl.pathname;

  if (currentLocale !== defaultLocale) {
    pathname = pathname.replace(new RegExp(`^/${currentLocale}`), '') || '/';
  }

  if (targetLocale === defaultLocale) {
    return pathname.endsWith('/') && pathname !== '/'
      ? pathname.slice(0, -1) || '/'
      : pathname;
  }

  const withoutSlash = pathname === '/' ? '' : pathname;
  return `/${targetLocale}${withoutSlash}`;
}

export function homeHref(locale: Locale): string {
  return localizedPath(locale, '');
}

export function translate(locale: Locale, key: UiKey): string {
  return t(locale, key);
}
