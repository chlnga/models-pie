import type { Dimension } from '../types';

export type ProviderId =
  | 'anthropic'
  | 'openai'
  | 'google'
  | 'meta'
  | 'xai'
  | 'deepseek'
  | 'mistral'
  | 'qwen'
  | 'zai'
  | 'moonshot'
  | 'tencent'
  | 'minimax'
  | 'xiaomi'
  | 'inclusionai'
  | 'microsoft'
  | 'amazon'
  | 'nvidia';

/** A lab and the rule for reading its model names. */
export interface Provider {
  id: ProviderId;
  /** Short name for chips, headings and the equivalents table, e.g. "OpenAI". */
  name: string;
  /** Model brand, e.g. "GPT". */
  brand: string;
  /** How to read this lab's model names, in two to four sentences. */
  naming: string;
  /** Vendor page documenting the lineup that `naming` describes. */
  sourceUrl: string;
  /** Term that pre-fills the ranking tool's filter with this lab's models. */
  liveFilter: string;
}

/** Where a codename sits on the good/cheap/fast triangle among its lab's general-purpose
 *  text models. Orders the cards and the columns of the equivalents table. `specialist`
 *  names modality or domain-only models (voice, image, cyber, coding) with no general-text
 *  position, so they get no column there. Distribution facts such as open weights are card
 *  copy, never a tier. */
export type Tier =
  | 'flagship'
  | 'premium'
  | 'balanced'
  | 'fast-cheap'
  | 'specialist';

/** `superseded` is a current-generation model that a newer one has displaced. It is not the
 *  same as `legacy`, an older naming scheme that is still sold. */
export type CodenameStatus = 'current' | 'superseded' | 'legacy';

/**
 * Editorial 1–5 rating on the site's own dimensions: our read of the vendor's positioning
 * and list-price band on the last-verified date. It is not a benchmark. The live ranking is
 * the source for measured numbers. The rubric is `RATING_RUBRIC` below, which the page also
 * shows.
 */
export type Rating = Record<Dimension, 1 | 2 | 3 | 4 | 5>;

/** Paths of the ranking presets a codename can link to. Mirrors src/presets.ts. */
export type RankingPath =
  | '/'
  | '/best-value/'
  | '/fast-and-cheap/'
  | '/highest-quality/'
  | '/fastest/'
  | '/cheapest/'
  | '/fast-and-good/';

export interface Codename {
  /** Stable anchor id, `{provider}-{slug}`: linked to, so never rename one lightly. */
  id: string;
  provider: ProviderId;
  name: string;
  tier: Tier;
  status: CodenameStatus;
  /** Who can use it, when access is restricted. */
  access?: string;
  /** One sentence, in our own words. */
  summary: string;
  /** The vendor's own description, quoted. Absent when the vendor no longer publishes one,
   *  which is the case for retired tiers. */
  official?: string;
  /** The page the `official` quote is taken from. */
  officialSource?: string;
  rating: Rating;
  bestFor: string;
  /** What it replaced, or what it maps to in older naming. */
  lineage?: string;
  /** Current API IDs that carry this codename. */
  apiIds: string[];
  /** Models Pie preset whose ranking best matches this codename's positioning. */
  ranking: RankingPath;
  /** Term that pre-fills the ranking filter with the models carrying this codename. Left
   *  out when the word is not distinctive enough to filter on. */
  liveFilter?: string;
  /** The page this card's facts come from. For a quoted codename it is the page quoted, and
   *  the citation links to it. Otherwise the card links to it as its source. */
  sourceUrl: string;
}

export type LeakStatus = 'shipped' | 'unreleased' | 'unknown';
export type LeakConfidence = 'vendor-confirmed' | 'widely-reported' | 'single-source';

/** A pre-release or internal codename that has been reported, but is not a product name. */
export interface LeakedCodename {
  id: string;
  provider: ProviderId;
  codename: string;
  /** What it is believed to be, or what it shipped as. */
  became: string;
  status: LeakStatus;
  confidence: LeakConfidence;
  /** Where and when it first surfaced. */
  firstSeen: string;
  note: string;
  sourceUrls: string[];
}

/** Everything the page shows for one lab. One module per lab under providers/. */
export interface ProviderEntry {
  provider: Provider;
  codenames: Codename[];
  leaks: LeakedCodename[];
}

export const TIER_LABELS: Record<Tier, string> = {
  flagship: 'Flagship',
  premium: 'Premium',
  balanced: 'Balanced',
  'fast-cheap': 'Fast & cheap',
  specialist: 'Specialist',
};

export const LEAK_STATUS_LABELS: Record<LeakStatus, string> = {
  shipped: 'Shipped',
  unreleased: 'Unreleased',
  unknown: 'Unknown',
};

export const LEAK_CONFIDENCE_LABELS: Record<LeakConfidence, string> = {
  'vendor-confirmed': 'Vendor-confirmed',
  'widely-reported': 'Widely reported',
  'single-source': 'Single source',
};

/** How the `good`, `cheap` and `fast` ratings are assigned. The page shows this list, so the
 *  rubric has exactly one home. */
export const RATING_RUBRIC: ReadonlyArray<{ dimension: Dimension; rule: string }> = [
  { dimension: 'good', rule: '5 is frontier flagship class, 4 is high, 3 is medium, 2 is low.' },
  {
    dimension: 'cheap',
    rule: 'by list price per million tokens, blended 8:1 input to output as the ranking does: 5 is under $0.50, 4 is $0.50 to $2, 3 is $2 to $5, 2 is $5 to $10, 1 is $10 and up.',
  },
  {
    dimension: 'fast',
    rule: '5 is among the fastest on the market, 4 is fast, 3 is moderate, 2 is slow.',
  },
];
