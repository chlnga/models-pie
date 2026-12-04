import { DEFAULT_WEIGHTS, PRESETS } from '../presets';
import type { Preset } from '../presets';
import type { JoinedModel, RankConfig } from '../types';
import { matchesModelQuery, queryTerms } from '../filter';
import { MODELS_DEV_PATHS } from './modelsDevPaths';
import type {
  Codename,
  Provider,
  RankingPath,
  Tier,
} from './types';

/** Site-relative href for a ranking preset, with the model filter pre-filled when given. */
export function rankingHref(path: string, filter?: string): string {
  return filter ? `${path}?q=${encodeURIComponent(filter)}` : path;
}

const PRESET_BY_PATH = new Map(PRESETS.map((p) => [p.path, p] as const));

/** The ranking preset a codename links to. Throws on a path that is not a preset, so a typo
 *  in the content fails the build instead of shipping a dead link. */
export function presetFor(path: RankingPath): Preset {
  const preset = PRESET_BY_PATH.get(path);
  if (!preset) throw new Error(`[codenames] no ranking preset is registered at "${path}"`);
  return preset;
}

/** A link into the ranking tool, and the words to show for it. */
export interface RankingLink {
  href: string;
  label: string;
}

/** Link to a lab's current models, with the filter pre-filled. */
export function providerLink(provider: Provider): RankingLink {
  return {
    href: rankingHref('/', provider.liveFilter),
    label: `${provider.name}’s current models, ranked`,
  };
}

/** The ranking that the "today's models" links open: the Balanced view, with its defaults. */
export const LIVE_RANKING: RankConfig = {
  ...DEFAULT_WEIGHTS,
  qualityMetric: 'overall',
  speedMetric: 'blend',
};

/**
 * Link to today's models that carry a codename.
 *
 * `listedModels` must be what the `LIVE_RANKING` actually shows, not the whole dataset: the
 * ranking drops models that lack price or speed data, and a link that matched only those
 * would land on an empty table. When none of a codename's models is listed, the link falls
 * back to the lab's models instead.
 */
export function liveLink(
  codename: Codename,
  provider: Provider,
  listedModels: readonly JoinedModel[],
): RankingLink {
  const term = codename.liveFilter;
  if (term && listedModels.some((m) => matchesModelQuery(m, queryTerms(term)))) {
    return { href: rankingHref('/', term), label: `Today’s ${codename.name} models, ranked` };
  }
  return providerLink(provider);
}

/**
 * The models.dev page for one of a codename's model IDs, or null when models.dev has no page
 * for it. models.dev answers any address with a page, so a link is only made for an ID the
 * catalogue gives one (see modelsDevPaths).
 */
export function modelsDevHref(apiId: string): string | null {
  const path = MODELS_DEV_PATHS[apiId];
  return path ? `https://models.dev/models/${path}` : null;
}

/** The tiers shown as columns of the cross-lab equivalents table, cheapest first as displayed.
 *  Specialists are left out: they have no equivalent in other labs. */
export const EQUIVALENT_COLUMNS = [
  { tier: 'fast-cheap', label: 'Cheapest, fastest' },
  { tier: 'balanced', label: 'Balanced' },
  { tier: 'premium', label: 'Premium' },
  { tier: 'flagship', label: 'Flagship' },
] as const satisfies readonly { tier: Tier; label: string }[];

/** Codenames in a tier as the table shows them: current models, access restrictions and
 *  all — who can buy a model is a card fact, not a reason to hide it. */
export function equivalentsOf(codenames: readonly Codename[], tier: Tier): Codename[] {
  return codenames.filter((c) => c.tier === tier && c.status === 'current');
}
