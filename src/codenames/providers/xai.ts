import type { ProviderEntry } from '../types';

/** Grok version labels and suffix words, verified against xAI's docs on 2026-11-23. */
export const XAI: ProviderEntry = {
  provider: {
    id: 'xai',
    name: 'xAI',
    brand: 'Grok',
    naming:
      'Grok models are named by version rather than by a tier word: whole numbers (Grok 3, Grok 4) until 2025, then decimal-style releases such as 4.20, 4.3 and 4.7. The numbers do not sort as decimals, because 4.20 shipped before 4.3. Suffix words mark variants or products: Fast, Heavy, Build, and -reasoning / -non-reasoning / -multi-agent.',
    sourceUrl: 'https://docs.x.ai/developers/models',
    liveFilter: 'xai',
  },
  codenames: [
    {
      id: 'xai-4-7',
      provider: 'xai',
      name: 'Grok 4.7',
      tier: 'flagship',
      status: 'current',
      summary:
        'The flagship line for code and everything else. Grok 4.6 and 4.5 are still sold at the same price.',
      official:
        'Our flagship model for code and everything else: agentic tool calling, minimal hallucinations, configurable reasoning.',
      officialSource: 'xAI, “Models” page',
      rating: { good: 5, cheap: 3, fast: 3 },
      bestFor: 'Code, agentic tool calling and configurable reasoning.',
      lineage: 'Grok 4.5 (16 July 2026), then 4.6 (12 August), then 4.7 (21 September).',
      apiIds: ['grok-4.7', 'grok-4.6', 'grok-4.5'],
      ranking: '/highest-quality/',
      liveFilter: 'grok 4.7',
      sourceUrl: 'https://docs.x.ai/developers/models',
    },
    {
      id: 'xai-fast',
      provider: 'xai',
      name: 'Grok Fast',
      tier: 'premium',
      status: 'current',
      access: 'Cursor and Grok Build plans only. Not on the public API.',
      summary:
        'A speed tier, not a separate model: the same Grok served on faster infrastructure.',
      official: 'Grok 4.7 Fast is the same model served on faster infrastructure.',
      officialSource: 'xAI, “Grok 4.7 overview”',
      rating: { good: 5, cheap: 2, fast: 5 },
      bestFor: 'Lower latency inside Cursor or Grok Build.',
      lineage: 'The 2025 Fast models were retired on 15 May 2026 and now serve Grok 4.3.',
      apiIds: [],
      ranking: '/fastest/',
      sourceUrl: 'https://docs.x.ai/developers/grok-4-7',
    },
    {
      id: 'xai-4-3',
      provider: 'xai',
      name: 'Grok 4.3',
      tier: 'balanced',
      status: 'current',
      summary:
        'The value tier for tool calling and very long context. Grok 4.20 is an older model still sold alongside it.',
      official:
        'Fast, reliable model with strong tool calling and instruction following capabilities.',
      officialSource: 'xAI, “Grok 4.3” model page',
      rating: { good: 4, cheap: 4, fast: 4 },
      bestFor: 'Tool calling and one-million-token requests at volume.',
      lineage:
        'Since 15 May 2026, grok-3, grok-4-0709 and the 2025 Fast models have been served by Grok 4.3.',
      apiIds: ['grok-4.3', 'grok-4.20'],
      ranking: '/best-value/',
      liveFilter: 'grok 4.3',
      sourceUrl: 'https://docs.x.ai/developers/models/grok-4.3',
    },
    {
      id: 'xai-4',
      provider: 'xai',
      name: 'Grok 4',
      tier: 'flagship',
      status: 'legacy',
      summary:
        'The 2025 flagship. Grok 3, Grok 4 and the 2025 Fast models were retired on 15 May 2026.',
      rating: { good: 4, cheap: 3, fast: 3 },
      bestFor: 'Nothing new. Their ids now serve Grok 4.3.',
      lineage: 'Replaced by the decimal-numbered releases, from Grok 4.1 to 4.7.',
      apiIds: ['grok-4', 'grok-3'],
      ranking: '/highest-quality/',
      liveFilter: 'grok 4',
      sourceUrl: 'https://docs.x.ai/developers/migration/may-15-retirement',
    },
  ],
  leaks: [
    {
      id: 'xai-grok-4-8',
      provider: 'xai',
      codename: 'Grok 4.8',
      became:
        'The next release. Elon Musk calls it “a 2.5T model trained with our new C++ software stack”.',
      status: 'unreleased',
      confidence: 'vendor-confirmed',
      firstSeen:
        'Elon Musk on X, 13 September 2026. grok-4.8 is also a unit-test fixture in xAI’s grok-build repository.',
      note:
        'On 10 November Musk promised a “soft rollout to Bot users later this week”. There was no model page, price or API id on 23 November.',
      sourceUrls: [
        'https://github.com/xai-org/grok-build',
        'https://teslanorth.com/2026/11/10/grok-4-8-coming-this-week-rebuild/',
      ],
    },
    {
      id: 'xai-grok-5',
      provider: 'xai',
      codename: 'Grok 5',
      became: 'The next whole-number flagship, after 4.8 and a 4.9 that Musk named in September 2026.',
      status: 'unreleased',
      confidence: 'vendor-confirmed',
      firstSeen: '“Looking ahead, Grok 5 is currently in training”, x.ai Series E post, 6 January 2026',
      note: 'Musk said on 10 November that it “maybe … happens in 2 or 3 months”. xAI has given no date.',
      sourceUrls: [
        'https://x.ai/news/series-e',
        'https://teslanorth.com/2026/11/10/grok-4-8-coming-this-week-rebuild/',
      ],
    },
    {
      id: 'xai-aurora',
      provider: 'xai',
      codename: 'Aurora',
      became: 'Grok’s image-generation model on X',
      status: 'shipped',
      confidence: 'vendor-confirmed',
      firstSeen: 'x.ai, 9 December 2024',
      note:
        'xAI described “a new autoregressive image generation model, code-named Aurora”. No API id ever used the name.',
      sourceUrls: ['https://x.ai/news/grok-image-generation-release'],
    },
  ],
};
