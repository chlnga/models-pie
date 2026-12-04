import type { ProviderEntry } from '../types';

/** DeepSeek size tiers and retired aliases, verified against DeepSeek's docs on 2026-11-23. */
export const DEEPSEEK: ProviderEntry = {
  provider: {
    id: 'deepseek',
    name: 'DeepSeek',
    brand: 'DeepSeek',
    naming:
      'Release names are DeepSeek-V plus a version and, since V4, a size tier: Pro for the bigger, dearer model and Flash for the smaller, cheaper one. The API exposes only two ids, deepseek-flash and deepseek-v4-pro, which quietly move to the latest checkpoint. Open-weight releases keep the full name and a date suffix, such as V4.1-Flash-1017. Other suffixes mark status: -Exp, Preview, -Speciale and -Terminus.',
    sourceUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    liveFilter: 'deepseek',
  },
  codenames: [
    {
      id: 'deepseek-flash',
      provider: 'deepseek',
      name: 'Flash',
      tier: 'flagship',
      status: 'current',
      summary:
        'DeepSeek’s default model and, by its own account, its best and cheapest. It is the smaller model in the V4 family.',
      official:
        'Introducing the smallest model in our new architecture family, with native visual understanding.',
      officialSource: 'DeepSeek, “DeepSeek-V4.1-Flash”',
      rating: { good: 4, cheap: 5, fast: 4 },
      bestFor: 'Everyday use, coding agents and image input.',
      lineage:
        'V4-Flash-Preview, then V4-Flash-0731, V4.1-Flash (10 September 2026) and V4.1-Flash-1017 (17 October 2026).',
      apiIds: ['deepseek-flash', 'DeepSeek-V4.1-Flash-1017'],
      ranking: '/best-value/',
      liveFilter: 'deepseek flash',
      sourceUrl: 'https://www.deepseek.com/en/news/deepseek-v4-1-flash/',
    },
    {
      id: 'deepseek-pro',
      provider: 'deepseek',
      name: 'Pro',
      tier: 'premium',
      status: 'legacy',
      summary:
        'The big V4 model: still sold, but DeepSeek says Flash beats it on performance, cost and speed.',
      official: 'Performance rivaling the world’s top closed-source models.',
      officialSource: 'DeepSeek, “DeepSeek-V4 Preview”',
      rating: { good: 4, cheap: 4, fast: 3 },
      bestFor: 'Complex tasks that need the text-only V4 model.',
      lineage:
        'V4-Pro-Preview (24 April 2026), then V4-Pro-0813 (13 August 2026). V4.1-Pro has not been released.',
      apiIds: ['deepseek-v4-pro'],
      ranking: '/highest-quality/',
      liveFilter: 'deepseek pro',
      sourceUrl: 'https://www.deepseek.com/en/news/v4-preview/',
    },
    {
      id: 'deepseek-r1',
      provider: 'deepseek',
      name: 'R1',
      tier: 'balanced',
      status: 'legacy',
      summary:
        'The reasoning model that made DeepSeek famous, reached through the deepseek-reasoner alias. It and deepseek-chat were retired on 24 July 2026.',
      official:
        'During the current period, these two model names point to the non-thinking mode and thinking mode of deepseek-v4-flash, respectively.',
      officialSource: 'DeepSeek, “Change Log”, 24 April 2026',
      rating: { good: 4, cheap: 4, fast: 2 },
      bestFor: 'Nothing new. Older tutorials still use these names.',
      lineage:
        'deepseek-chat moved from V2 through V3 to V4-Flash. deepseek-reasoner moved from R1 to V4-Flash.',
      apiIds: ['deepseek-reasoner', 'deepseek-chat'],
      ranking: '/',
      sourceUrl: 'https://api-docs.deepseek.com/updates/',
    },
  ],
  leaks: [
    {
      id: 'deepseek-v4-1-pro',
      provider: 'deepseek',
      codename: 'V4.1-Pro',
      became: 'The larger sibling of V4.1-Flash',
      status: 'unreleased',
      confidence: 'vendor-confirmed',
      firstSeen:
        'DeepSeek’s news post, 10 September 2026: “This will continue until V4.1-Pro launches.”',
      note: 'No date, price or API id has been given.',
      sourceUrls: ['https://www.deepseek.com/en/news/deepseek-v4-1-flash/'],
    },
    {
      id: 'deepseek-v5',
      provider: 'deepseek',
      codename: 'V5',
      became: 'Unknown. Presumably the V5 generation.',
      status: 'unreleased',
      confidence: 'widely-reported',
      firstSeen:
        'Test fixtures in DeepSeek’s deepseek-harness repository, 24 September 2026. Reported by IT之家 and TechNode in October.',
      note:
        'The fixtures, deepseek-v5, deepseek-v5-open and deepseek-v5-next, copy the V4-Pro test row and change only the id. They are plumbing, not specs or a date.',
      sourceUrls: [
        'https://github.com/deepseek-ai/deepseek-harness',
        'https://technode.com/2026/10/29/deepseek-v5-identifiers-surface-in-official-harness-code-repository/',
      ],
    },
    {
      id: 'deepseek-model1',
      provider: 'deepseek',
      codename: 'MODEL1',
      became: 'Unknown. Guessed at the time to be V4 or an “R2”.',
      status: 'unknown',
      confidence: 'widely-reported',
      firstSeen: 'DeepSeek’s FlashMLA repository, reported 21 January 2026 by IT之家 and Yicai',
      note: 'It has since been removed from the repository, which now lists V4 and V4.1.',
      sourceUrls: [
        'https://www.ithome.com/0/914/941.htm',
        'https://www.yicai.com/news/103017097.html',
      ],
    },
    {
      id: 'deepseek-r2',
      provider: 'deepseek',
      codename: 'R2',
      became: 'The planned successor to R1',
      status: 'unreleased',
      confidence: 'widely-reported',
      firstSeen: 'Reuters, 25 February 2025',
      note:
        'Planned for May 2025, then reported stalled. DeepSeek’s change log has never mentioned an R2.',
      sourceUrls: [
        'https://www.reuters.com/technology/artificial-intelligence/deepseek-rushes-launch-new-ai-model-china-goes-all-2025-02-25/',
        'https://www.reuters.com/world/china/deepseek-r2-launch-stalled-ceo-balks-progress-information-reports-2025-06-26/',
      ],
    },
  ],
};
