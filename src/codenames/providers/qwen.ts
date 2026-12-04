import type { ProviderEntry } from '../types';

/** Qwen tier words, verified against Alibaba Cloud's docs on 2026-11-23; the open Qwen 4
 *  generation added from the 4 December 2026 release. */
export const QWEN: ProviderEntry = {
  provider: {
    id: 'qwen',
    name: 'Alibaba',
    brand: 'Qwen',
    naming:
      'Qwen names read as qwen, the generation, then the tier: Max for quality, Plus as the balance of capability and cost, and Flash for low-cost, high-volume work. Open-weight models are named by size instead, such as Qwen3.8-27B or Qwen4-35B-A3B. An unsuffixed ID like qwen-plus is an alias that points at the latest dated snapshot.',
    sourceUrl: 'https://www.alibabacloud.com/help/en/model-studio/text-generation-model/',
    liveFilter: 'qwen',
  },
  codenames: [
    {
      id: 'qwen-max',
      provider: 'qwen',
      name: 'Max',
      tier: 'flagship',
      status: 'current',
      summary: 'The flagship API tier. Qwen4-Max is the first Qwen 4 model to ship.',
      official:
        'Prioritize quality: qwen4-max for tasks with higher reasoning and understanding requirements.',
      officialSource: 'Alibaba Cloud, “Text generation and visual understanding” docs',
      rating: { good: 4, cheap: 4, fast: 3 },
      bestFor: 'High-difficulty coding, complex reasoning and long-running tasks.',
      lineage: 'Succeeds Qwen3.8-Max. Qwen4-Max previewed on 11 November 2026.',
      apiIds: ['qwen4-max', 'qwen3.8-max'],
      ranking: '/highest-quality/',
      liveFilter: 'qwen max',
      sourceUrl: 'https://www.alibabacloud.com/help/en/model-studio/text-generation-model/',
    },
    {
      id: 'qwen-plus',
      provider: 'qwen',
      name: 'Plus',
      tier: 'balanced',
      status: 'current',
      summary: 'The hosted middle tier, and where Alibaba says to start.',
      official: 'Start here: qwen3.7-plus balances capability and cost.',
      officialSource: 'Alibaba Cloud, “Text generation and visual understanding” docs',
      rating: { good: 3, cheap: 4, fast: 4 },
      bestFor: 'Everyday coding, vision understanding, OCR, tool calling and GUI agents.',
      lineage: 'A Qwen 4 Plus was named on stage in September 2026 but has not been released.',
      apiIds: ['qwen3.7-plus', 'qwen3.6-plus'],
      ranking: '/',
      liveFilter: 'qwen plus',
      sourceUrl: 'https://www.alibabacloud.com/help/en/model-studio/text-generation-model/',
    },
    {
      id: 'qwen-flash',
      provider: 'qwen',
      name: 'Flash',
      tier: 'fast-cheap',
      status: 'current',
      summary: 'The low-latency, high-volume tier, and the cheapest way to run Qwen at scale.',
      official: 'Prioritize cost: qwen3.8-flash; verify that results meet your requirements.',
      officialSource: 'Alibaba Cloud, “Text generation and visual understanding” docs',
      rating: { good: 2, cheap: 5, fast: 5 },
      bestFor: 'Classification, summarization, task routing and lightweight agent calls.',
      lineage:
        'Qwen3.8-Flash-Next, released 28 August 2026, is an early look at the Qwen 4 Flash design.',
      apiIds: ['qwen3.8-flash', 'qwen3.7-flash'],
      ranking: '/fast-and-cheap/',
      liveFilter: 'qwen flash',
      sourceUrl: 'https://www.alibabacloud.com/help/en/model-studio/text-generation-model/',
    },
    {
      // No liveFilter: 'qwen4-35b-a3b' is not yet in the ranking dataset (it pre-dates
      // the release); add it when the data regenerates.
      id: 'qwen-4',
      provider: 'qwen',
      name: 'Qwen 4 (Open Weights)',
      tier: 'fast-cheap',
      status: 'current',
      summary:
        'The open Qwen 4 generation, named by size: Qwen4-35B-A3B is multimodal with a 1M context and runs on one GPU.',
      official:
        'a natively multimodal Mixture-of-Experts (MoE) model with ~35B main parameters and ~3.8B active parameters per token',
      officialSource: 'Qwen team, “Welcome Qwen 4” (Hugging Face)',
      rating: { good: 3, cheap: 5, fast: 4 },
      bestFor: 'On-device and self-hosted multimodal agents on a single 24 GB GPU.',
      lineage:
        'Qwen4-Max hit the API first, in November 2026; open weights followed on 4 December with Qwen4-35B-A3B, under Apache 2.0.',
      apiIds: ['qwen4-35b-a3b'],
      ranking: '/fast-and-cheap/',
      sourceUrl: 'https://huggingface.co/blog/qwen4',
    },
    {
      id: 'qwen-turbo',
      provider: 'qwen',
      name: 'Turbo',
      tier: 'fast-cheap',
      status: 'legacy',
      summary: 'The old budget tier name, since replaced by Flash. It is gone from Alibaba’s price list.',
      rating: { good: 2, cheap: 5, fast: 4 },
      bestFor: 'Nothing new. Use Flash.',
      lineage: 'Replaced by Flash.',
      apiIds: [],
      ranking: '/fast-and-cheap/',
      liveFilter: 'qwen turbo',
      sourceUrl: 'https://www.alibabacloud.com/help/en/model-studio/model-pricing',
    },
  ],
  leaks: [],
};
