import type { ProviderEntry } from '../types';

/** InclusionAI naming, verified against Ant Group's release and the models.dev catalogue on
 *  2026-11-25. */
export const INCLUSIONAI: ProviderEntry = {
  provider: {
    id: 'inclusionai',
    name: 'InclusionAI',
    brand: 'Ant Group',
    naming:
      'InclusionAI is Ant Group’s open-model team, and its series names describe what kind of model each one is: Ling is the general line, Ring the thinking models, and Ming the multimodal ones. A number like 1T marks the trillion-parameter models at the top of a line, while size words such as Tiny and Flash mark the small end. All of it is open weights.',
    sourceUrl: 'https://huggingface.co/inclusionAI/Ring-2.5-1T',
    liveFilter: 'inclusion',
  },
  codenames: [
    {
      id: 'inclusionai-ring',
      provider: 'inclusionai',
      name: 'Ring',
      tier: 'flagship',
      status: 'current',
      summary:
        'The thinking line, and one of the two flagships: models that reason before they answer, up to a trillion parameters.',
      official:
        'Ring-2.5-1T: the world’s first open-source trillion-parameter thinking model based on hybrid linear attention architecture',
      officialSource: 'InclusionAI, “Ring-2.5-1T” model card',
      rating: { good: 4, cheap: 5, fast: 2 },
      bestFor: 'Hard reasoning: maths, multi-step analysis, problems worth thinking about.',
      lineage:
        'Ring-1T-preview was the first open trillion-parameter thinking model, in September 2025. Ring-2.5-1T followed in 2026.',
      apiIds: ['Ring-2.5-1T', 'Ring-1T'],
      ranking: '/highest-quality/',
      sourceUrl: 'https://huggingface.co/inclusionAI/Ring-2.5-1T',
    },
    {
      id: 'inclusionai-ling-1t',
      provider: 'inclusionai',
      name: 'Ling 1T',
      tier: 'flagship',
      status: 'current',
      summary:
        'The top of the general line: a trillion-parameter model that does not stop to think first.',
      official: 'Ling-2.5-1T is the latest flagship in Ant Group’s Ling model series',
      officialSource: 'Ant Group release (via Business Wire), 16 February 2026',
      rating: { good: 4, cheap: 5, fast: 3 },
      bestFor: 'The biggest general-purpose work, when you want answers rather than traces.',
      lineage:
        'Ling-1T was the first of the size, in the Ling 2.0 architecture; Ling-2.5-1T and Ling-2.6 1T followed it.',
      apiIds: ['Ling-2.5-1T', 'Ling-1T'],
      ranking: '/highest-quality/',
      sourceUrl:
        'https://www.financialcontent.com/article/bizwire-2026-2-16-ant-group-releases-ling-25-1t-and-ring-25-1t-evolving-its-open-source-ai-model-family',
    },
    {
      id: 'inclusionai-ling',
      provider: 'inclusionai',
      name: 'Ling',
      tier: 'fast-cheap',
      status: 'current',
      summary: 'The everyday end of the general line: small open models, from Tiny upward.',
      official: 'Reasoning model for deliberate analysis, multi-step problem solving, and tool use',
      officialSource: 'models.dev catalogue entry (Ling 3.0 Tiny)',
      rating: { good: 2, cheap: 5, fast: 4 },
      bestFor: 'Everyday assistant, extraction and routing work, on hardware you control.',
      lineage:
        'Ling 3.2 Flash (13 November 2026) is current at the small end; the line runs up to the trillion-parameter Ling 1T models.',
      apiIds: ['inclusionai/ling-3.2-flash', 'inclusionai/ling-3.1-flash', 'inclusionai/ling-3.0-tiny'],
      ranking: '/fast-and-cheap/',
      liveFilter: 'ling',
      sourceUrl: 'https://models.dev/models/inclusionai/ling-3.0-tiny',
    },
    {
      id: 'inclusionai-ming',
      provider: 'inclusionai',
      name: 'Ming',
      tier: 'specialist',
      status: 'current',
      summary: 'The multimodal line: the Ling and Ring models taught to see.',
      official: 'their Multimodal versions are called Ming',
      officialSource: 'Interconnects interview on Ant Group’s open models',
      rating: { good: 3, cheap: 5, fast: 3 },
      bestFor: 'Work that mixes images and documents with everyday reasoning.',
      lineage: 'Ming sits alongside Ling and Ring as the third series of the family.',
      apiIds: [],
      ranking: '/fast-and-cheap/',
      sourceUrl: 'https://www.interconnects.ai/p/inside-a-chinese-frontier-lab-inclusion',
    },
  ],
  leaks: [],
};
