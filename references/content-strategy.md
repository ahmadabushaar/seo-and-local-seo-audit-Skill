# Content strategy — keyword research, topic clusters, briefs, competitor gaps

On-page mechanics (`onpage-seo.md`) make an existing page rank for its target; content
*strategy* decides **which pages should exist and what each must cover** to own a topic.
This is the ceiling on how much organic (and AI-cited) traffic a site can earn. It's
also where most local-service sites under-invest.

## 1. Keyword & query research (find the demand)

You usually won't have a paid keyword tool in-repo, so combine what's free + the
project's own data:

- **Seed from the business** — every service, product, and the cities served become seed
  terms ("wallbox installation", "elektriker notdienst", "+ Musterstadt / Nachbarstadt…").
- **Group seeds into a small taxonomy** so you cover the whole demand, not one type:
  **Money** (high-intent hire terms: `Elektriker Musterstadt`, `Elektroinstallation NRW`) ·
  **Service** (`Wallbox Installation`, `Zählerschrank tauschen`) · **Location**
  (service + each city/Stadtteil) · **Problem** (the symptom searches: `Sicherung fliegt
  ständig`, `Steckdose ohne Strom`) · **Question** (`Was kostet ein Elektriker pro Stunde`).
  Money/Location terms get service+city pages; Problem/Question terms get answer-first
  guide/FAQ content (and feed GEO citability — `geo-aeo.md`).
- **Mine real queries** — **Search Console → Performance** (`search-console.md`) shows
  the exact queries already bringing impressions, and the ones you *almost* rank for
  (positions 5–20) — the cheapest wins. Google **autocomplete**, **"People also ask"**,
  and **"Related searches"** reveal the real phrasing and sub-questions.
- **Classify by intent** (`ranking-factors.md`): informational / commercial /
  transactional-local. Intent dictates the page *type* — a guide for "how to", a
  service+location page for "elektriker musterstadt". Mapping a keyword to the wrong page
  type is why pages fail.
- **Prioritize** by *business value × realistic winnability* (relevance to what you sell,
  search demand, and how strong the current competitors are) — not raw volume. A
  low-volume "wallbox installation musterstadt" beats a high-volume "what is electricity".

## 2. Topic clusters (pillar + supporting) — built for AI fan-out

Modern ranking and AI answer engines reward **topical authority**, and Google's AI
fans one query out into many related ones (`geo-aeo.md`). So structure content as
**clusters**:

- A **pillar page** broadly covers a core topic ("Wallbox Installation").
- **Cluster pages** each answer a specific sub-question/intent ("Wallbox cost", "Wallbox
  förderung", "Wallbox installation Musterstadt", "11kW vs 22kW").
- **Interlink** them: every cluster page links up to the pillar and to siblings with
  descriptive anchors; the pillar links down to each. This concentrates relevance and
  lets the site be retrieved for the whole fan-out, not one keyword.

Plan the cluster by listing the 5–10 questions a searcher (and the AI) would ask around
the pillar, and ensure one section or page answers each.

## 3. Content briefs (so each page actually wins)

Before writing/fixing a page, define:
- **Target query + intent**, and the page type that matches it.
- **Primary keyword + natural variants** (synonyms, the words customers use) — for
  meaning, not density.
- **The sub-questions to answer** (from PAA / fan-out) as the H2 outline.
- **What competitors cover that you must match or beat** (gap analysis, below).
- **Required E-E-A-T/proof**: first-hand specifics, photos of real work, credentials,
  sourced stats, local detail.
- **The single clear next action** (CTA) the page drives toward.

## 4. Competitor gap analysis

For a target query, look at who currently ranks / gets cited and ask:
- **Coverage gap** — what subtopics/questions do they answer that the site doesn't?
- **Format gap** — do they have comparison tables, FAQs, calculators, photos, video that
  make them more useful/extractable?
- **Authority gap** — more reviews, credentials, citations, original data?
- **Intent fit** — does a competitor have a dedicated page for the exact query while the
  site only mentions it in passing? (Common local miss: no dedicated "service + city"
  page.)

Turn each gap into a concrete content task. The goal isn't to copy — it's to be the
**more complete, more trustworthy, more specific** answer.

## 5. Quality bar (so it ranks *and* gets cited, and survives "helpful content")

- **Originality & first-hand experience** — the antidote to "scaled content" demotion.
  Real projects, real numbers, real local knowledge. The most powerful vehicle for this is a
  **proof-of-experience story**: a project write-up / **Vorher–Nachher** (before–after with real
  photos) / **Kundenstory** / problem→solution case study ("Wie wir eine 40 Jahre alte
  Elektroinstallation in <Stadt> modernisiert haben"). These simultaneously demonstrate E-E-A-T
  *Experience* (`ranking-factors.md`), give AI engines something concrete and quotable to cite
  (`geo-aeo.md`), and earn local relevance — far more than a generic service description. Use only
  real projects and real photos; never fabricate a case study.
- **Answer-first, well-structured** — direct answers, question headings, tables, lists
  (doubles as GEO citability — `geo-aeo.md`).
- **Genuinely useful depth, not padding** — cover what the searcher needs, then stop.
- **Freshness** — keep important pages updated; show the date.
- **One page per intent** — don't split one intent across thin pages or merge several
  intents into one muddled page. And never mass-produce near-duplicate city pages
  (doorway-page risk — `local-seo.md`); each must offer distinct, real value.

## How this plugs into the workflow

During **Discover/Audit**, map existing pages to target queries and intents and find the
gaps (missing pages, thin pages, wrong-intent pages, missing clusters). In **Prioritize**,
content gaps are usually the "ceiling" items — slower than meta fixes but the difference
between ranking #5 and #1. In **Fix**, build the briefs and the cluster/internal-link
structure; write or upgrade the pages to the quality bar above. Flag genuinely large
content production (many new pages) for the user to confirm before mass-generating.
