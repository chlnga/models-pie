import { PRESETS, resolveSeo } from './presets';
import type { PresetSeo, ResolvedSeo } from './presets';
import { STANDALONE_PAGES } from './standalonePages';

// Presets and standalone pages both expose `path` + `seo`, so one lookup covers them.
const SEO_PAGES: ReadonlyArray<{ path: string; seo: PresetSeo }> = [
  ...PRESETS,
  ...STANDALONE_PAGES,
];

/**
 * Path-based lookup for the prerender script, which iterates ROUTE_PATHS.
 *
 * Throws on an unknown path on purpose. This used to fall back to the home preset, which
 * stamped the home page's title and canonical URL onto any page that had not been
 * registered — telling search engines the two were the same page. A failed build is the
 * cheaper mistake.
 */
export function resolveSeoForPath(path: string): ResolvedSeo {
  const page = SEO_PAGES.find((p) => p.path === path);
  if (!page) {
    throw new Error(`[seo] no preset or standalone page is registered for path "${path}"`);
  }
  return resolveSeo(page);
}
