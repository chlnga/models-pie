import type { ProviderId } from './types';

/**
 * Each lab's brand mark, self-hosted in public/logos/ so nothing hotlinks at runtime.
 *
 * Two kinds:
 * - Single-color marks (Simple Icons, CC0 icon code) carry `invertInDark`: their native
 *   fill is near-black, which would vanish on the dark surface, so the dark scheme flips
 *   them with a CSS filter.
 * - The rest are multicolor marks (the lab's own favicon or touch icon) that render
 *   unchanged in both schemes.
 *
 * A lab without an entry here simply renders without a mark, so adding a lab can never
 * produce a broken image. Sources: simpleicons.org; otherwise each lab's own
 * apple-touch-icon (InclusionAI: its GitHub avatar).
 */
export interface ProviderLogo {
  src: string;
  invertInDark?: boolean;
}

export const PROVIDER_LOGOS: Partial<Record<ProviderId, ProviderLogo>> = {
  anthropic: { src: '/logos/anthropic.svg', invertInDark: true },
  openai: { src: '/logos/openai.png' },
  google: { src: '/logos/google.svg' },
  meta: { src: '/logos/meta.svg' },
  xai: { src: '/logos/xai.png' },
  deepseek: { src: '/logos/deepseek.svg' },
  mistral: { src: '/logos/mistral.svg' },
  qwen: { src: '/logos/qwen.svg' },
  zai: { src: '/logos/zai.svg', invertInDark: true },
  moonshot: { src: '/logos/moonshot.svg', invertInDark: true },
  tencent: { src: '/logos/tencent.png' },
  minimax: { src: '/logos/minimax.svg' },
  xiaomi: { src: '/logos/xiaomi.svg' },
  inclusionai: { src: '/logos/inclusionai.jpg' },
  microsoft: { src: '/logos/microsoft.svg' },
  amazon: { src: '/logos/amazon.png' },
  nvidia: { src: '/logos/nvidia.svg' },
};
