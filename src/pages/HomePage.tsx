import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import WeightControls from "../components/WeightControls";
import WeightPie from "../components/WeightPie";
import PiePresets from "../components/PiePresets";
import PresetIntro from "../components/PresetIntro";
import ResultsTable from "../components/ResultsTable";
import ScrollToTop from "../components/ScrollToTop";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { joinedModels } from "../data";
import { rank } from "../scoring";
import { matchesModelQuery, queryTerms } from "../filter";
import { PRESETS, resolveSeo } from "../presets";
import type { Preset } from "../presets";
import { useSeoMeta } from "../hooks/useSeoMeta";
import type { QualityMetric, SpeedMetric, Weights } from "../types";

// useLayoutEffect fires synchronously before paint on the client; on the server
// it's a no-op but logs a warning. Use this shim so the FLIP animation stays
// flicker-free in the browser without polluting the prerender build log.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface HomePageProps {
  /** Active preset — drives the initial weight distribution, the visible
   *  intro copy, and the document <head> metadata. Defaults to the Balanced
   *  landing preset. Per-route callers pass their preset so the page loads
   *  preconfigured and SEO-tagged for that route. */
  preset?: Preset;
}

export default function HomePage({ preset = PRESETS[0] }: HomePageProps) {
  const initialWeights = preset.weights;
  const [weights, setWeights] = useState<Weights>(initialWeights);
  const [qualityMetric, setQualityMetric] = useState<QualityMetric>("overall");
  const [speedMetric, setSpeedMetric] = useState<SpeedMetric>("blend");
  const [query, setQuery] = useState("");

  // Deep links such as /?q=haiku (used by the codenames page) pre-fill the filter. Applied
  // in an effect rather than as initial state: the prerendered HTML was built without a
  // query, so an initial state read from the URL would make the first client render
  // disagree with it and React would report a hydration mismatch.
  const [searchParams] = useSearchParams();
  const deepLinkQuery = searchParams.get("q");
  useEffect(() => {
    if (deepLinkQuery) setQuery(deepLinkQuery);
  }, [deepLinkQuery]);

  // Sync <title> / meta / canonical / OG tags on client-side route changes.
  // At build time the prerender script bakes these into each route's HTML;
  // this covers navigations between preset chips where no page load occurs.
  useSeoMeta(resolveSeo(preset));

  const panelRef = useRef<HTMLDivElement>(null);
  const pieWrapRef = useRef<HTMLDivElement>(null);
  const prevRectRef = useRef<DOMRect | null>(null);
  const dockedRef = useRef(false);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    // Capture the pre-flip rect at the flip boundary — viewport-relative rects
    // go stale under scroll, so a mount-time value would throw the FLIP off.
    const update = () => {
      const shouldDock = panel.getBoundingClientRect().top < -100;
      if (shouldDock === dockedRef.current) return;
      const el = pieWrapRef.current;
      if (el) prevRectRef.current = el.getBoundingClientRect();
      dockedRef.current = shouldDock;
      setDocked(shouldDock);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const el = pieWrapRef.current;
    if (!el) return;
    el.style.transition = "none";
    el.style.transform = "";
    el.style.transformOrigin = "top left";
    const last = el.getBoundingClientRect();
    const first = prevRectRef.current;
    if (first) {
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width;
      const sy = first.height / last.height;
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      el.getBoundingClientRect();
      el.style.transition = "transform .34s cubic-bezier(.2,.7,.2,1)";
      el.style.transform = "";
    }
    prevRectRef.current = last;
  }, [docked]);

  const result = useMemo(
    () => rank(joinedModels, { ...weights, qualityMetric, speedMetric }),
    [weights, qualityMetric, speedMetric],
  );

  const filtered = useMemo(() => {
    const terms = queryTerms(query);
    if (terms.length === 0) return result.ranked;
    return result.ranked.filter((m) => matchesModelQuery(m, terms));
  }, [result, query]);

  return (
    <div className="app">
      <SiteHeader />

      <main className="container">
        <PresetIntro seo={preset.seo} />
        <div ref={panelRef}>
          <WeightControls>
            <div
              ref={pieWrapRef}
              className={`pie-wrap${docked ? " is-docked" : ""}`}
            >
              <WeightPie weights={weights} onWeightsChange={setWeights} />
              <PiePresets weights={weights} />
            </div>
          </WeightControls>
        </div>
        <ResultsTable
          ranked={filtered}
          visibleCount={filtered.length}
          totalCount={result.totalConsidered}
          eligibleCount={result.eligibleCount}
          qualityMetric={qualityMetric}
          speedMetric={speedMetric}
          weights={weights}
          query={query}
          onQueryChange={setQuery}
          onQualityChange={setQualityMetric}
          onSpeedChange={setSpeedMetric}
        />
      </main>

      <SiteFooter />

      <ScrollToTop />
    </div>
  );
}
