import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CodenamesPage from "./pages/CodenamesPage";
import CodenamesLabPage from "./pages/CodenamesLabPage";
import { PRESETS } from "./presets";
import { CODENAMES_PATH } from "./codenames/seo";
import { STANDALONE_PAGES } from "./standalonePages";

/**
 * Canonical route table. Rendered identically on the client (inside
 * BrowserRouter in main.tsx) and at build time (inside StaticRouter in
 * scripts/prerender.mjs). One route per preset — derived from the same
 * PRESETS array that drives the preset chips, so the two stay in sync.
 *
 * Adding a preset = add an entry to src/presets.ts. The route table and the
 * prerender output (which iterates ROUTE_PATHS) update automatically.
 *
 * Adding any other page = add it to src/standalonePages.ts (path + SEO
 * metadata) and give it a <Route> below. ROUTE_PATHS picks it up from that
 * registry, so it is prerendered and listed in the sitemap automatically.
 */
export const ROUTE_PATHS: readonly string[] = [
  ...PRESETS.map((p) => p.path),
  ...STANDALONE_PAGES.map((p) => p.path),
];

export function AppRoutes() {
  return (
    <Routes>
      {PRESETS.map((p) => (
        <Route
          key={p.path}
          path={p.path}
          element={
            // `key` mirrors `path` so navigating between sibling routes that
            // render <HomePage> forces React to remount, re-running the
            // useState initializer with the new preset's weights. Without it,
            // React would preserve the prior route's weights state.
            <HomePage key={p.path} preset={p} />
          }
        />
      ))}
      <Route path={CODENAMES_PATH} element={<CodenamesPage />} />
      {/* One page per lab; the param must be a registered provider id, else the page
          redirects to the hub. Prerender bakes every id from the same registry. */}
      <Route path={`${CODENAMES_PATH}:provider`} element={<CodenamesLabPage />} />
    </Routes>
  );
}
