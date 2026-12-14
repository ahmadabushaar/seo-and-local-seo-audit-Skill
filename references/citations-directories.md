# Citations & directories — building the off-site footprint (DE)

This is the execution layer behind `local-seo.md` §4 and `offpage-authority.md`: **where** a
business should be listed, **how** to keep those listings consistent, and how that footprint
feeds both the Google local pack and AI answer engines. On-page work makes a page *eligible*;
a consistent, wide citation footprint is a big part of what makes Google and AI engines
*confident* you're a real, prominent business — the "prominence" leg of local ranking
(`local-seo.md`).

Most of this lives **outside the codebase** (the user submits the listings), so the skill's job
here is to **produce the plan and the assets**, not to claim it can register accounts. Be honest
about that split, the way the rest of the skill is.

## When to read this
Read when the user wants to "get listed everywhere", asks about directories / citations /
Brancheneinträge / Verzeichnisse, names specific directories (11880, Gelbe Seiten, Das Örtliche),
worries they're "only in 3–4 places", wants to be found across **all** search engines and AI
(not just Google), or asks where to **republish** content to raise authority. Pair it with
`assets/citation-pack-template.md` (the fillable tracker + ready listing copy) and with
`structured-data.md` for the in-code `sameAs` part.

## Table of contents
1. Why citations move rankings (and AI citation)
2. The one rule that makes or breaks it: NAP consistency
3. Tier 0 — sovereign profiles (the engines that feed other engines)
4. Tier 1 — core German Branchenbücher
5. Tier 2 — review / reputation platforms
6. Tier 3 — trade / Handwerk-Elektro directories (with the licensing caveat)
7. Tier 4 — maps & data aggregators (one entry → many apps)
8. Content syndication — the "republish us" layer (Medium, LinkedIn, Reddit, YouTube, PR)
9. Entity building — `sameAs`, Wikidata, the knowledge graph
10. The in-code part vs. the user's part
11. Workflow: audit → register → verify, and a phased rollout
12. Guardrails (so a listing push never backfires)

---

## 1. Why citations move rankings (and AI citation)

A **citation** is any mention of your business's Name + Address + Phone (NAP) on another site —
with or without a link. Three reasons they matter:

- **Local pack prominence.** Google cross-checks your NAP across the web. Many consistent
  listings on trusted directories raise confidence that you exist, are established, and are the
  entity you claim to be — a documented local-ranking factor alongside relevance and distance.
- **Coverage of non-Google surfaces.** Bing, Apple Maps, Siri, in-car navigation, and voice
  assistants pull from *different* sources than Google. If you're only on Google, you're missing
  every searcher who isn't on Google — including, indirectly, AI assistants (see Tier 0).
- **AI entity confidence.** AI answer engines lean heavily on third-party corroboration when
  deciding whether to name a business (`geo-aeo.md` §brand-mention). A wide, consistent footprint
  plus an accurate entity (`sameAs`, Wikidata) is what lets them resolve and trust "who is this".

The honest ceiling: most of the citation *value* comes from the **top ~10–20** high-authority
listings, not from chasing hundreds of low-quality ones. Quality and **consistency** beat raw
count. Treat "35+" as "cover the tiers below well", not "spray every directory that exists".

## 2. The one rule that makes or breaks it: NAP consistency

The same **Name, Address, Phone** must appear **byte-for-byte identically** everywhere: the
website footer/contact/Impressum, the `LocalBusiness` JSON-LD, Google Business Profile, and every
directory. Mismatches ("Str." vs "Straße", `+49 …` vs `0…`, an old suite number, GmbH vs no
suffix) split Google's confidence and dampen ranking. Inconsistency is the single most common way
a citation campaign quietly underperforms.

Before registering anywhere, **lock one canonical NAP record** and reuse it verbatim. Decide
once: legal name vs. trading name, street abbreviation style, phone format, and the exact website
URL (with/without `www`, trailing slash). Capture it in `assets/citation-pack-template.md` and
treat that file as the source of truth the user copies from. In the codebase, audit every place
NAP appears and make them match that record (see `local-seo.md` §2).

## 3. Tier 0 — sovereign profiles (the engines that feed other engines)

Do these **first**; they're the foundation everything else corroborates, and each is the data
source for a whole family of downstream surfaces.

| Profile | Powers / feeds | Notes |
|---|---|---|
| **Google Business Profile** (google.com/business) | Google Search local pack, Google Maps | The single biggest local lever. Claim, verify, fill *completely* (category, service areas, hours, photos of real work, services, description). Collect & answer genuine reviews. |
| **Bing Places for Business** (bingplaces.com) | Bing search & maps, and **Microsoft Copilot** (Bing-based). ChatGPT search also leans on Bing. | Often skipped → easy edge over competitors. You can bulk-import from Google Business Profile. |
| **Apple Business Connect** (businessconnect.apple.com) | Apple Maps, **Siri**, Spotlight, CarPlay | Reaches every iPhone user; almost no German SMBs bother. Free. |

These three alone put you on Google, Bing/Copilot, and Apple/Siri — the backends behind most
search *and* AI surfaces. Everything in the lower tiers exists to *corroborate* what these say,
so their NAP must match the canonical record exactly.

## 4. Tier 1 — core German Branchenbücher

The general-purpose German directories. These are the classic "citations" and carry most of the
non-sovereign value. Aim to cover the top of this list well rather than all of it shallowly.

- **Gelbe Seiten** (gelbeseiten.de) — Germany's largest directory; free basic listing.
- **Das Örtliche** (dasoertliche.de) — high reach; free basic listing.
- **Das Telefonbuch** (dastelefonbuch.de) — the phone-book of record; free entry.
- **11880.com** — major directory; partnered with the review platform **WerKenntDenBesten**.
- **Cylex** (cylex.de) — detailed listings: images, social links, reviews.
- **GoLocal** (golocal.de) — review-oriented local directory (Verivox/ProSieben group reach).
- **Yelp Deutschland** (yelp.de) — feeds Apple Maps results and is read by Google.
- **meinestadt.de** — city-portal network; strong for local/regional intent.
- **Stadtbranchenbuch** (stadtbranchenbuch.com) — large city-based directory network.
- **Hotfrog** (hotfrog.de), **GoYellow** (goyellow.de), **Branchen-Info** (branchen-info.net),
  **Marktplatz-Mittelstand** (marktplatz-mittelstand.de), **YellowMap** (yellowmap.de),
  **Firmenwissen / FirmenABC** — solid secondary citations; add after the top tier.

**Institutional (high trust, do not skip):** your **IHK** entry and, for a trade business, the
**Handwerkskammer (HWK)** directory and your local **Innung** listing carry unusual weight because
they're authoritative, verified registries — exactly the kind of source AI engines trust. Make
sure your registry data matches the canonical NAP.

## 5. Tier 2 — review / reputation platforms

Reviews are both a trust signal for humans and a ranking/citation signal for Google and AI
(`geo-aeo.md`, `offpage-authority.md`). Build a steady flow of **genuine** reviews; never buy or
fabricate them (that's `AggregateRating` manual-action territory — `structured-data.md`).

- **Google reviews** (on the Business Profile) — the most impactful by far.
- **ProvenExpert** (provenexpert.com) — popular in DE; aggregates reviews into a badge and a
  `sameAs`-able profile; integrates with schema.
- **Trustpilot** (trustpilot.com) — widely cited, read by AI engines.
- **WerKenntDenBesten** (werkenntdenbesten.de) — review platform tied to 11880, trade-friendly.

## 6. Tier 3 — trade / Handwerk-Elektro directories (read the caveat)

Because the target business is an electrician/Handwerk operation, these specialised portals add
relevance signals a general directory can't — but several **gate listings behind proof of
qualification**, which is where you must be careful.

- **MyHammer** (myhammer.de) — the largest German craftsman marketplace (~230k tradespeople).
- **Blauarbeit** (blauarbeit.de) — second-largest craftsman exchange.
- **Check24 Profis** (handwerk.check24.de) — lead marketplace with large reach.
- **eVergabe / public tender portals** — for businesses bidding on public/commercial work.
- **ZDH Handwerkersuche** and **Innung/HWK member directories** — verified-only listings; high
  trust where you qualify.
- Local/regional **Handwerkerportale** and city trade directories.

> ⚠ **Licensing caveat — read before writing any trade-portal copy.** These platforms often ask
> for Gesellen-/Meisterbrief, Eintragung in die Handwerksrolle, or a trade licence, and they
> surface those credentials on the profile. If the business is a **Kleingewerbe** that is **not**
> a Meisterbetrieb and **not** entered in the Handwerksrolle (e.g. an "Elektrohelfer / Hausmeister"
> operation whose regulated work is brokered through an external Meister), then **do not** generate
> profile text that claims "Meisterbetrieb", "zugelassen", "eingetragen", or master-level
> certification. Describe only what is truthfully offered, and choose categories that fit the
> actual licence. Misrepresenting qualifications on these portals is both a platform-ban risk and a
> legal (Wettbewerbsrecht) risk — far worse than a missing listing. When the scope of permitted
> work is unclear, ask the user rather than guessing.

## 7. Tier 4 — maps & data aggregators (one entry → many apps)

Beyond directories you submit to individually, a few **aggregators** collect business data once
and **distribute it to dozens of downstream apps, maps, and in-car navigation systems**. Covering
these multiplies reach cheaply:

- **OpenStreetMap** (openstreetmap.org) — feeds countless apps and devices; a verifiable,
  free, high-leverage entry.
- **Foursquare** — feeds many apps and assistants.
- **HERE** and **TomTom** — power automotive navigation and many maps.
- **Data Axle**, **Localeze/Neustar** — classic US-style aggregators feeding downstream lists.

**Listing-management services** (paid) automate all of the above and keep them in sync from one
dashboard: **Uberall** (strong in Europe/DE, 150+ directories incl. AI tools & voice assistants),
**Yext** (200+ via direct API), **BrightLocal** / **Whitespark** (also great for *finding* where
you're listed and where competitors are). The cold-calling "SEO agency" almost certainly resells
one of these. You don't need them — they're a convenience that buys speed and sync, not a secret —
but they're the honest answer to "how do I get into 50 places without 50 logins". Present them as
an **option**, with the manual route as the free alternative.

### Judging an SEO agency's cold call (so the user isn't oversold)
Local businesses get cold-called constantly ("you're only in 3–4 directories!"). Help the user
evaluate the pitch honestly:
- **The "you need 35+ listings" part is usually true** — but the value is consistency across the
  *right* tiers, not raw count (§1). They're typically reselling a listing-management tool (Uberall/
  Yext) at a markup — useful for convenience, not a secret you can't do yourself.
- **Red flags:** a **guarantee of "#1 on Google"** (no one can guarantee organic rank), long lock-in
  contracts, vague "we'll submit you to hundreds of directories" (mass low-quality submission is a
  link-scheme risk — §12), or anything that changes your NAP/brand inconsistently.
- **Green flags:** they fix GBP + the sovereign profiles, insist on one consistent NAP, build
  *relevant* citations, and are honest that authority and reviews take time.
- **The biggest lever (GBP) they can't sell you** — it's something you claim and own. If you do hire
  an agency, make them use the one canonical NAP from your pack verbatim.

## 8. Content syndication — the "republish us" layer

This is the user's "مواقع بتعيد نشرنا" — platforms that **republish your content** and put your
name in front of new audiences *and* in front of the sources AI engines read. AI answer engines
cite third-party platforms heavily (`geo-aeo.md` §brand-mention): **YouTube** (strongest
correlation with AI citation), **Reddit**, **Quora**, Wikipedia, and review sites — often more
than your own domain. So republishing is partly an authority play and partly an AI-visibility play.

Platforms worth republishing to:
- **Medium** — long-form; **supports the canonical tag** (critical, below).
- **LinkedIn Articles / Newsletter** — B2B reach; indexes fast; good for founder/expert voice.
- **Reddit & niche forums** — answer real questions where your audience is; don't drop links, be
  useful. AI engines quote Reddit heavily.
- **Quora** — same idea; evergreen Q&A that gets cited.
- **YouTube** — even simple "how it works / before-after" videos build the strongest AI-citation
  signal; transcripts are indexable.
- **Substack** — turn guides into a newsletter that also gets indexed.
- **PR distribution** (EIN Presswire, Pressathlon/openPR for DE, etc.) — gets you into Bing/Yahoo
  News and onto many sites quickly.

> **The canonical rule (do not skip).** When you republish an article that also lives on your own
> site, the republished copy should point a `rel="canonical"` back to your original — otherwise you
> can end up watching Medium or LinkedIn outrank *your own* page for *your own* content. Industry
> measurement is stark: pages syndicated **with** a correct canonical retain ~99.9% of their search
> visibility vs ~62% **without**. Practical rules: (1) publish on your own domain first and wait
> until it's **indexed**, (2) only syndicate your **best** evergreen pieces, (3) set the canonical
> on every republished copy that supports it; where a platform doesn't support canonical (most
> forums), post *original* short-form rather than a duplicate of your page.
>
> **Honest expectations on PR.** Paid press-release distribution gets you *mentions and reach*, but
> the resulting links are typically `nofollow`/syndicated and are **not** the same as an earned
> editorial backlink in ranking value (`offpage-authority.md` "hard do-nots" — no link schemes).
> It's useful for entity-building and AI corroboration, not a backlink shortcut. Say so plainly.

## 9. Entity building — `sameAs`, Wikidata, the knowledge graph

For Google and AI to treat the business as a **known entity** (not just a string), connect all the
profiles above into one identity:

- **`sameAs` in code (do this).** In the `Organization`/`LocalBusiness` JSON-LD, add a `sameAs`
  array linking the brand's real profiles — GBP, the main directories, LinkedIn, Instagram,
  YouTube, ProvenExpert/Trustpilot, and a Wikidata/Wikipedia URL if one exists
  (`structured-data.md`). This is the in-code lever that ties the footprint together and helps
  engines resolve "who is this" confidently.
- **Wikidata / Wikipedia (be honest about the bar).** An accurate Wikidata item and Wikipedia
  article correlate strongly with AI citation, but both have a **notability** bar most local SMBs
  don't meet. Don't promise one. If the business has genuine notability (press coverage, awards),
  a Wikidata item is achievable and worth it; otherwise focus on the footprint and `sameAs`, and
  revisit when there's real third-party coverage. Never create fake notability.
- **Consistent brand signals** — same name, logo, and one-line descriptor everywhere; an
  about/team page with real credentials. Consistency is what consolidates the entity.

## 10. The in-code part vs. the user's part

Keep the split explicit in every report, like the rest of the skill:

**In code (the skill can do now):**
- Lock the canonical NAP and make it byte-for-byte consistent across the codebase + JSON-LD.
- Add/extend `LocalBusiness` + `Organization` schema with the real NAP and a `sameAs` array.
- Produce the **filled** `assets/citation-pack-template.md`: the NAP record, the directory
  tracker, and ready-to-paste German listing copy in three lengths and the right category.
- Generate/refresh `llms.txt` and the answer-first content that makes the listings' claims
  verifiable on-site (`geo-aeo.md`).

**The user must do off-site (hand them the plan + the pack):**
- Actually claim/verify GBP, Bing Places, Apple Business Connect.
- Submit the Tier 1–4 listings using the pack (or via a listing-management service).
- Earn genuine reviews; publish & syndicate the content with canonicals.
- Pursue real third-party mentions (YouTube, Reddit, local press) over time.

## 11. Workflow: audit → register → verify

1. **Audit where they already are.** Search `"<Business Name>" <city>` and the **phone number**
   in quotes on Google/Bing — every result is an existing citation. Note NAP mismatches. Tools
   like BrightLocal/Whitespark automate this and also show **where competitors are listed that
   you aren't** (the gap list). Capture findings in the tracker.
2. **Lock the canonical NAP** (§2) in `assets/citation-pack-template.md`.
3. **Register in tier order** — Tier 0 first (sovereign), then Tier 1 core, then 2–4. Paste the
   identical NAP + the matching description length each platform allows.
4. **Fix mismatches** found in step 1 (claim and correct old/wrong listings — these actively hurt).
5. **Verify & maintain.** Re-search after a few weeks to confirm consistency; keep hours/holidays
   current; respond to new reviews. Inconsistency creeps back in, so make it a recurring check.

**Phased rollout to hand the user:**
- **Week 1 (foundation):** canonical NAP locked; GBP, Bing Places, Apple Business Connect claimed
  & fully filled; `LocalBusiness`/`sameAs` schema live; tracker started.
- **Month 1 (breadth):** Tier 1 core directories + IHK/HWK/Innung + ProvenExpert/Trustpilot;
  a review-collection routine running; OpenStreetMap + key aggregators.
- **Months 2–6 (authority & AI):** trade portals (within the licensing caveat), content published
  on-site and syndicated with canonicals, YouTube/Reddit presence, local PR, and ongoing review
  velocity. This is where the entity and AI-citation signals compound.

## 12. Guardrails (so a listing push never backfires)

- **Truthful NAP and claims only.** Never invent an address, phone, certification, or review
  count. Match the licence — see the §6 Kleingewerbe caveat; no "Meisterbetrieb/zugelassen/
  eingetragen" unless it's literally true and documented.
- **Consistency over volume.** 15 perfectly consistent listings beat 60 with three phone formats.
- **No fake or bought reviews / no fabricated `AggregateRating`** — manual-action risk.
- **No directory-spam link schemes.** Mass low-quality directory submissions purely for links are
  a `google-guidelines.md` violation and low-durability. The goal is *real, relevant* listings.
- **Canonical every syndicated copy** (§8) so you don't cannibalise your own rankings.
- **Don't promise indexing or rankings from listings alone.** Citations *accelerate* trust; they
  don't *force* rank. On a new/low-authority domain the dominant levers remain GBP, genuine
  reviews, real backlinks, and time (`local-seo.md` §3a, `offpage-authority.md`). Say this plainly.
