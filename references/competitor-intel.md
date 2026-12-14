# Market & competitor intelligence — look outward before you touch the site

This is the Phase 0 reference: the **outward scan** you run *before* auditing or fixing the
codebase. The reason is simple — you can make a technically perfect site and still lose, because
ranking is **relative**. #1 isn't an absolute standard you reach by fixing tags; it's "more
relevant + more trusted than whoever currently holds the spot for this query in this place." So
first find out who that is, why they win, and where the gap is. Then aim the audit and fixes at
the gap instead of optimizing in a vacuum.

Keep it honest about tooling: most of this is doable by **looking** (search the queries, read the
results) or with free tools (Search Console, Google autocomplete, Maps). A few signals (exact
backlink counts, traffic estimates) need a paid tool (Ahrefs/Semrush) — when you don't have one,
say what you're inferring vs. measuring rather than guessing a number.

## When to read this
Read at the start of any "help us rank / why do competitors outrank us / be #1" engagement, and
whenever the user asks who their competitors are, where they're stronger, or what their opportunity
is. It feeds straight into `content-strategy.md` (keyword/content gaps), `local-seo.md` (local pack
+ reviews), and `citations-directories.md` (citation gap).

## First, read the SERP shape (features dictate entry strategy)

Before analysing competitors, look at **what the results page itself shows** for each target
query — the mix of features decides *how* you can even compete, and it differs per query:

- **Map pack / Local Services Ads** present → the local-pack game (GBP + reviews + proximity)
  matters more than a blog post; you may not rank organically above the map at all.
- **Featured snippet / "People Also Ask"** present → there's a *position-zero* opportunity: a
  crisp answer-first block under the exact question heading can win it (`onpage-seo.md`, `geo-aeo.md`).
- **AI Overview** present → classic clicks are intercepted; GEO/citability work (answer-first,
  schema, third-party footprint) is needed to be *the cited source* (`geo-aeo.md`).
- **Video / Image packs** present → the format Google wants is video/visual, not just text — a
  YouTube how-to or strong project photos may be the way in.
- **Mostly plain organic** → the on-page + content + authority game applies straightforwardly.

So note, per priority query, which features appear. Writing more articles when Google answers the
query with a Map Pack + AI Overview is effort aimed at the wrong surface.

## The four scans

### 1. Local-pack scan (for any business that serves a place)
For each primary "service + city" query (e.g. *Elektriker Musterstadt*, *Wallbox Installation
Nachbarstadt*), look at the **map pack Top 3** and record, per competitor:
- **Review count, average rating, and velocity** — are reviews recent and steady, or stale? Review
  signals are a top local-pack factor (`local-seo.md`).
- **Primary category** and whether they've filled the profile (photos, hours, services, posts).
- **Distance/proximity** to the searcher's area — explains some ranking you can't change.
- **Name match** — do they have the keyword in the business name (a real, if gameable, signal)?

The point isn't to copy — it's to see the **bar**: "Top 3 here all have 40–90 reviews and we have
6" tells you reviews are the gating lever, not meta tags.

### 2. Organic SERP scan
For the same queries, look at the **organic Top 5** (below the pack) and note, per competitor page:
- **Page type & intent fit** — do they have a *dedicated* page for the exact query while you only
  mention it in passing? (The most common local miss — `content-strategy.md` §4.)
- **Content depth & format** — comparison tables, FAQs, calculators, real project photos, video —
  the things that make a page more useful *and* more extractable by AI.
- **Keyword coverage** — what sub-questions and terms they cover that you don't.
- **Rough authority** — domain age/strength, visible backlinks/press (infer if no tool; don't
  fabricate a metric).

### 3. AI-answer scan (the new surface)
Ask the actual AI engines your customers use the real questions and see who they name:
- In **ChatGPT / Perplexity / Gemini / Copilot**, ask "best electrician in <city>", "who installs
  wallboxes in <region>", and note **which businesses get named and which sources are cited**
  (directories, review sites, Reddit, YouTube, the competitor's own site).
- This reveals the **citation sources that matter for your niche** — often Trustpilot/ProvenExpert,
  a directory, Reddit, or YouTube more than anyone's homepage (`geo-aeo.md` brand-mention signals).
  If a competitor is named and you're not, the gap is usually their third-party footprint, not
  their on-page SEO.

### 4. Citation & footprint gap
Cross-reference where competitors are listed against where you are (`citations-directories.md`):
- Search a competitor's **name + phone** in quotes on Google/Bing — every result is a citation they
  have. List the ones you're missing (the "gap list"). Paid tools (BrightLocal/Whitespark) automate
  this, but the manual version works.
- Note review platforms and trade portals they're on that you aren't.

## Keyword-demand reality check (don't optimize for a query nobody searches)
Before committing to target terms, confirm there's real demand and you're aiming at the right
intent — reuse `content-strategy.md` §1 (don't re-derive it here):
- Pull **Search Console → Performance** for the queries you *already* get impressions for, and the
  ones you rank 5–20 for (cheapest wins).
- Compare those to the **business goal**. If the owner wants "Elektriker Musterstadt" but real demand /
  current impressions cluster on "Notdienst Elektriker Musterstadt" or "Elektriker Kosten Musterstadt", flag
  the mismatch and retarget **before** technical fixes — fixing the wrong page perfectly still loses.
- Confirm **intent** (`ranking-factors.md`): a transactional-local query needs a service+location
  page, not a blog post.

## Output: the Opportunity Map
Synthesize the scans into a short, ranked map that *aims* Phases 2–4 — not a data dump:

```
## Opportunity Map — <query / city>
Who wins now:   <competitor> (local pack #1, ~<n> reviews) · <competitor> (organic #1, dedicated page)
Why they win:   reviews velocity · dedicated city pages · cited on <source> by AI
Our gaps:       <n> reviews vs ~<n> · no dedicated /elektriker-<stadt> page · missing <citations> · not named by AI
Quick wins:     <the cheap, high-leverage fixes — e.g. dedicated page + 3 citations + review ask>
Authority+time: <the slow levers — backlinks/reviews/AI footprint that code can't shortcut>
```

Then carry it into the rest of the workflow: quick wins become top Phase 3 priorities; the
"authority + time" items become the off-site plan you hand the user (`offpage-authority.md`,
`local-seo.md`). Be honest in the map about what is **measured** vs **inferred**, and never invent a
competitor's review count, backlink number, or traffic figure — read it off the live result or mark
it unknown.

## The honest part
This scan often reveals that the gap to #1 is **authority and reviews and time**, not a code bug.
Say that plainly. Sometimes a competitor simply has 10× the relevant backlinks or a decade of
reviews, and no amount of on-page work overtakes them quickly. Naming that early sets real
expectations and points effort at the levers that actually move the result, instead of promising a
ranking the code alone can't deliver.
