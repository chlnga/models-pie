import type { PresetSeo } from './presets';
import { CODENAMES_PAGES } from './codenames/seo';

/** A page that is not a weight preset. It still has a canonical path and SEO metadata, and
 *  is prerendered and listed in the sitemap exactly like a preset route. */
export interface StandalonePage {
  path: string;
  seo: PresetSeo;
}

/**
 * Registry of every non-preset page. src/routes.tsx folds it into ROUTE_PATHS, so the
 * prerender output and the sitemap include each page, and src/seo.ts resolves its metadata.
 *
 * Adding a page = add it here and give it a <Route> in src/routes.tsx.
 */
export const STANDALONE_PAGES: readonly StandalonePage[] = [...CODENAMES_PAGES];
