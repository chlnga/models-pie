import type { ProviderEntry } from '../types';

/** GLM naming, verified against Z.ai's blog and the models.dev catalogue on 2026-11-25. */
export const ZAI: ProviderEntry = {
  provider: {
    id: 'zai',
    name: 'Z.AI',
    brand: 'GLM',
    naming:
      'GLM stands for General Language Model. A name reads as GLM, the generation (4.5, 4.6, 4.7, 5, 5.1, 5.2, 5.3), then an optional variant word: Flash is the low-cost lane, FlashX is a faster way of serving Flash, Turbo and Air are the older lighter lanes, and V means vision. A suffix like -Legal is a domain tune of the model above it.',
    sourceUrl: 'https://z.ai/blog/glm-5.3',
    liveFilter: 'glm',
  },
  codenames: [
    {
      id: 'zai-glm',
      provider: 'zai',
      name: 'GLM',
      tier: 'flagship',
      status: 'current',
      summary:
        'The plain GLM line, and the strongest of the three: no variant word means the full model.',
      official:
        'GLM-5.3 is the most capable open-weights model for coding, with a 50% improvement over GLM-5.2 on our in-house Z.ai Code Bench.',
      officialSource: 'Z.ai, “GLM-5.3” blog',
      rating: { good: 4, cheap: 4, fast: 3 },
      bestFor: 'Long-horizon coding, agents and complex project delivery.',
      lineage: 'GLM 5.3 (August 2026) is current; 5.2, 5.1, 5 and the GLM 4.x line before it are still sold.',
      apiIds: ['glm-5.3', 'glm-5.2', 'glm-5.1', 'glm-5'],
      ranking: '/highest-quality/',
      liveFilter: 'glm-5.3',
      sourceUrl: 'https://z.ai/blog/glm-5.3',
    },
    {
      id: 'zai-flash',
      provider: 'zai',
      name: 'Flash',
      tier: 'fast-cheap',
      status: 'current',
      summary: 'The low-cost lane of the GLM line, and the first of them to handle images natively.',
      official:
        'Compared with the GLM-4.5 series, GLM-5.3-Flash is specifically designed for ultra-low-cost inference.',
      officialSource: 'Z.ai, “GLM-5.3-Flash” blog',
      rating: { good: 3, cheap: 5, fast: 4 },
      bestFor: 'Efficient coding, long-horizon agent tasks and everyday automation.',
      lineage: 'GLM-5.3-Flash arrived on 26 August 2026, replacing the GLM-4.x Flash and free lanes.',
      apiIds: ['glm-5.3-flash', 'glm-4.7-flash', 'glm-4.5-flash'],
      ranking: '/fast-and-cheap/',
      liveFilter: 'glm-5.3-flash',
      sourceUrl: 'https://z.ai/blog/glm-5.3-flash',
    },
    {
      id: 'zai-flashx',
      provider: 'zai',
      name: 'FlashX',
      tier: 'fast-cheap',
      status: 'current',
      summary:
        'A faster way of serving Flash, not a different model: the same lane, delivered at higher speed and higher price.',
      official: 'High-speed GLM-5.3-Flash serving option for coding and agent workflows',
      officialSource: 'models.dev catalogue entry',
      rating: { good: 3, cheap: 5, fast: 5 },
      bestFor: 'The same work as Flash, when waiting is the problem.',
      lineage: 'A -Legal tune of FlashX covers legal research, contract review and document drafting.',
      apiIds: ['glm-5.3-flashx', 'glm-4.7-flashx', 'glm-5.3-flashx-legal'],
      ranking: '/fast-and-cheap/',
      liveFilter: 'glm-5.3-flashx',
      sourceUrl: 'https://models.dev/models/zhipuai/glm-5.3-flash',
    },
    {
      id: 'zai-glm-4',
      provider: 'zai',
      name: 'GLM 4',
      tier: 'balanced',
      status: 'legacy',
      summary: 'The previous generation, still sold and still open-weight.',
      official: 'Mature GLM model for dependable coding, reasoning, and structured agent tasks',
      officialSource: 'models.dev catalogue entry',
      rating: { good: 3, cheap: 4, fast: 3 },
      bestFor: 'Nothing new. New work should start on GLM 5.',
      lineage:
        'GLM 4.5 added the lighter Air and vision V lanes; GLM 5 replaced the line. Turbo and Air meant lower latency and lighter weight.',
      apiIds: ['glm-4.7', 'glm-4.6', 'glm-4.5'],
      ranking: '/',
      sourceUrl: 'https://models.dev/models/zhipuai/glm-4.7',
    },
  ],
  leaks: [],
};
