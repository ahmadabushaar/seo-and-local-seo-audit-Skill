# GEO / AEO — getting cited by AI answer engines

Search is no longer just ten blue links. A large and growing share of queries are
answered by **AI answer engines** — Google AI Overviews, ChatGPT (search), Perplexity,
Gemini, Microsoft Copilot, Claude. **GEO** (Generative Engine Optimization) / **AEO**
(Answer Engine Optimization) is the practice of making your content the *source the AI
cites*. Traditional SEO gets you **ranked**; GEO gets you **cited**.

Why it matters now: AI Overviews appear in a large fraction of Google searches and cut
click-through to sites significantly — if you're not the cited source, you're invisible
even when you "rank". And only a small overlap exists between who ranks #1 and who gets
cited, so a well-structured page can be cited even from page 2–3.

## The one principle, then the platform nuances

**Write for people, organize for extraction.** AI engines pull *passages*, not pages.
The same patterns that make content genuinely clear and helpful also make it
extractable. Google is explicit: don't write separate "content for AI" or chunk
artificially — that risks the *scaled-content-abuse* spam policy — and no special markup
is required for AI Overviews; they run on the same core ranking + E-E-A-T systems. So:
for **Google AI Overviews**, do excellent normal SEO (E-E-A-T, original info, semantic
HTML, schema, clean indexability). For **ChatGPT / Perplexity / Copilot / Claude**, you
*also* layer on extractable structure and machine-readable access. When in doubt:
"answer first, be specific, cite sources, stay current."

## Three baseline requirements (all engines)

1. **Be in their index** — each uses a different backend (Google, Bing, Brave, or own).
2. **Be crawlable by AI bots** — if robots.txt blocks the bot, that engine can't cite
   you. Allow the AI user-agents (below).
3. **Be extractable** — self-contained passages with clear structure, not walls of text
   that only make sense in page context.

## Allowing AI crawlers in robots.txt (codeable — do this)

```
# Search/citation crawlers — allow to be eligible for AI answers
User-agent: GPTBot            # OpenAI / ChatGPT
User-agent: OAI-SearchBot     # ChatGPT search
User-agent: ChatGPT-User      # ChatGPT browsing
User-agent: PerplexityBot     # Perplexity
User-agent: ClaudeBot         # Anthropic Claude
User-agent: anthropic-ai      # Claude (alternate)
User-agent: Google-Extended   # Gemini + AI Overviews (does NOT affect normal Search)
User-agent: Bingbot           # Copilot (via Bing)
Allow: /
```
Note the training-vs-search distinction: blocking **CCBot** (Common Crawl) avoids
*training* use without losing any AI-search citations. `Google-Extended`/`GPTBot` cover
both — blocking them to avoid training also forfeits AI-citation eligibility; surface
that trade-off to the user rather than deciding silently.

Optionally add an **`/llms.txt`** (a Markdown map of your key content for LLMs) — some
engines read it; it's cheap and harmless.

## Citability — how to write the passages AI extracts

- **Answer first.** Open each section with a direct, self-contained answer in **~40–60
  words** that stands alone without the surrounding page. Optimal citable passage length
  is roughly **130–170 words**.
- **Question-based headings.** Use the literal questions people ask as `H2`/`H3`
  ("What does a Wallbox installation cost?", "How long does it take?").
- **Standalone definitions** (25–50 words): "**[Term]** is [category] that [function],
  [key characteristic]." Definitions are prime citation targets.
- **Quotable, sourced facts.** Specific statistics, dated, with a named source — these
  get pulled far more than vague claims. Add original data where you have it.
- **Structure for machines:** Q&A blocks, comparison **tables**, **numbered** steps for
  processes, short paragraphs. Add **FAQPage** JSON-LD for real on-page Q&A
  (`structured-data.md`) — Perplexity especially favors it.
- **Freshness.** Show and maintain publish/updated dates; ChatGPT cites recently-updated
  content far more often. Keep competitive pages current.
- **Match the answer format.** Content whose style/structure matches how the engine
  itself answers is the single strongest citation signal — write the way the answer
  would be written.

## What matters per platform (optimize where your audience is)

| Engine | Backend | Biggest levers |
|---|---|---|
| **Google AI Overviews** | Google index | Strong E-E-A-T + **schema** (Article/FAQ/HowTo/Product), cited sources in-text, topical clusters, author credentials. Triggers most on "what is"/"how to". |
| **ChatGPT** | Bing-based + training | **Domain authority/backlinks**, **freshness** (update monthly), answer-format match, verifiable stats, clean heading hierarchy. |
| **Perplexity** | Own + Google, reranked | **FAQ schema**, **public PDFs** (whitepapers/reports), publishing velocity, self-contained paragraphs, topical depth. Allow `PerplexityBot`. |
| **Copilot** | Bing | Submit to **Bing Webmaster Tools**, **IndexNow**, sub-2s page speed, LinkedIn/GitHub presence, explicit entity definitions. |
| **Claude** | Brave Search | Appear in **Brave** results, allow `ClaudeBot`/`anthropic-ai`, maximize **factual density** + named sources (Claude cites selectively, rewards precision). |

## Query fan-out → win the cluster, not the keyword

Google's AI generates several related sub-queries behind one search and synthesizes
across them. So narrow one-page-per-keyword targeting underperforms; **comprehensive
topical coverage** (a pillar page + cluster answering the sub-questions) gets retrieved
for the fan-out variants too. When planning a page, brainstorm the 5–10 related
questions the AI will fan out to and make sure the page/site covers them
(see `content-strategy.md`).

## Brand-mention / off-domain signals

AI engines cite third-party sources heavily (Wikipedia, Reddit, YouTube, review sites)
— often more than your own domain. Strong correlations with AI citation: **YouTube
mentions** (strongest), **Reddit** presence, an accurate **Wikipedia** entity, and being
referenced on authoritative sites. Backlinks alone correlate weakly for AI citation
(though they still drive traditional ranking and ChatGPT trust). So GEO authority work
overlaps with `offpage-authority.md`: earn genuine third-party mentions and an accurate
entity footprint — not just links.

## AI Overview recovery (when AI is eating your clicks)

If AI Overviews answer your head queries and clicks drop, run a 4-step loop:
1. **Measure** — which queries now show an AIO; are you cited; who is.
2. **Diagnose** — is your content extractable (answer-first, structured, sourced)? Are
   you even crawlable by the AI bots? Schema present?
3. **Rewrite** — add the direct answer block, sourced stats, FAQ schema, fresh date;
   cover the fan-out sub-questions.
4. **Monitor** — re-check citation presence over the following weeks.

## llms.txt — give AI a map of your site (codeable)

`/llms.txt` (proposed 2024, adoption growing) is a root-level Markdown file that tells AI
systems what's most useful on your site — the inverse of robots.txt. It speeds AI
comprehension, lets you shape which pages/facts it sees first, improves citation
accuracy, and reduces hallucination about your business. As of early 2026 very few sites
have one, so it's a cheap differentiator. Format (must live at `https://domain/llms.txt`):

```markdown
# [Site / Business Name]

> [One sentence on what the business does, <200 chars — include the location for a local business.]

## Docs
- [Page Title](https://example.com/page): concise description of what it covers and why it matters.
- [Service: Wallbox Installation](https://example.com/leistungen/wallbox-installation): residential & commercial wallbox installation in Musterstadt and surrounding cities.

## Optional
- [Less critical page](https://example.com/optional): description.
```
Generate it from the site's real pages (titles + canonical URLs + a true one-line
description each). State key facts explicitly (services, cities served, NAP) — that's
what reduces AI getting your business wrong. State only **documented** qualifications:
don't assert "Meisterbetrieb / zugelassen / eingetragen" unless it's literally true and on
file, since AI engines will repeat whatever you put here (the licensing caveat in
`citations-directories.md` §6).

## Scoring GEO readiness (use to prioritize, not as gospel)

When you want a single number to track, score 0–100 as a weighted blend — it makes gaps
concrete and comparable over time:

| Category | Weight | What it measures |
|---|---|---|
| AI citability | 25% | Answer-first blocks, ~130–170-word self-contained passages, question headings, sourced stats |
| Brand authority | 20% | Third-party mentions/entity (Wikipedia, YouTube, Reddit), `sameAs`, reviews |
| Content & E-E-A-T | 20% | Original, expert, first-hand, intent-matched depth |
| Technical foundations | 15% | Crawlable + **rendered** for bots, fast, clean indexability |
| Structured data | 10% | FAQ/Article/Organization/LocalBusiness JSON-LD present & valid |
| Platform optimization | 10% | AI-bot access, llms.txt, per-engine levers (Bing/Brave presence, freshness) |

Rough reading: 90–100 excellent (likely cited) · 75–89 good · 60–74 fair · 40–59 poor ·
<40 largely invisible to AI. For citability of a single passage, reward: a definition or
direct answer in the first ~60 words, self-containment (low pronoun density, named
entities), short clear sentences, statistical density with sources, and original-research
signals. Use the score to *rank fixes*, not to replace judgment.

## What GEO can and can't do from code

- **In code:** AI-bot access in robots.txt, `llms.txt`, FAQ/Article/HowTo schema,
  answer-first passage structure, question headings, comparison tables, freshness dates,
  semantic HTML, and (critically) **server-rendered content** so AI crawlers see it at
  all (the CSR trap in `technical-seo.md` blocks AI citation just like it blocks Google).
- **Needs the user / off-site:** building real authority and brand mentions (YouTube,
  Reddit, Wikipedia, digital PR), Bing Webmaster Tools, and earning the third-party
  citations the engines lean on. Be explicit about the split.
