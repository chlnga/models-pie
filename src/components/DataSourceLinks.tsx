import { datasetMeta } from '../data';
import ProviderLink from './ProviderLink';

/** The three data providers as "quality · pricing · speed", each linked to its source. Both
 *  the header and the footer print this run of links. */
export default function DataSourceLinks() {
  return (
    <>
      <ProviderLink name={datasetMeta.qualityProvider} url={datasetMeta.canonicalUrl} />
      {' · '}
      <ProviderLink
        name={datasetMeta.pricingProvider}
        url={datasetMeta.pricingProviderUrl}
      />
      {datasetMeta.speedProviderUrl ? (
        <>
          {' · '}
          <ProviderLink
            name={datasetMeta.speedProvider}
            url={datasetMeta.speedProviderUrl}
          />
        </>
      ) : null}
    </>
  );
}
