/**
 * The codenames page content, one module per lab.
 *
 * Updating this content? Read README.md in this folder first: it records how every fact was
 * sourced and the traps that cost time the first time round.
 */

import { joinedModels } from '../data';
import { AMAZON } from './providers/amazon';
import { ANTHROPIC } from './providers/anthropic';
import { DEEPSEEK } from './providers/deepseek';
import { GOOGLE } from './providers/google';
import { INCLUSIONAI } from './providers/inclusionai';
import { META } from './providers/meta';
import { MICROSOFT } from './providers/microsoft';
import { MINIMAX } from './providers/minimax';
import { MISTRAL } from './providers/mistral';
import { MOONSHOT } from './providers/moonshot';
import { NVIDIA } from './providers/nvidia';
import { OPENAI } from './providers/openai';
import { QWEN } from './providers/qwen';
import { TENCENT } from './providers/tencent';
import { XAI } from './providers/xai';
import { XIAOMI } from './providers/xiaomi';
import { ZAI } from './providers/zai';
import { LIVE_RANKING, liveLink } from './lookup';
import type { RankingLink } from './lookup';
import { rank } from '../scoring';
import type { JoinedModel } from '../types';
import type { Codename, Provider, ProviderEntry, ProviderId } from './types';

/** Every lab on the page, in display order. Add a lab by adding a module under providers/. */
export const PROVIDER_ENTRIES: readonly ProviderEntry[] = [
  ANTHROPIC,
  OPENAI,
  GOOGLE,
  META,
  XAI,
  DEEPSEEK,
  MISTRAL,
  QWEN,
  ZAI,
  MOONSHOT,
  TENCENT,
  MINIMAX,
  XIAOMI,
  INCLUSIONAI,
  MICROSOFT,
  AMAZON,
  NVIDIA,
];

export const PROVIDERS: readonly Provider[] = PROVIDER_ENTRIES.map((e) => e.provider);

export const CODENAMES: readonly Codename[] = PROVIDER_ENTRIES.flatMap((e) => e.codenames);

/** What the ranking tool actually lists in the view that "today's models" links open. The
 *  ranking leaves out models without price or speed data. Computed once; every card asks. */
const LISTED_MODELS: readonly JoinedModel[] = rank(joinedModels, LIVE_RANKING).ranked;

/** The lab a codename belongs to. Throws on an unknown id: that is a content mistake, not a
 *  runtime condition. */
export function providerOf(id: ProviderId): Provider {
  const provider = PROVIDERS.find((p) => p.id === id);
  if (!provider) throw new Error(`[codenames] no lab is registered with id "${id}"`);
  return provider;
}

/** `liveLink` bound to this build's model data, for components to call directly. */
export function codenameLiveLink(codename: Codename): RankingLink {
  return liveLink(codename, providerOf(codename.provider), LISTED_MODELS);
}
