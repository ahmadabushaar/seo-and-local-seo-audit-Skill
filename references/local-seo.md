# Local SEO — winning the map pack and "near me" searches

For a business that serves a place (electrician, plumber, clinic, restaurant), most
high-intent traffic comes from local searches — "elektriker musterstadt", "notdienst in der
nähe". These return the **local pack** (the map + 3 listings) above the normal results.
Ranking there is a different game from classic SEO, driven by three things Google
weighs: **relevance**, **distance**, and **prominence**.

## 1. Google Business Profile (GBP) — the #1 local factor (off-code)

The map pack is powered by Google Business Profile, not the website. The code can't
create it, so **tell the user explicitly** to claim & verify it, then optimize it fully —
a complete, active profile outranks a half-filled one. Hand them this checklist:

- **Primary category** — the most specific accurate one (e.g. "Elektriker", not just
  "Handwerker"); it's a heavy ranking signal. Add **secondary categories** only for
  services you truly offer.
- **Services & products** — list each service explicitly with a short description.
- **NAP, hours, service areas** — exact, matching the website byte-for-byte (see §2),
  incl. holiday hours and "Notdienst 24/7" only if true.
- **Photos** — real work, team, premises, logo; add new ones **regularly** (freshness is
  a signal). Avoid stock.
- **Google Posts** — short updates/offers every week or two keep the profile "active".
- **Q&A** — seed and answer the real questions customers ask (you can post + answer your own).
- **Reviews + replies** — actively collect **genuine** reviews and **reply to every one**
  (quantity, rating, velocity, and owner responses are major local signals — see §3b).
- **Attributes** — fill the relevant ones (e.g. "Inhabergeführt", payment methods, "Online-
  Kostenvoranschlag"); they can surface you for filtered searches.
- **Booking/links** — website, appointment/contact link, and a working `tel:`.

Flag this as "needs the human" — it's usually the single biggest lever and lives
outside the repo. Only claim categories/attributes that are truthful (respect the
licensing caveat in `citations-directories.md` §6 — no Meisterbetrieb claim unless documented).

## 2. NAP consistency — Name, Address, Phone

The same **Name, Address, Phone** must appear **byte-for-byte identically** on: the
website (footer, contact, Impressum), the LocalBusiness schema, GBP, and every
directory/citation. Mismatches (e.g. "Str." vs "Straße", different phone formats, old
address) split Google's confidence and suppress local ranking. Audit every place NAP
appears in the codebase and make them match exactly; put the canonical NAP in the
`LocalBusiness` JSON-LD (`structured-data.md`).

## 3. On-site local signals (this is what code delivers)

- **`LocalBusiness` schema** with exact NAP, `geo`, `areaServed` (the cities served),
  and `openingHours` — see `structured-data.md`.
- **Location in the on-page basics** — city/region in titles, H1s, meta, and body of
  the relevant pages (`onpage-seo.md`).
- **Dedicated city / service-area pages** — one strong page per important city
  (`/elektriker-musterstadt`, `/elektriker-nachbarstadt`). The trap: do **not** mass-
  produce near-identical pages with only the city name swapped — Google treats those as
  spammy *doorway pages*. Each page needs genuinely local, distinct content: real
  projects in that city, local landmarks/neighborhoods served, city-specific FAQs,
  travel/coverage notes, local testimonials. If you can't make a city page genuinely
  useful, don't create it.
- **Service × location pages** where it matches real demand
  (`/wallbox-installation-musterstadt`) — again, only with distinct, useful content.
- **Embedded map + full address + clickable `tel:`** on the contact page, and a link to
  the Impressum (trust, and legally required in DE).
- **Internal links** between the homepage, service pages, and city pages with
  descriptive, location-aware anchors.
- **Reviews on-site** — show genuine testimonials and, if real, `AggregateRating`
  schema. Never fabricate.

## 3a. Programmatic city/service pages — the doorway + orphan trap

This is the single most common reason a local site has many URLs stuck in GSC's
**"Discovered – currently not indexed"** (and the close cousin **"Crawled – currently
not indexed"**). It bites sites that auto-generate a page per `service × city`. Two
defects act together; fix **both**:

**Defect A — near-duplicate ("doorway") content.** The pages are one template with only
the city name swapped (e.g. `baustellenreinigung-bochum` vs `…-dortmund` sharing ~99% of
the text). Google judges them low-value and won't spend crawl budget indexing them.
*Fix:* give every page a block of **genuinely city-specific, factual** content — real
districts/Stadtteile served, distance/travel from the HQ, neighbouring towns, local
landmarks, city-specific FAQs. Aim for a clearly distinct chunk (target ≥25% of the body
unique), not a spun synonym of the same sentences. Never invent facts; districts and
landmarks are public and verifiable. Keep titles/H1/meta unique per city (usually already
are). A clean implementation is a small `cityProfiles` data module (districts, distance,
neighbours, landmark per city) that a single page component reads — so one edit covers all
pages and the content stays truthful and maintainable.

**Defect B — orphan / sitemap-only pages.** The pages are reachable *only* from
`sitemap.xml` (0–1 internal links), so they get almost no PageRank and Google deprioritises
crawling them. *Fix:* build a dense internal-link mesh so each page has many inbound links:
- the city hub (`/elektriker-bochum`) links to **every** service page in that city;
- each service-city page links to the **other services in the same city** and to the
  **same service in neighbouring cities**;
- the national service hub (`/leistungen/<service>`) links **down** to its city pages;
- make sure any "related services" UI is **real `<a href>` links**, not click handlers or
  dead text chips (those pass no link equity and aren't followed by crawlers).
After this, every page should have well into double digits of inbound internal links.

**The honest ceiling.** Both fixes *accelerate* indexing; they don't *force* it. On a new
or low-authority domain Google rations crawling regardless, so the dominant lever is still
authority + time (GBP, citations, backlinks — §4) and submitting the top pages via URL
Inspection → *Request indexing*. Say this plainly; don't promise code alone will index N pages.

The bundled `seo_audit.mjs` flags both defects automatically: a **near-duplicate** check
(body-shingle similarity ≥80%) and a **near-orphan** check (≤1 internal inbound link). Run
it on the built `dist` and treat any hits here as the top priority for local sites. See
`search-console.md` for reading the indexing-status buckets these map to.

## 3b. Review engineering — quantity, velocity, and keyword-rich content

Reviews are one of the strongest local-pack signals and a heavy AI-trust input, so treat them as a
*system*, not a one-off. Three dimensions matter, and only the user can drive them (flag as "needs
the human"):

- **Quantity & rating** — enough genuine reviews to clear the bar the Phase 0 scan revealed (if the
  Top 3 have ~60 and you have 6, that gap is often the real blocker, not your meta tags).
- **Velocity** — a *steady recent stream* beats a one-time batch. A profile whose last review was a
  year ago reads as inactive. Aim for a small, consistent cadence rather than 20 at once.
- **Content of the review** — reviews that naturally mention **the service + the city** ("hat unsere
  *Wallbox* in *Musterstadt* installiert") reinforce relevance far more than a bare "Sehr gut". You can't
  script this, but you *can* prompt it honestly: ask the customer to mention what work you did and
  where. Never write reviews, offer incentives for them, or put words in customers' mouths — fake or
  incentivised reviews are a policy violation and a manual-action/UWG risk.

Give the user a concrete routine: ask every satisfied customer right after the job (a short link to
the GBP review form), respond to **every** review (positive and negative) — responses are themselves
a signal and build trust — and watch for new reviews on the other platforms (`citations-directories.md`
Tier 2), not just Google.

## 4. Off-site (tell the user)

- **Citations** — consistent NAP listings across the directory tiers (sovereign profiles →
  German Branchenbücher → review platforms → trade/Handwerker portals → data aggregators).
  See `references/citations-directories.md` for the full tiered list, the
  audit→register→verify workflow, and the fillable `assets/citation-pack-template.md`.
- **Local backlinks** — local press, suppliers, partners, associations, sponsorships.
- **Reviews** — ongoing, genuine, across platforms.

## Local audit checklist

1. Is the **GBP** claimed, verified, complete? (ask the user)
2. Is **NAP identical** everywhere in the codebase + schema? (fix in code)
3. Is there valid **`LocalBusiness` schema** with NAP/geo/areaServed/hours?
4. Does each **target city** have a genuinely useful, distinct page — not a thin
   doorway clone?
5. Are **city/region terms** in the titles/H1/meta/content of those pages?
6. Is the **contact page** strong: address, embedded map, `tel:`, Impressum link?
7. Are pages **interlinked** with location-aware anchors?
8. Are **genuine reviews** shown (and marked up if real)?
9. Run `seo_audit.mjs` on the built `dist`: **zero near-duplicate hits** (≥80% body
   overlap) and **no near-orphans** (every indexable page has ≫1 internal inbound link)?
   Batches of *Discovered/Crawled – currently not indexed* in GSC trace back to these two.

Clearly separate what you fixed in code (2–8 mostly) from what the user must do
off-site (GBP, citations, backlinks, earning reviews) — local #1 needs both.

## Measuring local success (KPIs — record a baseline now)

GSC tracks the website; local success also lives in signals GSC can't see. Capture a **baseline at
the start** (Phase 0) so the closing before/after is real, and re-check on the same cadence:
- **Google Business Profile insights** — calls, **direction requests**, website clicks, profile
  views (the actions that turn into jobs).
- **Reviews** — total count, **velocity** (new per month), average rating.
- **Local-pack presence** — do you appear in the map pack for each target "service + city" query,
  and at what position? (Note searcher location affects this.)
- **AI-mention spot-check** — periodically ask ChatGPT/Perplexity the real question and see whether
  you're named (directional, not exact — `geo-aeo.md`).
These map directly onto the Phase 0 Opportunity Map: you're measuring whether the gaps you found are
closing. Tie movements to causes; don't claim credit GSC/GBP data doesn't support.
