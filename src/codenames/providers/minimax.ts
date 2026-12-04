import type { ProviderEntry } from '../types';

/** MiniMax naming, verified against MiniMax's docs and the models.dev catalogue on
 *  2026-11-25; M4 added from MiniMax's 3 December 2026 announcement. */
export const MINIMAX: ProviderEntry = {
  provider: {
    id: 'minimax',
    name: 'MiniMax',
    brand: 'MiniMax',
    naming:
      'The M line is numbered by generation and point release: M2, M2.5, M2.7, M3, M3.1. Two words change what you get: Flash is the low-cost tier, and Highspeed is a faster way of serving the same model at a higher price. The names got harder to read when the cheap tier became the flagship, as M3.1 Flash did; M4, from December 2026, is a plain numbered flagship again.',
    sourceUrl: 'https://platform.minimax.io/docs/guides/text-generation',
    liveFilter: 'minimax',
  },
  codenames: [
    {
      // No liveFilter: 'MiniMax-M4' is not yet in the ranking dataset (it pre-dates the
      // release); add it when the data regenerates.
      id: 'minimax-m4',
      provider: 'minimax',
      name: 'M4',
      tier: 'flagship',
      status: 'current',
      summary:
        'The new flagship: a natively multimodal 2.74T-parameter MoE with a 1M context, top of the open-weight field.',
      official:
        'Natively multimodal with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window, it is the most intelligent model we have ever trained',
      officialSource: 'MiniMax, “MiniMax M4” announcement, 3 December 2026',
      rating: { good: 4, cheap: 4, fast: 4 },
      bestFor: 'Multimodal agents and long-context coding on Chinese chips or the API.',
      lineage:
        'Announced 3 December 2026 and takes the flagship spot from M3.1 Flash. Open weights promised to follow.',
      apiIds: ['MiniMax-M4'],
      ranking: '/highest-quality/',
      sourceUrl: 'https://www.minimax.io/blog/m4',
    },
    {
      id: 'minimax-m3-1-flash',
      provider: 'minimax',
      name: 'M3.1 Flash',
      tier: 'premium',
      status: 'current',
      summary:
        'The cheapest and newest M-series model until M4 took the top spot; still the value pick.',
      official:
        'MiniMax-M3.1-Flash is the latest M-series language model for agentic reasoning, tool use, coding, and long-context tasks, and it supports tuning thinking depth',
      officialSource: 'MiniMax, “Model Invocation” docs',
      rating: { good: 4, cheap: 5, fast: 4 },
      bestFor: 'Agentic reasoning, tool use, coding and long-context tasks.',
      lineage: 'M3.1 Flash arrived on 19 October 2026 and takes over from the M2 line.',
      apiIds: ['MiniMax-M3.1-Flash'],
      ranking: '/best-value/',
      liveFilter: 'm3.1',
      sourceUrl: 'https://platform.minimax.io/docs/guides/text-generation',
    },
    {
      id: 'minimax-m3',
      provider: 'minimax',
      name: 'M3',
      tier: 'premium',
      status: 'current',
      summary: 'The generation before M3.1: multimodal, long-context, built for agent planning.',
      official:
        'MiniMax multimodal model for long-context coding, perception, and agent planning',
      officialSource: 'models.dev catalogue entry',
      rating: { good: 3, cheap: 5, fast: 3 },
      bestFor: 'Long-context coding and agent planning with perception.',
      lineage: 'M3 is from June 2026; M3.1 Flash followed it in October.',
      apiIds: ['MiniMax-M3'],
      ranking: '/',
      liveFilter: 'minimax m3',
      sourceUrl: 'https://models.dev/models/minimax/MiniMax-M3',
    },
    {
      id: 'minimax-m2-7',
      provider: 'minimax',
      name: 'M2.7',
      tier: 'balanced',
      status: 'legacy',
      summary: 'The M2-generation flagship for coding agents. It is being retired and served by M3.1 Flash.',
      official: 'Open MiniMax flagship for coding agents, office automation, and complex environments',
      officialSource: 'models.dev catalogue entry',
      rating: { good: 3, cheap: 5, fast: 3 },
      bestFor: 'Nothing new. M3.1 Flash replaces it.',
      lineage:
        'MiniMax retired the M2.5 and M2.7 names in November 2026; existing names are served by M3.1 Flash.',
      apiIds: ['MiniMax-M2.7', 'MiniMax-M2.5', 'MiniMax-M2'],
      ranking: '/',
      sourceUrl: 'https://models.dev/models/minimax/MiniMax-M2.7',
    },
    {
      id: 'minimax-highspeed',
      provider: 'minimax',
      name: 'Highspeed',
      tier: 'balanced',
      status: 'current',
      summary: 'A serving option, not a different model: the same M-series model answered faster, at a higher price.',
      official: 'High-speed MiniMax model for low-latency coding and agent workflows',
      officialSource: 'models.dev catalogue entry',
      rating: { good: 3, cheap: 4, fast: 5 },
      bestFor: 'Interactive coding plans and agent loops that cannot wait.',
      apiIds: ['MiniMax-M2.7-highspeed', 'MiniMax-M2.5-highspeed'],
      ranking: '/fastest/',
      liveFilter: 'minimax highspeed',
      sourceUrl: 'https://models.dev/models/minimax/MiniMax-M2.7-highspeed',
    },
  ],
  leaks: [],
};
