# Technical SEO — make the page crawlable, indexable, fast

If Google can't crawl, render, and index a page, nothing else matters. Check these in
order; the first group is binary (page in or out of the index), the rest are quality.

## 1. Indexability (binary — fix first)

- **`<meta name="robots">` / X-Robots-Tag** — `noindex` removes the page from search.
  Audit every template/page for a stray `noindex`. A common disaster: a `noindex` left
  on a shared layout that then applies to the whole site, or admin `noindex` leaking
  onto public routes. Public pages should have **no** robots meta or an explicit
  `index, follow`.
- **robots.txt** — must not `Disallow:` paths you want indexed. `Disallow: /` blocks
  everything. Don't block CSS/JS (Google needs them to render). It should also point to
  the sitemap: `Sitemap: https://example.com/sitemap.xml`.
- **Canonical tag** — `<link rel="canonical" href="…">` tells Google the preferred URL
  for duplicate/variant pages. Each page should canonical to **itself** (absolute URL)
  unless it's a true duplicate. A canonical pointing at the wrong/another page silently
  de-indexes the page. Watch for: every page canonicalizing to the homepage (bug),
  or http vs https / trailing-slash mismatches.
- **HTTP status & redirects** — indexable pages return `200`. Moved pages use `301`
  (permanent) so ranking history transfers; never change a URL without a 301 from the
  old one. Avoid redirect chains and soft-404s (a "not found" page returning 200).

## 2. The client-side-rendering (CSR) trap — critical for SPAs

React/Vue/Svelte SPAs that set titles/meta with JS (e.g. `react-helmet`) render an
almost-empty HTML shell on first response; the real content/meta appear only after JS
runs. Googlebot *does* render JS, but: rendering is queued and can lag, other crawlers
(Bing, social, some AI) and link previews often **don't** render, and any JS error
drops the page to the empty shell. Symptoms in the audit: `--render` off shows missing
title/meta/H1/content, `--render` on shows them.

Fixes, best to acceptable:
- **Pre-render / SSR / SSG** the public pages so the HTML response already contains
  title, meta, canonical, JSON-LD, and the main copy. (Next.js, Astro, `vite-plugin-
  ssr`, `react-snap`/prerender at build, or a prerender service.) This is the durable
  fix and usually the single highest-impact technical change for an SPA.
- At minimum, ensure the SPA injects correct meta **on the first paint** and has no
  render-blocking errors. Verify with the rendered audit and Google's URL Inspection.

## 3. Sitemap.xml

- Lists **all** indexable, canonical URLs — and *only* those (no noindexed/redirected/
  404 URLs). Absolute URLs, correct protocol/host, valid XML.
- Keep it in sync when pages are added/removed. Reference it from robots.txt and submit
  in Google Search Console.
- For multilingual sites you may add `xhtml:link` hreflang entries per URL (see below).

## 4. Multilingual — hreflang

If the same content exists in multiple languages/regions (e.g. `/de/`, `/en/`, `/ar/`),
each variant must declare the others with `hreflang`, **including a self-reference**,
via `<link rel="alternate" hreflang="de" href="…">` in `<head>` (or in the sitemap).
Add `hreflang="x-default"` for the fallback. Rules that trip people up:
- Annotations must be **reciprocal** — if A points to B, B must point back to A, or
  Google ignores them.
- Use correct codes: language (`de`) or language-region (`de-DE`, `en-US`); region
  alone is invalid.
- Each language version needs its own indexable URL (not a cookie/JS-only switch).
- **German-by-design pages** (content intentionally only in German, e.g. local SEO
  landing pages) are not "missing translations" — don't force hreflang onto pages that
  have no other-language equivalent.

## 5. URLs & site structure

- Short, readable, keyword-relevant, lowercase, hyphen-separated:
  `/leistungen/wallbox-installation` not `/p?id=42`. Stable — don't churn URLs.
- Logical hierarchy and internal links so crawlers (and link equity) reach every page
  within a few clicks of the homepage. Orphan pages (no internal links in) rank poorly.

## 6. Core Web Vitals & page experience (a ranking tiebreaker)

Real-world thresholds Google uses ("good" targets):
- **LCP** (Largest Contentful Paint) — ≤ **2.5 s**. Biggest wins: optimize/compress the
  hero image (WebP/AVIF, right dimensions), preload it, avoid render-blocking JS/CSS,
  fast hosting/CDN.
- **INP** (Interaction to Next Paint, replaced FID) — ≤ **200 ms**. Reduce heavy JS on
  the main thread; break up long tasks.
- **CLS** (Cumulative Layout Shift) — ≤ **0.1**. Set explicit width/height on images &
  embeds; reserve space for dynamic content; avoid layout-shifting fonts/ads.

Performance is a smaller lever than indexability/content — measure it (Lighthouse /
PageSpeed Insights), fix the clear wins, but don't let it eclipse titles, content, and
schema. Also required for page experience: **HTTPS**, **mobile-friendly/responsive**,
and **no intrusive interstitials** (full-screen popups that block content on mobile).
