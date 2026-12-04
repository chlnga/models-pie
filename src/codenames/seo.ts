import type { PresetSeo } from '../presets';
import type { StandalonePage } from '../standalonePages';
import { PROVIDER_ENTRIES } from './index';
import type { ProviderEntry } from './types';

/**
 * SEO copy and paths for the model codename pages. Lives in its own module, with no React
 * imports, so the prerender script can read it through src/standalonePages.ts.
 */

/** Carries a trailing slash like the other non-home routes: the form Cloudflare serves and
 *  the canonical URL form. */
export const CODENAMES_PATH = '/codenames/';

/** The page as a routable unit: its path plus the metadata for its <head> and intro.
 *  Registered in src/standalonePages.ts so the route table, prerender and sitemap all
 *  learn about the page from one place. */
export const CODENAMES_PAGE = {
  path: CODENAMES_PATH,
  seo: {
    title: 'AI Model Codenames Explained: Claude, GPT, Gemini & More | Models Pie',
    description:
      'What Haiku, Sonnet, Opus, Sol, Luna, Neon, Carbon and Muse Wonder actually mean: a guide to AI model codenames and the tier each one sits in.',
    h1: 'AI Codenames Cheatsheet',
    intro:
      'Every AI lab names its model tiers differently. This guide explains what each codename means - fast, cheap, balanced, premium or flagship - across Anthropic, OpenAI, Google, Meta and more.',
  } satisfies PresetSeo,
};

/** Path and SEO copy for one lab's page (/codenames/<provider-id>/). */
export function codenamesLabPage(entry: ProviderEntry): StandalonePage {
  return { path: `${CODENAMES_PATH}${entry.provider.id}/`, seo: providerSeo(entry) };
}

/** The hub page plus one page per lab: /codenames/ and /codenames/<provider-id>/. */
export const CODENAMES_PAGES: readonly StandalonePage[] = [
  CODENAMES_PAGE,
  ...PROVIDER_ENTRIES.map(codenamesLabPage),
];

/** SEO copy for one lab's page, derived from its content so it can never go stale
 *  independently of the codenames it describes. */
function providerSeo(entry: ProviderEntry): PresetSeo {
  const { provider, codenames } = entry;
  const names = codenames
    .filter((c) => c.status !== 'legacy')
    .slice(0, 3)
    .map((c) => c.name);
  const nameList = names.length > 0 ? joinWithAnd(names) : provider.brand;
  return {
    title: `${provider.name} model codenames explained: ${nameList} | Models Pie`,
    description: `What ${nameList} mean at ${provider.name}: the tier each ${provider.brand} codename sits in — flagship, premium, balanced or cheapest — with a source for every entry.`,
    h1: `${provider.name} model codenames, explained`,
    intro: `Every ${provider.brand} codename on one page: what each ${provider.name} model name means, which tier it sits in, and the live ranking to try it in.`,
  };
}

/** "A, B & C" — the list style the hub page's own copy uses. */
function joinWithAnd(items: readonly string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} & ${items[items.length - 1]}`;
}
