import { datasetMeta } from '../data';
import { COMPOSITE_NOTE, SOURCING } from '../content';
import DataSourceLinks from './DataSourceLinks';

/** Site footer, shared by every page: how the ranking data behind this site is sourced. */
export default function SiteFooter() {
  return (
    <footer className='footer'>
      <section className='sourcing' aria-label='How data is sourced'>
        <div className='footer__title muted'>How data is sourced</div>
        <ul className='sourcing__list'>
          {(Object.keys(SOURCING) as Array<keyof typeof SOURCING>).map((key) => {
            const { label, body } = SOURCING[key];
            return (
              <li key={key}>
                <p className='muted'>
                  <strong>{label}.</strong> {body}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <p className='muted'>
        {COMPOSITE_NOTE} Data:{' '}
        <DataSourceLinks />
        {datasetMeta.generatedAt &&
          ` · Generated ${datasetMeta.generatedAt.slice(0, 10)}`}
      </p>
    </footer>
  );
}
