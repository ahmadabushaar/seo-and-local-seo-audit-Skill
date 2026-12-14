# On-page SEO — titles, meta, headings, content, links, images

On-page is the highest-leverage work after indexability: it's both how Google
understands relevance and how a human decides to click your result.

## Title tag (`<title>`) — the single most important on-page tag

- **Unique on every page.** Duplicate titles across pages is one of the most common,
  most damaging issues — Google can't tell the pages apart.
- ~**50–60 characters** (≈ 600 px) so it isn't truncated in results.
- Put the **primary keyword near the front**, then a qualifier, then brand:
  `Wallbox Installation Musterstadt – Festpreis & Schnelltermin | Example Elektro GmbH`.
  (Use a *truthful* qualifier — don't claim "Meisterbetrieb/zugelassen" unless it's documented;
  see the licensing caveat in `citations-directories.md` §6.)
- For local/transactional pages, include the **city/region**.
- Describe *that* page specifically; match the query intent. No keyword stuffing
  ("Elektriker Elektriker Musterstadt Elektriker billig") — it reads as spam and hurts CTR.

## Meta description

- Not a direct ranking factor, but it's the sales copy under the title and drives
  **click-through** (which matters). Google may rewrite it, but a good one usually wins.
- **Unique per page**, ~**140–160 characters**. Summarize the page's value + a reason
  to click + a soft call to action. Include the keyword naturally (it's bolded when it
  matches the query).

## Headings (H1–H6)

- **Exactly one `<h1>`** per page, describing the page's main topic, ideally containing
  the primary keyword. Many templates ship 0 or 2+ H1s — flag and fix.
- Use H2/H3 to structure content into a logical outline (they also feed featured
  snippets and "People also ask"). Headings are for structure, not styling — don't pick
  a heading level just because it looks the right size.

## Content — depth, originality, intent

- The page must actually **answer the target query** more completely/clearly than
  competitors. Thin pages (a few lines, or boilerplate) cap your ranking.
- Cover the subtopics a searcher expects (look at "People also ask" and what ranking
  pages include) — but only real, useful content, not padding.
- Use the **natural vocabulary** of the topic (synonyms, related terms, the words
  customers use), not one keyword repeated. Modern ranking understands meaning, not
  exact-match density.
- Demonstrate **first-hand experience** (see E-E-A-T): specifics, photos, local detail,
  real numbers. Originality is what the "helpful content" systems reward.
- Keep important content in **HTML text**, not baked into images (crawlers read text).

## Internal linking

- Link related pages to each other with **descriptive anchor text** (the visible link
  words) — "Wallbox Installation" not "click here". Anchors tell Google what the target
  page is about and pass relevance/authority.
- Ensure every important page is reachable by links (no orphans) and that high-value
  pages (services, city pages) get links from the homepage/nav.
- Fix broken internal links (they waste crawl budget and frustrate users).

## Image SEO

- **`alt` text** on every content image: describe what's in it, include the keyword
  only when genuinely relevant. Alt is accessibility *and* image-search ranking; empty
  `alt=""` is correct **only** for purely decorative images.
- Descriptive file names (`wallbox-installation-musterstadt.webp`, not `IMG_2931.jpg`).
- Compress and serve next-gen formats (WebP/AVIF) at the displayed size, with explicit
  `width`/`height` (helps LCP and CLS — see `technical-seo.md`).
- Add `loading="lazy"` to below-the-fold images; never lazy-load the LCP/hero image.

## Conversion — rank AND get the call (SEO that produces customers)

Ranking #1 is worthless if the visitor leaves without contacting you. For a local
service business the page's job is a **call, a form, or a WhatsApp** — so audit and fix
the conversion path, not just the ranking signals (you can be #1 and still get no jobs):

- **Visible, clickable contact above the fold** — a real `tel:` link (tap-to-call on
  mobile), and ideally a WhatsApp link and a short contact form. The phone number should
  be obvious on every page, not buried in the footer.
- **One clear primary CTA** per page ("Jetzt anfragen", "Kostenlos anrufen") — repeated
  at top and bottom of long pages. Don't bury it among five competing buttons.
- **Trust signals near the CTA** — genuine reviews/`AggregateRating` (only if real),
  ratings badges, years in business, service area, response time, photos of real work.
  These are the same E-E-A-T signals search engines reward (`ranking-factors.md`).
- **Remove friction** — fast load (Core Web Vitals), no intrusive popups, mobile layout
  that doesn't hide the phone, opening hours / "Notdienst 24/7" if true.
- **Match intent** (`ranking-factors.md`): a "Notdienst" searcher wants a number that
  works *now*, not an "About us" essay — put the action first.

Flag conversion gaps in the audit and fix the in-code ones (CTA placement, `tel:` links,
surfacing real reviews) alongside the ranking fixes — a page that ranks *and* converts is
the actual goal. Never fabricate reviews, badges, or certifications to fill the trust slot.

## Quick per-page checklist

For each indexable page confirm: unique intent-matched **title** (50–60), unique
**meta description** (140–160), exactly one **H1**, sensible H2/H3 outline, content
that genuinely answers the query, descriptive internal links in and out, `alt` on
content images, self-referencing **canonical**, relevant **JSON-LD**
(`structured-data.md`), and a **clear conversion path** (visible `tel:`/CTA + trust
signal) so the ranking turns into a contact.
