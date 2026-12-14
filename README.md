# SEO And Local SEO Audit

Full SEO for any website: technical audit, keywords, on-page, local SEO, Google Business Profile, structured data and AI search (GEO/AEO).

![license](https://img.shields.io/badge/license-MIT-green) ![language](https://img.shields.io/badge/language-EN-orange) ![format](https://img.shields.io/badge/format-Agent%20Skill%20(SKILL.md)-blue) ![secrets](https://img.shields.io/badge/secrets-gitleaks%20scanned-brightgreen)

## What this is

An **Agent Skill**: a `SKILL.md` file with instructions, plus helper files (`references/`, `scripts/`, `assets/`). It follows the open [Agent Skills](https://agentskills.io) format, so it works with any AI agent or LLM, not one vendor. The agent loads it only when your request matches. The skill's instructions are written in English; the agent answers in your language.

## Features

- Looks outward first: market, competitors and the keywords they win.
- Crawls and audits the site with a bundled script (titles, meta, headings, links, structured data, performance hints), even for JavaScript sites.
- Prioritizes fixes by impact and reach instead of a flat checklist.
- Covers local SEO (Google Business Profile, NAP, local schema) and AI search (GEO/AEO).
- Can apply the fixes directly in your code, then verify them.

## Example prompts

Just ask in plain language, in any language. For example:

> Run a full SEO audit on https://example.com

> Why doesn't my plumbing business show up on Google Maps?

> Add structured data to my service pages

> Make my site easier for ChatGPT and Perplexity to cite

## What you get

An executive summary, a prioritized fix list, and (if you want) the code changes.

## Install

**Any coding agent** (Claude Code, OpenAI Codex, Gemini CLI, Cursor, GitHub Copilot, Windsurf and more), one command:

```bash
npx skills add ahmadabushaar/seo-and-local-seo-audit-Skill
```

**Manually:** clone this repo into your agent's skills folder, for example:

```bash
git clone https://github.com/ahmadabushaar/seo-and-local-seo-audit-Skill.git ~/.claude/skills/seo-expert   # Claude Code
git clone https://github.com/ahmadabushaar/seo-and-local-seo-audit-Skill.git .agents/skills/seo-expert     # Codex and other agents (project folder)
```

**Claude.ai / Claude Desktop:** download this repo as ZIP and upload it under *Settings → Capabilities → Skills*.

**Any chat LLM** (ChatGPT, Gemini, Mistral, local models): paste `SKILL.md` into the system prompt or custom instructions, and attach the files from `references/` when the instructions point to them.

## Before you run it

This skill includes scripts in `scripts/`. Read them before use, like any code you download. See [SECURITY.md](SECURITY.md).

## Works well with

- [website-audit-and-analytics-dashboard-Skill](https://github.com/ahmadabushaar/website-audit-and-analytics-dashboard-Skill)
- [service-website-ux-audit-Skill](https://github.com/ahmadabushaar/service-website-ux-audit-Skill)

## License

MIT.

<div dir="rtl">

## بالعربي

فحص SEO كامل لأي موقع: تقني، كلمات مفتاحية، SEO محلي وGoogle Business Profile، وظهور بمحركات البحث بالذكاء الاصطناعي، مع تطبيق التصليحات.

هاي سكل (Agent Skill) بتشتغل مع أي وكيل ذكاء اصطناعي أو أي LLM، مو بس Claude. ركّبها بأمر واحد: `npx skills add ahmadabushaar/seo-and-local-seo-audit-Skill`، أو انسخ محتوى `SKILL.md` كتعليمات للموديل اللي بتستعملو.

</div>

---

Made by [@ahmadabushaar](https://github.com/ahmadabushaar). More skills: see my profile.
