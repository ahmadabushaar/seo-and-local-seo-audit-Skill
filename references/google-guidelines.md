# Google's official guidelines — the source of truth

This skill's advice must align with **Google Search Central** (Google's own
documentation). When a tactic conflicts with these, the documentation wins — and cite
it to the user so the recommendation is grounded, not opinion. Read the relevant page
fully before acting on a tool/feature; misunderstanding a tool wastes more time later.

> Rule of thumb Google states directly: understand the **crawl → index → serve**
> pipeline first; without it you can't debug ranking issues or predict Search behavior.

## Foundations (read these to ground everything)
- How Google Search works — https://developers.google.com/search/docs/fundamentals/how-search-works
- SEO Starter Guide — https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Get started / crawling & indexing — https://developers.google.com/search/docs/fundamentals/get-started
- Search Essentials (spam & quality policies — violations can get a site removed) —
  https://developers.google.com/search/docs/essentials

## Crawling & indexing (control what Google sees)
- **robots.txt is for crawling, NOT indexing.** Use it to *prevent crawling* of
  duplicates/unimportant resources and to encourage crawling via `Sitemap:`. **Never**
  use robots.txt to keep a page out of the index — a disallowed page can still be
  indexed without its content. To remove from the index use **`noindex`** or a login.
  https://developers.google.com/search/docs/crawling-indexing/robots/intro
- **Resources must be crawlable.** Don't block CSS/JS in robots.txt — Google needs them
  to render. Blocked critical resources break rendering. Verify with the **URL
  Inspection tool → live render** that Google sees the page as you expect (this is the
  definitive test for the client-side-rendering trap in `technical-seo.md`).
- **Duplicate content / canonical** — understand canonical pages and how they affect
  crawl/index; consolidate duplicates to one canonical URL.
  https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- **Sitemaps** tell Google which pages matter and prioritize crawling (vital for pages
  not well-linked, or non-text content like images/video). List important/recently-
  updated pages. https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- **Crawlable links** — links must be real `<a href>` so Google can follow them.
  https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- **`rel="nofollow"` / `sponsored` / `ugc`** for paid links, login-gated, or untrusted
  user content — so you don't pass (or absorb) quality signals.
  https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- **JavaScript SEO basics** — for JS-rendered sites, follow Google's JS guidance;
  render-test live pages. https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- **Crawl budget** matters only for very large sites (hundreds of thousands+ of pages);
  use sitemaps + robots.txt to steer it. https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget
- **Indexable file types** — https://developers.google.com/search/docs/crawling-indexing/indexable-file-types

## Redirects, moves & errors
- Permanent move → **301**; temporary → **302** (keeps the old URL crawled). Never
  change a URL without a redirect — you lose ranking history.
  https://developers.google.com/search/docs/crawling-indexing/301-redirects
- A removed page must return a **true 404**, not a **soft 404** (a "not found" page that
  returns 200). Provide a helpful custom 404.
- **Site move** (domain/URL change): implement all 301s + sitemaps, then tell Google via
  Search Console so signals forward.
  https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

## International / multilingual
- Managing multi-regional & multi-lingual sites —
  https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- **hreflang** for localized versions (reciprocal, self-referencing, valid codes,
  separate indexable URL per language) —
  https://developers.google.com/search/docs/specialty/international/localized-versions
- Locale-adaptive pages (content varies by request locale) affect crawling —
  https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages

## Help Google understand the content
- Put key info in **text, not graphics** — text is the safest signal.
- **Structured data** intro & guidelines —
  https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Eligible **rich-result types** (search gallery) — pick the ones that fit the site —
  https://developers.google.com/search/docs/appearance/structured-data/search-gallery

## Search appearance (you can influence, not dictate)
- **Title links** — https://developers.google.com/search/docs/appearance/title-link
- **Snippets** (and limiting/omitting them via meta) —
  https://developers.google.com/search/docs/appearance/snippet
- **Favicon** in results — https://developers.google.com/search/docs/appearance/favicon-in-search
- Image best practices — https://developers.google.com/search/docs/appearance/google-images
- Video best practices — https://developers.google.com/search/docs/appearance/video

## User experience = ranking factor
- **HTTPS** (HTTP gets "not secure" in Chrome) — migrate if still HTTP.
- **Core Web Vitals** report + **PageSpeed Insights** for performance (thresholds in
  `technical-seo.md`). https://pagespeed.web.dev/
- **Mobile-first indexing** — Google crawls with the mobile crawler by default; the site
  must be mobile-friendly. https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing

## How to use this in the workflow
Treat these as the authoritative checklist behind the skill's five phases. When you make
a recommendation, tie it to the specific Google guidance (e.g. "robots.txt won't remove
this from the index — Google says use `noindex`"). For measuring results and verifying
fixes, use Search Console — see `search-console.md`.
