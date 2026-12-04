# The codenames page: how to update it

This folder holds the content of `/codenames/`, the reference page that explains what each
lab's model names mean (Haiku, Sol, GLM-4.5, Nemotron Ultra…) and links each one into the
ranking tool. It is also the site's marketing page, so the two things that matter are that
**every claim is sourced** and that **the page stays fast to read**.

If you are adding a lab or a codename, read "How the information is sourced" and "Traps we
hit" first. They are what the first build cost.

## Where things live

| File | What it holds |
| --- | --- |
| `types.ts` | The shapes (`Codename`, `LeakedCodename`, `Provider`), the tier and status labels, and `RATING_RUBRIC` |
| `providers/<lab>.ts` | One file per lab: its naming rule, its codenames, its leaked codenames |
| `index.ts` | The display order of the labs, and helpers the page components use |
| `lookup.ts` | Pure functions: the links into the ranking tool and models.dev, the equivalents table's data |
| `modelsDevPaths.ts` | Which model IDs models.dev has a page for, and the path of that page |
| `seo.ts` | The hub's and every lab page's path, title, description, `<h1>` and intro |
| `../../components/codenames/` | The pages' components (cards, tables, lab index) |
| `../../pages/CodenamesPage.tsx` | The hub: equivalents table, lab index, leaks, rubric |
| `../../pages/CodenamesLabPage.tsx` | One lab's page: its naming rule, cards and leaks |

The guide is split so no page carries every lab at once:

- **`/codenames/`** is the hub. It holds the cross-lab equivalents table, an index that
  links each lab's page, the leaked codenames across labs, and the rating rubric.
- **`/codenames/<lab>/`** holds one lab's section: its naming rule and source, a card per
  codename, that lab's leaks, and its live-ranking link. `provider.id` is the URL slug.
  An unknown lab id redirects to the hub.

All of it renders at build time (see `scripts/prerender.mjs`), so everything must be in
the HTML without JavaScript. The lab pages register themselves in
`src/standalonePages.ts` via `codenames/seo.ts`, which is also what makes the prerender
and the sitemap pick them up. Navigation is plain `<a>` and full page loads — the router
only matches the URL when hydrating; no link uses client-side routing. Equivalents-table
links jump straight to a card with a plain
`href="/codenames/<lab>/#<codename-id>"`, relying on the browser's native anchor
handling. Lab marks are self-hosted in `public/logos/` (Simple Icons + each lab's own
icon) and registered in `codenames/logos.ts`; a lab without a mark renders without one
rather than broken.

## How the information is sourced

The page is only worth something if a reader can check it. The rules used in the first build:

1. **The lab's own words beat everything.** Each card can carry one quote (`official`) with
   the page it came from (`officialSource`) and the URL of that page (`sourceUrl`).
   `sourceUrl` must be the page the quoted words are actually on. Verify by fetching the page
   and searching for the sentence before you cite it.
2. **models.dev's catalogue is the second source.** `https://models.dev/api.json` is a
   published catalogue of model IDs, names, descriptions, prices and release dates. Where a
   lab publishes no wording of its own, a card may quote the catalogue, and then it must say
   so: `officialSource: 'models.dev catalogue entry'`.
3. **Model IDs are the lab's own identifiers**, as they appear in its API or repository
   (`claude-fable-5-2`, `amazon.nova-2-lite-v1:0`, `Ring-2.5-1T`). If you cannot verify an ID,
   leave `apiIds` empty rather than guessing a display name in its place.
4. **Nothing is invented.** If a fact cannot be found, write "not found" in the research notes
   and leave the field out. A card without a quote is fine; a card with a wrong one is not.
5. **Prices are not shown on the page** — they date within days. A price band only feeds the
   ratings, and any price you rely on should carry the date you saw it. (The first build kept
   a per-lab "last checked" date in each `providers/*.ts` header comment. Keep that habit.)
6. **Secondary sources** (news, guides) are for dates, lineage and context. Cite them when a
   claim rests on them; never let them override a lab's own documentation.
7. **Leaked or internal codenames** need a credible source and a confidence label:
   `vendor-confirmed`, `widely-reported` (two or more independent credible sources) or
   `single-source`. A rumour with no source is left out entirely.

## Fields of a codename

```ts
{
  id: 'anthropic-haiku',      // stable anchor: <lab>-<slug>. Deep links use it; never rename lightly.
  provider: 'anthropic',       // must match the provider id in this lab's file
  name: 'Haiku',               // the codename as the lab uses it
  tier: 'fast-cheap',          // flagship | premium | balanced | fast-cheap | specialist | open-weights
  status: 'current',           // current | superseded (displaced by a newer model in the same role) | legacy
  access: '…',                 // optional: who may use it, when it is restricted
  summary: '…',                // one sentence, in our words: what the name means
  official: '…',               // optional: the vendor's own description, quoted
  officialSource: '…',         // where the quote is from
  rating: { good: 3, cheap: 5, fast: 5 },
  bestFor: '…',                // what it is for
  lineage: '…',                // what it replaced, or what it maps to in older naming
  apiIds: ['claude-haiku-5-5'],
  ranking: '/fast-and-cheap/', // the Models Pie preset "models like this" open
  liveFilter: 'haiku',         // optional: the search term for "today's models"
  sourceUrl: '…',              // the page this card's facts are on
}
```

Leaks use `sourceUrls` (a list) instead of `sourceUrl`, and add `became`, `status`,
`confidence`, `firstSeen` and `note`.

## The ratings

1–5 on `good`, `cheap` and `fast`, on a scale shared by every lab, per `RATING_RUBRIC` in
`types.ts`. They are an editorial read of the lab's own positioning and price band — not
benchmarks, and the page says so. Two things to keep them honest:

- Rate against the whole market. A lab's own top model is not automatically a 5: Microsoft's
  flagship gets 4, the same band as the other labs' flagships that are not frontier-class.
- "Cheap" follows the price band (blended 8:1 input to output per million tokens), and
  open-weight models score 5 because the weights are free.

## Linking to models.dev

`modelsDevPaths.ts` maps each model ID to the page models.dev gives it. An ID absent from the
map renders as plain text, which is what you want when models.dev has no page.

**Never build a models.dev URL by hand.** The page path is the model's *canonical* ID, which
often differs from the lab's own ID:

| The lab's ID | models.dev pages it as |
| --- | --- |
| `amazon.nova-2-lite-v1:0` | `amazon/nova-2-lite` |
| `glm-5.3` (Z.AI) | `zhipuai/glm-5.3` |
| `glm-5.3-flashx` | `zhipuai/glm-5.3-flash` (the FlashX page is Flash's) |
| `kimi-k3.1-pro-highspeed` | `moonshotai/kimi-k3.1-pro` (Highspeed pages under its base) |

To add an ID: look up the model in `api.json` and use its `canonical_model_id`. To check a
page really exists, fetch it and compare the model name's occurrences against a made-up URL:
models.dev answers every address, so a status code proves nothing.

## Linking to the ranking tool

- `ranking` is the Models Pie preset that best matches the codename's positioning ("models
  like this one").
- `liveFilter` is the search term for "today's X models, ranked". It must match a model's
  name or maker in the ranking data (`src/compiled-data.json`). Several words are ANDed, so
  `gpt sol` finds GPT-5.6 Sol without Upstage's Solar models. Leave it off when a word is not
  distinctive.
- If no listed model matches `liveFilter`, the link falls back to the lab's models
  automatically (`lookup.ts`), so a link never lands on an empty table. Check with the local
  data before assuming a term works.

## Adding a lab or a codename

1. Add `providers/<lab>.ts` following an existing file's shape.
2. Add the lab to the `ProviderId` union in `types.ts` and to `PROVIDER_ENTRIES` in
   `index.ts` (that list sets the display order).
3. Add each model ID's `canonical_model_id` to `modelsDevPaths.ts`, if models.dev has one.
4. Run `npm run typecheck` and `npm run build`, then look at `dist/codenames/<lab>/index.html`:
   the new cards on that lab's page, the lab's row in the hub's equivalents table, and the
   lab's entry in the hub index.

Keep one card per name a reader might look up. Serving tiers that change only speed
("Highspeed", "UltraSpeed", "Fast", "FlashX") deserve their own card, because the name is the
confusing part.

## Traps we hit

- **Labs named by job hide their flagship.** Microsoft's MAI (Thinking, Code, Cyber…) and
  InclusionAI's Ling / Ring / Ming organise by kind, so the top of each line only shows if you
  also give the size dimension its own card (MAI Thinking 1, Ling 1T). Most other labs use
  size words or numbers, where the flagship is obvious.
- **Field names are easy to confuse:** `sourceUrl` (one citation) on codenames,
  `sourceUrls` (a list) on leaks. The compiler will catch it, but only after the fact.
- **A tier word can be a serving tier, not a model.** Before you file "Grok Fast" or
  "MiMo UltraSpeed" as a tier, check that it is not the same model served faster.
- **Names shift meaning between generations.** "Sol" was OpenAI's flagship in GPT-5.6 and is
  the second tier from GPT-6 on. Put that in `lineage` or the summary.
- **Do not hardcode prices.** They date within days; the ranking tool is where live numbers
  live.
- **Hydration:** the page is prerendered and then hydrated, so the first client render must
  match the build output. Anything that reads the URL must run in an effect.

## Verifying a change

There is no test suite. The checks that matter:

1. `npm run typecheck` and `npm run build` must pass (strict TypeScript: unused imports fail).
2. Look at `dist/codenames/index.html`: one `<h1>`, a `<h2>` per section, and every lab in
   the index. Then `dist/codenames/<lab>/index.html`: the lab's `<h1>`, an `<h2>` per lab
   title, an `<h3>` per card, and every card present without JavaScript.
3. Click through the links you touched: the citation, the "models like X" preset link, and
   the "today's models" link (which must land on models, not an empty table).
4. The ranking pages must be unchanged apart from anything you meant to touch. The prerendered
   home page is the reference: `git diff` on `src/pages/HomePage.tsx` and a build of `dist/`
   will show it.

## House rules in this repo

- Do not commit. The user commits.
- Clean up: no `.tmp/` folders or scratch files left behind.
- Build failures stop work: report what failed and ask before fixing, even when the fix is
  one line.
