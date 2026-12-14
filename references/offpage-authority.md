# Off-page authority — backlinks, brand mentions, digital PR

On-page + technical make a page *eligible* to rank; **off-page authority** is what
decides between two equally-good pages, and it's a primary input to **E-E-A-T**
(`ranking-factors.md`) and to **AI citation** (`geo-aeo.md`). Most of this lives outside
the codebase, so the skill's job is twofold: **make the site worth linking to / citing
(in code)** and **hand the user a concrete authority plan (off-site)**. Be honest that
durable #1, especially in competitive niches, needs this human work — it can't be coded.

## What authority actually is

- **Backlinks** — links from *other* sites. Still a core ranking signal, but **quality
  ≫ quantity**: one editorial link from a relevant, trusted local/industry site beats
  hundreds of spammy ones.
- **Brand mentions & entity presence** — being *talked about* (even unlinked) across the
  web builds the entity Google/AI engines trust. For **AI citation** this often matters
  more than links: strong correlations are **YouTube mentions** (strongest), **Reddit**
  presence, an accurate **Wikipedia** entity, and references on authoritative sites.
- **Reviews** — for local/commercial sites, genuine reviews (Google Business Profile +
  elsewhere) are both a trust signal and a local-ranking lever (`local-seo.md`).

## What the skill CAN do in code (make the site link- & citation-worthy)

- **Be genuinely linkable** — original data, useful tools/calculators, clear guides,
  real project case studies. People link to and AIs cite *resources*, not brochures.
- **Entity clarity** — `Organization`/`LocalBusiness` schema with `sameAs` pointing to
  the brand's real profiles (LinkedIn, Instagram, YouTube, GBP, Wikipedia if any), a
  consistent name, logo, and an about/team page with credentials. This helps Google and
  AI engines resolve "who is this" confidently (`structured-data.md`).
- **Don't leak or absorb bad signals** — `rel="nofollow"`/`sponsored`/`ugc` on paid,
  login-gated, or user-generated links so you neither pass quality signals to them nor
  inherit theirs (per `google-guidelines.md`).
- **Make existing mentions count** — ensure NAP/brand is consistent everywhere so
  citations consolidate rather than split (`local-seo.md`).
- **Internal authority flow** — strong internal linking concentrates the authority you
  *do* have onto the pages that need to rank (`content-strategy.md`).

## What the user must do off-site (hand them this plan)

1. **Claim & build the entity footprint** — Google Business Profile (the biggest local
   lever), accurate listings/citations in relevant directories with identical NAP, and
   profiles on the platforms AI engines cite (LinkedIn, YouTube, relevant communities). For
   the concrete tiered directory list, the **content-syndication** ("republish us") layer,
   and the audit→register→verify workflow + fillable pack, see
   `citations-directories.md`.
2. **Earn editorial links via digital PR** — be useful/newsworthy: local press,
   suppliers/partners, trade associations, sponsorships, original research or data, guest
   expertise. Relevance + trust of the linking site is what counts.
3. **Earn genuine reviews** — steady, real, responded-to. Never buy or fake them.
4. **Build third-party presence for AI** — answer questions where your audience already
   is (Reddit, niche forums, YouTube), pursue an accurate Wikipedia entity if notable.

## Monitoring brand mentions (cheap, do periodically)

Backlinks aren't the whole authority picture — **unlinked mentions** build the entity AI engines
trust (`geo-aeo.md`), so track them, not just links. A free monitoring routine:
- Search the **brand name** (and "name + city", and `"name" Erfahrungen/Bewertungen`) in quotes on
  **Google and Bing**, and scan **YouTube, Reddit, and news** — note who mentions you, in what
  context, linked or not.
- Watch for **wrong or stale facts** (old address/phone, a competitor confusion) and the AI
  repeating them — fixing the source mention or your own NAP/`sameAs` corrects what engines "know".
- Compare against a competitor's mention footprint (the Phase 0 AI-answer scan, `competitor-intel.md`)
  to see which third-party surfaces matter in your niche and where you're absent.
A paid tool (Mention, Brand24, Ahrefs) automates this, but the manual quarterly pass catches the
important shifts for free. Turn gaps into the off-site plan below — earn the mentions, don't fake them.

## Hard "do not" (these get sites penalized)

- **No link schemes** — buying/selling links that pass PageRank, link farms, excessive
  reciprocal links, mass low-quality directory/comment links. High risk, low durability.
- **No fake reviews or fabricated `AggregateRating`** — manual-action territory
  (`structured-data.md`).
- **No spammy "guest post" networks** or automated outreach junk.
The honest path is the durable one: be genuinely the most useful, trusted source, make
that visible and structured, and earn real mentions over time.

## How this plugs into the workflow

In the audit, note authority as a *diagnosis* (low/unknown backlink & mention profile,
incomplete entity/`sameAs`, missing GBP, few reviews) — you typically can't measure
backlinks without an external tool, so state assumptions and point the user to Search
Console's Links report + a backlink tool. In the fix phase, do the in-code link-worthy /
entity-clarity items; in the closing report, give the user the prioritized off-site
authority plan and label it clearly as "needs you" — it's usually the final gap between
ranking #3 and #1.
