import { useEffect, useRef } from 'react';
import { EQUIVALENT_COLUMNS, equivalentsOf } from '../../codenames/lookup';
import { CODENAMES_PATH } from '../../codenames/seo';
import { PROVIDER_LOGOS } from '../../codenames/logos';
import type { ProviderEntry } from '../../codenames/types';

interface EquivalentsTableProps {
  entries: readonly ProviderEntry[];
}

/** True while more of the table can still be scrolled in from the right. */
const hasMoreRight = (wrap: HTMLDivElement): boolean =>
  wrap.scrollWidth - wrap.clientWidth - wrap.scrollLeft > 1;

/**
 * The at-a-glance answer to "what is OpenAI's Sonnet?": each lab's current tiers side by
 * side. Every name links to its card below.
 */
export default function EquivalentsTable({ entries }: EquivalentsTableProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  // Keeps data-overflow-right on the scroll wrap so the CSS shows the edge fade
  // only while tiers are waiting off-screen. Pure enhancement: no JS, no fade.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const update = () => wrap.toggleAttribute('data-overflow-right', hasMoreRight(wrap));
    update();
    wrap.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(wrap);
    return () => {
      wrap.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="codenames__section" aria-labelledby="equiv-title">
      <div className="panel equiv__panel">
        <div className="table-wrap equiv__wrap" ref={wrapRef}>
          <table className="table equiv__table">
            <thead>
              <tr>
                <th scope="col">Lab</th>
                {EQUIVALENT_COLUMNS.map(({ tier, label }) => (
                  <th key={tier} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => {
                const logo = PROVIDER_LOGOS[entry.provider.id];
                const { name, brand } = entry.provider;
                // The commonly recognised pairing: lab name plus brand, unless the brand
                // word is already in the name (DeepSeek, MiniMax, Mistral AI).
                const lab = name.toLowerCase().includes(brand.toLowerCase())
                  ? name
                  : `${name} (${brand})`;
                return (
                  <tr key={entry.provider.id}>
                    <th scope="row">
                      <a
                        className="equiv__lab"
                        href={`${CODENAMES_PATH}${entry.provider.id}/`}
                        aria-label={`${lab} codenames`}
                      >
                        {logo && (
                          <img
                            className={`equiv__logo${logo.invertInDark ? ' equiv__logo--invert' : ''}`}
                            src={logo.src}
                            alt=""
                            width={20}
                            height={20}
                          />
                        )}
                        {lab}
                      </a>
                    </th>
                    {EQUIVALENT_COLUMNS.map(({ tier }) => {
                    const matches = equivalentsOf(entry.codenames, tier);
                    return (
                      <td key={tier}>
                        {matches.length === 0 ? (
                          <span className="muted">
                            <span className="visually-hidden">none</span>
                            <span aria-hidden="true">—</span>
                          </span>
                        ) : (
                          matches.map((codename) => (
                            <a
                              key={codename.id}
                              // Full navigation to the lab page, so the browser's own
                              // anchor handling lands on the card — no SPA hash logic.
                              href={`${CODENAMES_PATH}${codename.provider}/#${codename.id}`}
                              className="equiv__link"
                            >
                              {codename.name}
                            </a>
                          ))
                        )}
                      </td>
                    );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
