# Measure & maintain with Google Search Console (GSC)

SEO isn't done at deploy — it's measured and maintained. Google Search Console is the
ground truth for how a site actually performs in Search (the only source of real
impressions/clicks/positions and of how Google indexed each page). The code can't
"connect" GSC for the user, so your job is to: make the site verifiable, tell the user
exactly which reports to watch and what each means, and use GSC concepts to verify your
fixes worked.

> Google's own caution: **read a tool's documentation fully at least once before using
> it.** Misunderstanding GSC reports leads to wrong conclusions and wasted effort.

## Setup the user must do (off-code — flag it)
1. Create a **Search Console** property (Domain property covers all subdomains/protocols;
   verify via DNS) — https://search.google.com/search-console
2. **Submit the sitemap** (Sitemaps report) so Google discovers/prioritizes pages.
3. After a fix, use **URL Inspection → "Request indexing"** for key URLs.

## The reports that matter (and how to read them)
- **Performance** — the core report: **impressions** (times a URL appeared in results),
  **clicks**, **average position**, and **CTR**. Filter by query, page, country, device.
  - *Impressions but low CTR* → your title/meta/snippet aren't compelling (or position is
    low) — work on `onpage-seo.md` titles/descriptions and rich results.
  - *No impressions for a target query* → you're not ranking/indexed for it → content/
    intent gap or an indexing problem.
  - Note how Google counts impressions/clicks/position (they're per-query, position is
    the topmost ranking of the URL) — read the metric definitions before drawing
    conclusions. https://support.google.com/webmasters/answer/7042828
- **Page Indexing (Coverage)** — which pages are indexed vs excluded and **why**. This is
  where the **CSR trap** and **canonical/slug** bugs show up. Decode the common exclusion
  reasons before "fixing" — several are *intended* and need no code change:

  | Reason (EN / DE) | What it means | Action |
  |---|---|---|
  | **Excluded by 'noindex'** / *Durch "noindex" ausgeschlossen* | Page has a noindex tag | **Often correct** — forms, `/anfrage`, wizards, thank-you, admin, search pages *should* be noindex. Only a bug if a real content page is here. |
  | **Page with redirect** / *Seite mit Weiterleitung* | URL 301s elsewhere | **Benign** if intended (root `/`→`/de`, `www`→non-www, http→https). |
  | **Duplicate, Google chose different canonical** / *Duplikat …* | Google indexed a different URL as canonical | If your `rel=canonical` + 301s are already correct, this is usually a **historical record** that resolves itself — hit **Validate Fix** and wait. Only act if the chosen canonical is genuinely wrong. |
  | **Alternate page with proper canonical tag** | Correctly consolidated duplicate (e.g. hreflang variant) | **Benign** — working as intended. |
  | **Discovered – currently not indexed** / *Gefunden – zurzeit nicht indexiert* | Google knows the URL (usually from the sitemap) but **hasn't crawled it** | **Real, common issue.** Causes: near-duplicate/"doorway" content, **orphan** pages (sitemap-only, few internal links), and low domain authority/crawl budget on new sites. Fix per `local-seo.md` §3a; then Request indexing + build authority. |
  | **Crawled – currently not indexed** / *Gecrawlt – zurzeit nicht indexiert* | Crawled but withheld from the index | Quality/value judgement — thin, duplicate, or low-demand pages. Improve uniqueness/depth/intent or consolidate. |
  | **Blocked by robots.txt** | Disallowed from crawling | Intended? If not, unblock. Note: robots.txt blocks *crawling*, not indexing — use `noindex` to deindex. |
  | **Soft 404 / Not found (404) / Server error** | Broken or empty page | Fix the route or return a real status; remove dead URLs from the sitemap. |

  When a big batch sits in **Discovered/Crawled – not indexed** on a local/programmatic
  site, suspect doorway duplication + orphaning first; the bundled `seo_audit.mjs` flags
  both. Don't burn effort on the *benign* rows above.
- **URL Inspection** — for a single URL: is it indexed, what's the Google-selected
  canonical, and **"Test live URL" → View rendered HTML/screenshot**. This is the
  definitive check that Googlebot sees your content (not an empty SPA shell). Use it to
  *verify* a rendering/canonical fix landed.
- **Sitemaps** — submission status and errors.
- **Core Web Vitals** — field (real-user) LCP/INP/CLS grouped by URL pattern; pair with
  PageSpeed Insights for lab diagnostics.
- **Enhancements / rich-result reports** — validity of your structured data
  (Breadcrumb, FAQ, Merchant/Review, etc.) and eligibility for rich results. Check here
  after adding JSON-LD (`structured-data.md`), alongside the Rich Results Test.
- **Removals**, **Manual Actions**, **Security Issues** — check Manual Actions/Security
  if traffic collapses; a manual action (e.g. for fake structured data or spam) must be
  fixed and reconsidered.
  Full report list: https://support.google.com/webmasters/answer/9128669

## A maintenance loop to hand the user
1. **Index check** — Page Indexing report has no unexpected exclusions; key URLs show
   "indexed" in URL Inspection with the *correct* Google-selected canonical.
2. **Render check** — URL Inspection "Test live URL" shows the real content + meta (not
   the shell) — confirms the SPA/prerender fix.
3. **Rankings/CTR** — Performance report: track target queries' impressions, position,
   and CTR over weeks; improving titles/snippets and earning links/reviews moves these.
4. **Vitals & enhancements** — keep CWV "good" and structured-data reports valid.
5. Iterate: GSC shows the queries you *almost* rank for → make/upgrade the page that best
   answers them.

## What the skill can do vs. what needs the user
- **Skill (in code):** make pages indexable & render server-side, fix canonicals/sitemap/
  hreflang, add valid structured data, fix titles/meta — i.e. make the site *measurable
  and correct* so GSC reports turn green.
- **User (in GSC + off-site):** verify the property, submit sitemap, request indexing,
  monitor Performance/Coverage, claim the Google Business Profile, earn reviews/links.
Be explicit about this split in your final report.

## Further reading (Google)
- Search Console help / reports — https://support.google.com/webmasters/answer/9133276
- Using Search Console (for developers) —
  https://developers.google.com/search/docs/monitor-debug/search-console-start
- Search Central help hub — https://developers.google.com/search/help
