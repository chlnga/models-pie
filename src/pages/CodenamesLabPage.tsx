import { useParams } from 'react-router-dom';
import { resolveSeo } from '../presets';
import { CODENAMES_PATH, CODENAMES_PAGE, codenamesLabPage } from '../codenames/seo';
import { PROVIDER_ENTRIES } from '../codenames';
import { useSeoMeta } from '../hooks/useSeoMeta';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import ScrollToTop from '../components/ScrollToTop';
import ProviderSection from '../components/codenames/ProviderSection';
import LeakedTable from '../components/codenames/LeakedTable';

/**
 * One lab's codenames at /codenames/<lab>/: how the lab names its models, a card per
 * codename, and the lab's leaked codenames. Split out of the hub so no single page has to
 * carry every lab at once.
 *
 * In production an unknown lab id is served the static 404 page, so the fallback below is
 * only reached where a server maps every path here (e.g. a dev server).
 */
export default function CodenamesLabPage() {
  const { provider: providerId } = useParams();
  const entry = PROVIDER_ENTRIES.find((e) => e.provider.id === providerId);
  // useSeoMeta needs a metadata object on every render to keep its hook order stable, so
  // an unknown lab (which renders the fallback below) borrows the hub's.
  const seo = resolveSeo(entry ? codenamesLabPage(entry) : CODENAMES_PAGE);
  useSeoMeta(seo);

  if (!entry) {
    return (
      <div className="app codenames-page">
        <SiteHeader />
        <main className="container codenames">
          <p className="codenames__empty" role="status">
            No lab page exists at this address. <a href={CODENAMES_PATH}>All codenames</a>
          </p>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="app codenames-page">
      <SiteHeader />
      <main className="container codenames">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href={CODENAMES_PATH}>← All codenames</a>
        </nav>

        <section className="preset-intro">
          <h1 className="preset-intro__title">{seo.h1}</h1>
          <p className="preset-intro__text">{seo.intro}</p>
        </section>

        <ProviderSection entry={entry} />

        <LeakedTable leaks={entry.leaks} />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </div>
  );
}
