# How ranking actually works (and E-E-A-T)

Read this first — it frames every other reference. Tactics that ignore the underlying
model age badly; tactics aligned with it compound.

## The one-sentence model

Google tries to return, for each query, the page that best satisfies the searcher's
intent from a source it can trust, that loads fast and works on their device. Three
gates, in order:

1. **Crawl & index** — can a bot fetch the page, render it, and store it? If not, it
   literally cannot rank. (See `technical-seo.md`.) This is binary and comes first.
2. **Relevance** — does the page match the *meaning* and *intent* of the query? Driven
   by content: the topic, the words real users use, headings, internal links, and
   structured data that disambiguates what the page is about.
3. **Quality / trust** — among relevant pages, which is most helpful, original, and
   trustworthy? This is **E-E-A-T** plus usability (Core Web Vitals, no intrusive
   interstitials, HTTPS, mobile).

There is no secret keyword trick. Rankings are the *output* of being genuinely the
best answer plus removing technical friction.

## Search intent — match it or lose

Every query has an intent. Pages that answer a different intent than the query don't
rank, no matter how "optimized". The four classic types:

- **Informational** — "how to wire a socket", "was kostet eine Wallbox". Wants an
  explainer/guide. → article, FAQ, how-to.
- **Navigational** — "example elektro kontakt". Wants a specific page. → make that page
  exist and be the obvious match.
- **Commercial investigation** — "best electrician musterstadt", "wallbox installation
  vergleich". Comparing options before acting. → comparison, service detail, reviews.
- **Transactional / local** — "elektriker musterstadt", "notdienst elektriker in der nähe".
  Ready to hire/buy now. → service + location page with clear contact + LocalBusiness
  schema. **This is where a local business wins or loses.**

Before optimizing a page, name its target query and intent. If the page's content
doesn't serve that intent, fixing meta tags won't save it — fix the content.

## E-E-A-T — Experience, Expertise, Authoritativeness, Trust

Google's quality raters (and the systems trained on their judgments) score how much a
site demonstrates:

- **Experience** — first-hand, real-world involvement. Photos of actual work, case
  studies, "we installed X at Y", specifics only a practitioner would know.
- **Expertise** — credentials and depth. *Meisterbetrieb*, certifications (VDE), years
  in trade, detailed correct technical content.
- **Authoritativeness** — is this site *known* as a go-to for the topic/area? Built via
  citations, mentions, backlinks from relevant local/industry sources, a complete
  Google Business Profile.
- **Trust** — the center of E-E-A-T. Real NAP (name/address/phone), a reachable
  contact, legal pages (Impressum/Datenschutz for DE), HTTPS, honest claims, genuine
  reviews. For "Your Money or Your Life" and local-service sites the trust bar is high.

**How to act on it in code:** surface the trust signals that already exist and make
them machine-readable — Organization/LocalBusiness schema with real NAP, an about/team
page with credentials, visible certifications, links to the Impressum, real review
content + Review/AggregateRating schema (only for genuine reviews). You cannot fake
your way to authority; you *can* make sure the real authority is visible and structured.

## What does NOT work (and can get you penalized)

- **Keyword stuffing / hidden text / cloaking** (different content to bots vs users) —
  actively penalized. Write for humans.
- **Thin or duplicate pages** — many near-identical city pages with only the city name
  swapped read as doorway pages. Each page must offer real, distinct value.
- **Bought/spammy links, link schemes** — high risk, low durability.
- **Scaled AI/spun content with no added value** — Google's "helpful content"
  systems demote it. Originality and first-hand experience are the antidote.
- **Faking structured data** (reviews you don't have, fake offers) — manual action.

## The compounding strategy for #1 (especially local)

1. Make every target page genuinely the best, most specific answer to one real query.
2. Remove every crawl/index/render/speed obstacle between that page and Google.
3. Make trust & identity explicit and structured (NAP, schema, credentials, reviews).
4. Earn real local authority over time (Google Business Profile, citations, reviews,
   a few relevant backlinks) — the part that needs the *human*, not the code.

Code can deliver 1–3 fully and set up the inputs for 4. Be honest with the user about
which levers are in the codebase and which are off-site.
