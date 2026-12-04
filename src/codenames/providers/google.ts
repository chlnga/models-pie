import type { ProviderEntry } from '../types';

/** Gemini element names and the older Pro / Flash tiers, verified against Google's docs on
 *  2026-11-23. */
export const GOOGLE: ProviderEntry = {
  provider: {
    id: 'google',
    name: 'Google',
    brand: 'Gemini',
    naming:
      'Gemini 4 models are named after chemical elements: Argon, Carbon, Hydrogen and Neon so far, in launch order. The names do not rank the models, so a heavier element is not necessarily stronger. Before Gemini 4, names were gemini, the generation, then Pro, Flash or Flash-Lite. Flash-Lite is still sold as the low-cost, high-volume option. Gemma is a separate family of open models built from the same research and named by size: Gemma 4 from Gemini 3, so the version numbers do not line up.',
    sourceUrl: 'https://aistudio.google.com/docs/choosing-a-model',
    liveFilter: 'google',
  },
  codenames: [
    {
      id: 'google-carbon',
      provider: 'google',
      name: 'Carbon',
      tier: 'flagship',
      status: 'current',
      summary:
        'The most capable Gemini, built to spend more thinking time on the hardest, longest jobs.',
      official:
        'Our strongest model, built for complex software engineering, multimodal knowledge work, scientific reasoning, and cybersecurity defense.',
      officialSource: 'Google, “Models” page',
      rating: { good: 5, cheap: 2, fast: 2 },
      bestFor: 'Multi-hour background runs, deep research, formal proofs and security audits.',
      lineage:
        'Generally available 10 November 2026. Google points Gemini 2.5 Pro and 3.1 Pro users to Neon or Carbon.',
      apiIds: ['gemini-4-carbon'],
      ranking: '/highest-quality/',
      liveFilter: 'carbon',
      sourceUrl: 'https://aistudio.google.com/docs/models',
    },
    {
      id: 'google-neon',
      provider: 'google',
      name: 'Neon',
      tier: 'premium',
      status: 'current',
      summary:
        'Near-Carbon reasoning at faster speeds: the model Google now points most Pro users to.',
      official:
        'While Carbon tackles your hardest, long-horizon projects and Hydrogen handles fast everyday execution, Neon balances depth and efficiency.',
      officialSource: 'Google, “Introducing Gemini 4 Neon”',
      rating: { good: 5, cheap: 3, fast: 3 },
      bestFor:
        'Multi-file refactoring, repository-wide debugging and analytical tasks where someone is waiting on the answer.',
      lineage:
        'Generally available 18 November 2026. Succeeded Argon for most software engineering and knowledge work.',
      apiIds: ['gemini-4-neon'],
      ranking: '/fast-and-good/',
      liveFilter: 'neon',
      sourceUrl: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/',
    },
    {
      id: 'google-hydrogen',
      provider: 'google',
      name: 'Hydrogen',
      tier: 'balanced',
      status: 'current',
      summary:
        'The fast everyday workhorse and the default general-purpose Gemini. The only Gemini 4 model on the free API tier.',
      official: 'Fast and cost-efficient for everyday coding and agentic workflows',
      officialSource: 'Google, “Choosing a model”',
      rating: { good: 4, cheap: 3, fast: 4 },
      bestFor:
        'Interactive web apps, routine code edits, multimodal document pipelines and parallel worker subagents.',
      lineage:
        'Generally available 12 November 2026. The recommended upgrade for Gemini 3.8 Flash and earlier Flash models.',
      apiIds: ['gemini-4-hydrogen'],
      ranking: '/',
      liveFilter: 'hydrogen',
      sourceUrl: 'https://aistudio.google.com/docs/choosing-a-model',
    },
    {
      id: 'google-argon',
      provider: 'google',
      name: 'Argon',
      tier: 'premium',
      status: 'superseded',
      summary:
        'The first Gemini 4 model, now displaced by Neon. It is still on the API but gone from the Gemini app.',
      official:
        'Our efficient Gemini 4 frontier reasoning model, delivering faster responses and lower token spend per turn compared to Gemini 4 Carbon across complex coding, agentic, math, and science tasks.',
      officialSource: 'Google, “Models” page',
      rating: { good: 4, cheap: 2, fast: 3 },
      bestFor:
        'Until November 2026, most software engineering and knowledge work. New projects should start with Neon.',
      lineage: 'Generally available 13 October 2026. Replaced in the Gemini app by Neon on 18 November 2026.',
      apiIds: ['gemini-4-argon'],
      ranking: '/fast-and-good/',
      liveFilter: 'argon',
      sourceUrl: 'https://aistudio.google.com/docs/models',
    },
    {
      id: 'google-flash-lite',
      provider: 'google',
      name: 'Flash-Lite',
      tier: 'fast-cheap',
      status: 'current',
      summary: 'The one pre-Gemini-4 tier name still current: the fastest, cheapest Gemini.',
      official: 'Our fastest, lowest-cost general model for high-volume tasks',
      officialSource: 'Google, “Choosing a model”',
      rating: { good: 2, cheap: 4, fast: 5 },
      bestFor:
        'Translation, summarization and structured JSON extraction at scale, or sub-second latency targets.',
      lineage: 'From 1 December 2026 it also serves callers of Gemini 2.5 Flash.',
      apiIds: ['gemini-3.5-flash-lite'],
      ranking: '/fast-and-cheap/',
      liveFilter: 'gemini flash-lite',
      sourceUrl: 'https://aistudio.google.com/docs/choosing-a-model',
    },
    {
      id: 'google-pro',
      provider: 'google',
      name: 'Pro',
      tier: 'premium',
      status: 'legacy',
      summary: 'The old top tier for hard reasoning, retired as a name with Gemini 4.',
      official:
        'Our most advanced model for complex tasks, featuring deep reasoning and coding capabilities in the 2.5 family',
      officialSource: 'Google, “Models” page (Gemini 2.5 Pro)',
      rating: { good: 4, cheap: 3, fast: 3 },
      bestFor: 'Complex reasoning and coding, on the generations that carry the name.',
      lineage: 'Google recommends Neon or Carbon to Gemini 2.5 Pro and 3.1 Pro users.',
      apiIds: ['gemini-3.1-pro-preview', 'gemini-2.5-pro'],
      ranking: '/fast-and-good/',
      liveFilter: 'gemini pro',
      sourceUrl: 'https://aistudio.google.com/docs/models',
    },
    {
      id: 'google-flash',
      provider: 'google',
      name: 'Flash',
      tier: 'balanced',
      status: 'legacy',
      summary:
        'The old fast, low-price tier. Still sold on Gemini 3.x, but Gemini 4 replaced it with element names.',
      official:
        'Our best price-performance model for low-latency, high-volume tasks that require reasoning',
      officialSource: 'Google, “Models” page (Gemini 2.5 Flash)',
      rating: { good: 3, cheap: 4, fast: 4 },
      bestFor: 'Everyday speed-and-cost workloads, on the generations that carry the name.',
      lineage: 'Google recommends Hydrogen to most Flash-tier users.',
      apiIds: ['gemini-3.8-flash', 'gemini-3.6-flash'],
      ranking: '/',
      liveFilter: 'gemini flash',
      sourceUrl: 'https://aistudio.google.com/docs/models',
    },
    {
      id: 'google-gemma',
      provider: 'google',
      name: 'Gemma',
      tier: 'fast-cheap',
      status: 'current',
      summary:
        'Google’s open-weight family, built from the same research as Gemini. You download the weights and run or fine-tune the models yourself. Gemma 4 is Apache 2.0.',
      official:
        'A family of lightweight, state-of-the-art open models built from the same research and technology used to create the Gemini models.',
      officialSource: 'Google, “Gemma models overview”',
      rating: { good: 2, cheap: 5, fast: 3 },
      bestFor:
        'Running and fine-tuning Google models on your own hardware, from a phone to a single server GPU.',
      lineage:
        'Gemma 4 is the current generation (2026), in sizes E2B, E4B, 12B, 26B A4B and 31B. Its phone sizes are the foundation for the next Gemini Nano.',
      apiIds: [
        'gemma-4-e2b-it',
        'gemma-4-e4b-it',
        'gemma-4-12b-it',
        'gemma-4-26b-a4b-it',
        'gemma-4-31b-it',
      ],
      ranking: '/fast-and-cheap/',
      liveFilter: 'gemma',
      sourceUrl: 'https://ai.google.dev/gemma/docs',
    },
  ],
  leaks: [
    {
      id: 'google-barium',
      provider: 'google',
      codename: 'Barium',
      became: 'Gemini 4 Argon. The Barium-B checkpoint is the one that shipped.',
      status: 'shipped',
      confidence: 'widely-reported',
      firstSeen: 'Business Insider, early October 2026, citing internal documents',
      note:
        'Google’s internal documents listed a model called Barium. Internal codenames and public names do not map one to one.',
      sourceUrls: [
        'https://media.gcsa.com/en-US/news-3729482',
        'https://infolight.ua/en/2026/11/15/gemini-4-krypton-what-is-actually-known/',
      ],
    },
    {
      id: 'google-hydrogen-leak',
      provider: 'google',
      codename: 'Hydrogen',
      became: 'Gemini 4 Hydrogen, a fast, Flash-class model',
      status: 'shipped',
      confidence: 'widely-reported',
      firstSeen:
        'Late October 2026, in X posts by model trackers. Business Insider then viewed an internal message on 11 November 2026.',
      note: 'Staff who had used it described it as “very capable, fast and efficient”. It shipped the next day.',
      sourceUrls: [
        'https://www.webpronews.com/google-is-testing-hydrogen-a-fast-new-gemini-4-model/',
        'https://www.orcarouter.ai/blog/gemini-4-flash-hydrogen-leak',
      ],
    },
    {
      id: 'google-neon-leak',
      provider: 'google',
      codename: 'Neon',
      became: 'Gemini 4 Neon',
      status: 'shipped',
      confidence: 'widely-reported',
      firstSeen:
        'The string gemini-4-neon in the Gemini web app’s HTML, reported 16 November 2026',
      note: 'ORIENS confirmed the string in the page HTML a day before launch. It shipped on 18 November.',
      sourceUrls: [
        'https://ai-oriens.com/en/news/gemini-4-neon-leak/',
        'https://blog.4sapi.com/blog/gemini-4-neon-google-code-leak',
      ],
    },
    {
      id: 'google-krypton',
      provider: 'google',
      codename: 'Krypton',
      became: 'Unknown. A checkpoint testers ran beside Carbon and Argon, and the rumoured next flagship.',
      status: 'unreleased',
      confidence: 'single-source',
      firstSeen: '9 November 2026, in an X post by a tester who ran it against Carbon and Argon',
      note:
        'Google has not announced it, and no benchmark or price has been published. Release dates in circulation come from Reddit posts.',
      sourceUrls: [
        'https://infolight.ua/en/2026/11/15/gemini-4-krypton-what-is-actually-known/',
        'https://daily.dev/posts/google-is-speedrunning-the-periodic-table-to-name-gemini-4-cf8arj6u8',
      ],
    },
  ],
};
