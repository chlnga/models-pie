import { resolveSeo } from "../presets";
import { CODENAMES_PAGE } from "../codenames/seo";
import { PROVIDER_ENTRIES } from "../codenames";
import { useSeoMeta } from "../hooks/useSeoMeta";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ScrollToTop from "../components/ScrollToTop";
import EquivalentsTable from "../components/codenames/EquivalentsTable";
import HowWeRate from "../components/codenames/HowWeRate";

/**
 * The model codename hub (/codenames/): the cross-lab equivalents table, whose lab cells
 * link to each lab's page, and the rating rubric. Each lab's cards and leaked codenames
 * live on its own page at /codenames/<lab>/, so no page has to carry all seventeen labs
 * at once.
 */
export default function CodenamesPage() {
  const seo = resolveSeo(CODENAMES_PAGE);

  // At build time the prerender script bakes these tags into the static HTML; this covers
  // client-side navigations to this page, where no full page load occurs.
  useSeoMeta(seo);

  return (
    <div className="app codenames-page">
      <SiteHeader />
      <main className="container codenames">
        <section className="preset-intro">
          <h1 className="preset-intro__title">{seo.h1}</h1>
          <p className="preset-intro__text">{seo.intro}</p>
        </section>

        <EquivalentsTable entries={PROVIDER_ENTRIES} />

        <HowWeRate />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </div>
  );
}
