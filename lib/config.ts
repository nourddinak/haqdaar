/** The brand name lives in exactly one place so it can change without code edits. */
export const APP_NAME = "Haqdaar";

/** The forms for reporting a mistake. Always this address, with nothing about the person in it. */
export const REPORT_URL = "https://github.com/sattiku/haqdaar/issues/new/choose";

/** The published site address for absolute metadata URLs, even in a local build. */
export const SITE_URL = "https://sattiku.github.io/haqdaar";

/** The folder the site is served from, or "" at the root of a domain. See `next.config.ts`. */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * A link for a plain `<a>`. Next adds the base path to its own `<Link>` and router, but not to
 * these. Use one between the home page and a language: the two have separate root layouts, so
 * the browser loads a new page anyway and anything `<Link>` fetched ahead would be wasted.
 */
export function pageHref(path: string): string {
  return `${BASE_PATH}${path}`;
}
