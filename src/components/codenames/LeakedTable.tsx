import { providerOf } from '../../codenames';
import { LEAK_CONFIDENCE_LABELS, LEAK_STATUS_LABELS } from '../../codenames/types';
import type { LeakedCodename } from '../../codenames/types';
import SourceLinks from './SourceLinks';

interface LeakedTableProps {
  leaks: readonly LeakedCodename[];
}

/**
 * Pre-release and internal codenames. Kept apart from the public tiers above, so that nobody
 * mistakes a rumour for a product, with a confidence label on every row.
 */
export default function LeakedTable({ leaks }: LeakedTableProps) {
  if (leaks.length === 0) return null;

  return (
    <section className="codenames__section" aria-labelledby="leaks-title">
      <h2 id="leaks-title">Leaked and internal codenames</h2>
      <p className="muted">Reported pre-release names, not products</p>
      <div className="panel">
        <div className="table-wrap">
          <table className="table leaks__table">
            <thead>
              <tr>
                <th scope="col">Codename</th>
                <th scope="col">Lab</th>
                <th scope="col">Believed to be</th>
                <th scope="col">Status</th>
                <th scope="col">Confidence</th>
                <th scope="col">First seen</th>
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {leaks.map((leak) => (
                <tr key={leak.id} id={leak.id}>
                  <td data-label="Codename">
                    <strong>{leak.codename}</strong>
                  </td>
                  <td data-label="Lab">{providerOf(leak.provider).name}</td>
                  <td data-label="Believed to be">
                    <span className="leaks__belief">
                      {leak.became}
                      <span className="leaks__note">{leak.note}</span>
                    </span>
                  </td>
                  <td data-label="Status">{LEAK_STATUS_LABELS[leak.status]}</td>
                  <td data-label="Confidence">{LEAK_CONFIDENCE_LABELS[leak.confidence]}</td>
                  <td data-label="First seen">{leak.firstSeen}</td>
                  <td data-label="Source">
                    <SourceLinks urls={leak.sourceUrls} subject={leak.codename} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
