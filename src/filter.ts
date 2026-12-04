import type { JoinedModel } from './types';

/** Lowercased search terms from raw input: split on whitespace, blanks dropped. */
export function queryTerms(query: string): string[] {
  return query.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

/** True when every term occurs in the haystack. The caller passes the haystack already
 *  lowercased, so several fields can be searched as one. */
export function containsAll(haystack: string, terms: readonly string[]): boolean {
  return terms.every((term) => haystack.includes(term));
}

/**
 * Filter predicate for the ranking table. Every whitespace-separated term must appear in the
 * model's name or maker, so "gpt sol" finds GPT-5.6 Sol without Upstage's Solar models. A
 * single-term query behaves exactly like a plain substring match.
 */
export function matchesModelQuery(
  model: Pick<JoinedModel, 'name' | 'creator'>,
  terms: readonly string[],
): boolean {
  return containsAll(`${model.name} ${model.creator ?? ''}`.toLowerCase(), terms);
}
