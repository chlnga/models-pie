import type { ProviderEntry } from '../types';

/** Amazon naming, verified against AWS's Nova docs and the models.dev catalogue on 2026-11-25;
 *  Ergo added from Amazon's 1 December 2026 open-weights announcement. */
export const AMAZON: ProviderEntry = {
  provider: {
    id: 'amazon',
    name: 'Amazon',
    brand: 'Nova',
    naming:
      'Nova is Amazon’s model family, sold through the Bedrock cloud service, where ids look like amazon.nova-2-lite-v1:0. Size words run Micro, Lite, Pro and Premier, and the second generation adds the number 2. Modality specialists take their own names: Sonic speaks, Canvas draws, Reel makes video, Act runs agents. The size words do not strictly rank the models: Amazon says Nova 2 Lite beats the former flagship, Nova Premier, at multi-step problem solving. Ergo, from December 2026, sits outside the family as Amazon’s first open-weights model, an agent and coding model you can also download.',
    sourceUrl: 'https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html',
    liveFilter: 'amazon',
  },
  codenames: [
    {
      id: 'amazon-nova-2-pro',
      provider: 'amazon',
      name: 'Nova 2 Pro',
      tier: 'flagship',
      status: 'current',
      summary: 'The strongest of the second generation: reasoning across text, images, video and speech.',
      official:
        'Amazon’s most intelligent reasoning model that can process text, images, video, and speech to generate text',
      officialSource: 'Amazon, “Nova models” page',
      rating: { good: 4, cheap: 3, fast: 3 },
      bestFor: 'Highly multi-step analysis and production agent work.',
      lineage: 'Nova 2 arrived at re:Invent in December 2025, after the Nova 1 line.',
      apiIds: [],
      ranking: '/highest-quality/',
      liveFilter: 'nova 2',
      sourceUrl: 'https://aws.amazon.com/nova/models',
    },
    {
      id: 'amazon-nova-2-lite',
      provider: 'amazon',
      name: 'Nova 2 Lite',
      tier: 'balanced',
      status: 'current',
      summary: 'The everyday Nova 2: fast and cost-effective, and stronger than the old flagship.',
      official: 'Nova 2 Lite, a fast, cost-effective reasoning model for most everyday tasks',
      officialSource: 'Amazon, “Nova” page',
      rating: { good: 3, cheap: 4, fast: 4 },
      bestFor: 'Most everyday tasks, including visual analysis and tool use.',
      lineage: 'Nova 2 Lite is the December 2025 model that Amazon says beats Nova Premier.',
      apiIds: ['amazon.nova-2-lite-v1:0'],
      ranking: '/fast-and-good/',
      liveFilter: 'nova 2 lite',
      sourceUrl: 'https://aws.amazon.com/nova',
    },
    {
      id: 'amazon-nova',
      provider: 'amazon',
      name: 'Nova',
      tier: 'balanced',
      status: 'legacy',
      summary: 'The first generation: Micro, Lite, Pro and Premier, still sold on Bedrock.',
      official:
        'Flagship model for demanding analysis, coding, and production agent workflows',
      officialSource: 'models.dev catalogue entry (Nova Pro)',
      rating: { good: 3, cheap: 4, fast: 3 },
      bestFor: 'Nothing new. Nova 2 replaces the line.',
      lineage:
        'Premier was the old flagship; Amazon now says Nova 2 Lite outperforms it. Micro and Lite cover the cheap end.',
      apiIds: ['amazon.nova-pro-v1:0', 'amazon.nova-lite-v1:0', 'amazon.nova-micro-v1:0'],
      ranking: '/',
      liveFilter: 'nova pro',
      sourceUrl: 'https://models.dev/models/amazon/nova-pro',
    },
    {
      id: 'amazon-sonic',
      provider: 'amazon',
      name: 'Sonic',
      tier: 'specialist',
      status: 'current',
      summary: 'The voice model: speech in, speech out, at conversational latency.',
      official:
        'Nova Sonic is a speech understanding and generation model that delivers natural, human-like conversational AI with low latency',
      officialSource: 'Amazon, “Nova pricing”',
      rating: { good: 3, cheap: 4, fast: 5 },
      bestFor: 'Voice assistants and live conversation.',
      lineage: 'Sonic joined the family with Nova 2, alongside Canvas for images and Reel for video.',
      apiIds: [],
      ranking: '/fastest/',
      sourceUrl: 'https://aws.amazon.com/nova/models',
    },
    {
      // No liveFilter: 'ergo' is not yet in the ranking dataset (it pre-dates the release);
      // add it when the data regenerates.
      id: 'amazon-ergo',
      provider: 'amazon',
      name: 'Ergo',
      tier: 'fast-cheap',
      status: 'current',
      summary:
        'Amazon’s first open-weights model: an agent and coding model you run on Bedrock or download and self-host.',
      official:
        'A fast, cost-effective frontier open-weights model for software engineering and agentic workflows.',
      officialSource: 'Amazon FMR, “Introducing Amazon Ergo”',
      rating: { good: 4, cheap: 4, fast: 5 },
      bestFor: 'Agentic coding and long multi-step tasks, self-hosted via SGLang or vLLM.',
      lineage:
        'Launched 1 December 2026 at re:Invent, a year after the Nova 2 line; press reads it as Nova’s successor.',
      apiIds: ['us.amazon.ergo-1.0', 'global.amazon.ergo-1.0'],
      ranking: '/fast-and-good/',
      sourceUrl: 'https://www.aboutamazon.com/amazon-ergo',
    },
  ],
  leaks: [],
};
