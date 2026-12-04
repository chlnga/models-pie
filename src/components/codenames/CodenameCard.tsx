import { codenameLiveLink } from '../../codenames';
import { modelsDevHref, presetFor } from '../../codenames/lookup';
import type { Codename } from '../../codenames/types';
import RatingBars from './RatingBars';

interface CodenameCardProps {
  codename: Codename;
}

/** One codename: what it means, how we rate it, and the links into the ranking tool. The
 *  vendor quote's citation is the card's link to its source. */
export default function CodenameCard({ codename }: CodenameCardProps) {
  const ranking = presetFor(codename.ranking);
  const live = codenameLiveLink(codename);
  // Suffixes such as "-mini" read better with "with" than "like".
  const rankLabel = codename.name.startsWith('-')
    ? `Rank models with ${codename.name}`
    : `Rank models like ${codename.name}`;

  return (
    <article className="card" aria-labelledby={codename.id}>
      <h3 id={codename.id} className="card__title">
        {codename.name}
      </h3>

      {codename.official ? (
        <blockquote className="card__quote">
          <p>“{codename.official}”</p>
          {codename.officialSource && (
            <footer>
              —{' '}
              <a href={codename.sourceUrl} target="_blank" rel="noreferrer noopener">
                {codename.officialSource}
              </a>
            </footer>
          )}
        </blockquote>
      ) : (
        // Retired tiers that the vendor no longer describes have no quote to cite, so the
        // card links its source on its own.
        <p className="card__source">
          <a href={codename.sourceUrl} target="_blank" rel="noreferrer noopener">
            Source
          </a>
        </p>
      )}

      <p className="card__summary">{codename.summary}</p>

      <RatingBars rating={codename.rating} name={codename.name} />

      <dl className="card__facts">
        <Fact term="Best for" value={codename.bestFor} />
        {codename.access && <Fact term="Access" value={codename.access} />}
        {codename.lineage && <Fact term="Lineage" value={codename.lineage} />}
        {codename.apiIds.length > 0 && (
          <div>
            <dt>Model IDs</dt>
            <dd className="card__ids">
              {codename.apiIds.map((id) => {
                // An ID links only when models.dev has a page for it; the rest stay as plain text.
                const href = modelsDevHref(id);
                return href ? (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${id} on models.dev`}
                  >
                    <code>{id}</code>
                  </a>
                ) : (
                  <code key={id}>{id}</code>
                );
              })}
            </dd>
          </div>
        )}
      </dl>

      <div className="card__links">
        <a href={ranking.path} className="card__cta">
          {rankLabel} <span aria-hidden="true">→</span>
        </a>
        <span className="muted">in {ranking.label}</span>
        <a href={live.href} className="card__live">
          {live.label}
        </a>
      </div>
    </article>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt>{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}
