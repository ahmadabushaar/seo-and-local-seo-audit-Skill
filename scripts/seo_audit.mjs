#!/usr/bin/env node
/**
 * seo_audit.mjs — crawl pages and report what a search engine sees.
 *
 * Sources (pick one):
 *   --sitemap <url>     read URLs from a sitemap.xml and audit each
 *   --urls a,b,c        audit this explicit comma-separated list
 *   --dir <path>        audit built static *.html files in a directory tree
 *
 * Options:
 *   --render            load each URL in a headless browser first (needed for
 *                       client-rendered SPAs). Uses the target project's installed
 *                       `playwright`; falls back to plain fetch if unavailable.
 *   --limit <n>         cap number of pages (default 50)
 *   --json              emit machine-readable JSON instead of the text report
 *
 * No external dependencies (uses Node 18+ global fetch + regex parsing), so it
 * runs against any site/framework. Regex parsing is approximate but reliable for
 * head/meta/heading/alt/JSON-LD signals.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const has = (f) => args.includes(f);
const asJson = has('--json');
const doRender = has('--render');
const limit = parseInt(getArg('--limit', '50'), 10);

// ── tiny HTML helpers (regex-based) ───────────────────────────────────────────
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '').trim() : null;
};
const tagsOf = (html, tagName) =>
  html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) || [];

function extractSeo(html, url) {
  const headMatch = html.match(/<head[\s\S]*?<\/head>/i);
  const head = headMatch ? headMatch[0] : html;

  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? titleM[1].replace(/\s+/g, ' ').trim() : null;

  // meta tags by name / property
  const metas = tagsOf(head, 'meta');
  const metaByName = {};
  const og = {};
  for (const tag of metas) {
    const name = (attr(tag, 'name') || '').toLowerCase();
    const prop = (attr(tag, 'property') || '').toLowerCase();
    const content = attr(tag, 'content');
    if (name) metaByName[name] = content;
    if (prop.startsWith('og:')) og[prop] = content;
  }

  // link tags
  const links = tagsOf(head, 'link');
  let canonical = null;
  const hreflang = [];
  for (const tag of links) {
    const rel = (attr(tag, 'rel') || '').toLowerCase();
    if (rel === 'canonical') canonical = attr(tag, 'href');
    if (rel === 'alternate' && attr(tag, 'hreflang')) hreflang.push(attr(tag, 'hreflang'));
  }

  // headings
  const h1Count = (html.match(/<h1\b[^>]*>/gi) || []).length;

  // images / alt
  const imgs = tagsOf(html, 'img');
  const imgsNoAlt = imgs.filter(t => attr(t, 'alt') === null).length;

  // JSON-LD
  const jsonld = [];
  const ldRe = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let lm;
  while ((lm = ldRe.exec(html))) {
    try {
      const parsed = JSON.parse(lm[1].trim());
      const collect = (o) => {
        if (Array.isArray(o)) return o.forEach(collect);
        if (o && typeof o === 'object') {
          if (o['@type']) jsonld.push(Array.isArray(o['@type']) ? o['@type'].join('/') : o['@type']);
          if (o['@graph']) collect(o['@graph']);
        }
      };
      collect(parsed);
    } catch { jsonld.push('INVALID_JSON'); }
  }

  // visible word count (strip script/style/tags)
  const bodyM = html.match(/<body[\s\S]*?<\/body>/i);
  const body = bodyM ? bodyM[0] : html;
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = text ? text.split(' ').length : 0;

  return {
    url,
    title, titleLen: title ? title.length : 0,
    description: metaByName['description'] ?? null,
    descLen: metaByName['description'] ? metaByName['description'].length : 0,
    robots: metaByName['robots'] ?? null,
    canonical, hreflang,
    h1Count,
    imgTotal: imgs.length, imgsNoAlt,
    og: Object.keys(og),
    jsonld,
    wordCount,
  };
}

// ── page issues from extracted signals ────────────────────────────────────────
function pageIssues(s) {
  const out = [];
  const E = (sev, msg) => out.push({ sev, msg });
  if (!s.title) E('high', 'Missing <title>');
  else if (s.titleLen < 30) E('med', `Title short (${s.titleLen} chars) — aim 50–60`);
  else if (s.titleLen > 65) E('med', `Title long (${s.titleLen} chars) — may truncate (~60)`);
  if (!s.description) E('high', 'Missing meta description');
  else if (s.descLen < 70) E('low', `Meta description short (${s.descLen}) — aim 140–160`);
  else if (s.descLen > 165) E('low', `Meta description long (${s.descLen}) — may truncate (~160)`);
  if (s.robots && /noindex/i.test(s.robots)) E('high', `Page is noindex ("${s.robots}")`);
  if (!s.canonical) E('med', 'No canonical link');
  if (s.h1Count === 0) E('high', 'No <h1>');
  else if (s.h1Count > 1) E('med', `${s.h1Count} <h1> tags (should be exactly 1)`);
  if (s.imgsNoAlt > 0) E('med', `${s.imgsNoAlt}/${s.imgTotal} images missing alt`);
  if (s.jsonld.length === 0) E('med', 'No JSON-LD structured data');
  if (s.jsonld.includes('INVALID_JSON')) E('high', 'Invalid JSON-LD (won’t parse)');
  if (s.og.length === 0) E('low', 'No Open Graph tags (poor social/link previews)');
  if (s.wordCount > 0 && s.wordCount < 120) E('med', `Thin content (~${s.wordCount} words)`);
  if (s.wordCount === 0) E('high', 'No rendered text — likely client-rendered shell (try --render)');
  return out;
}

// ── fetching ──────────────────────────────────────────────────────────────────
async function fetchHtml(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'seo-audit-bot/1.0' }, redirect: 'follow' });
  return { status: res.status, html: await res.text(), finalUrl: res.url };
}

async function getRenderer() {
  if (!doRender) return null;
  try {
    const { chromium } = await import(path.join(process.cwd(), 'node_modules', 'playwright', 'index.js'));
    const browser = await chromium.launch();
    return {
      browser,
      async render(url) {
        const page = await browser.newPage();
        const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
        const html = await page.content();
        await page.close();
        return { status: resp ? resp.status() : 0, html, finalUrl: url };
      },
    };
  } catch {
    console.error('[warn] --render requested but playwright not found in project; falling back to fetch.\n');
    return null;
  }
}

// ── source resolution ─────────────────────────────────────────────────────────
async function urlsFromSitemap(sitemapUrl) {
  const { html } = await fetchHtml(sitemapUrl);
  return [...html.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(m => m[1].trim());
}
function htmlFilesIn(dir, acc = []) {
  for (const e of readdirSync(dir)) {
    const full = path.join(dir, e);
    if (e === 'node_modules' || e.startsWith('.')) continue;
    if (statSync(full).isDirectory()) htmlFilesIn(full, acc);
    else if (e.endsWith('.html')) acc.push(full);
  }
  return acc;
}

// ── content-duplication + internal-link analysis ──────────────────────────────
// These catch the two signals behind GSC "Discovered/Crawled – currently not
// indexed": (1) templated near-duplicate pages (programmatic city/service clones
// that swap only a name), and (2) pages reachable only from the sitemap with no /
// few internal links (orphans). See references/local-seo.md and search-console.md.
function bodyTextOf(html) {
  const bodyM = html.match(/<body[\s\S]*?<\/body>/i);
  const body = bodyM ? bodyM[0] : html;
  return body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
// Set of k-word shingles (sequences). Shingles discriminate templated bodies from
// genuinely distinct ones far better than a bag-of-words set, which shared nav/footer
// inflates toward 100% on every multi-page site.
function shingles(text, k = 5) {
  const w = text.split(' ').filter(Boolean);
  const s = new Set();
  if (w.length < k) { if (w.length) s.add(w.join(' ')); return s; }
  for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(' '));
  return s;
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0; const [small, big] = a.size < b.size ? [a, b] : [b, a];
  for (const x of small) if (big.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}
// Normalize any page URL or built-file path to a comparable route key, so an <a href>
// can be matched to the page it targets (de/baustellenreinigung-bochum etc.).
function pageKey(u) {
  let s = String(u).replace(/\\/g, '/');
  s = s.replace(/^https?:\/\/[^/]+/i, '');               // strip protocol + host
  s = s.replace(/^.*?\/(dist|build|out|public|www)\//i, '/'); // strip up to build-root for file paths
  s = s.split(/[?#]/)[0];                                 // drop query/hash
  s = s.replace(/\.html?$/i, '').replace(/\/index$/i, '');
  return s.replace(/^\/+|\/+$/g, '').toLowerCase();
}
function internalLinkKeys(html, origin) {
  const keys = new Set();
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')/gi)) {
    const h = (m[2] ?? m[3] ?? '').trim();
    if (!h || /^(#|mailto:|tel:|javascript:|data:)/i.test(h)) continue;
    if (/^https?:\/\//i.test(h)) { if (origin && h.toLowerCase().startsWith(origin.toLowerCase())) keys.add(pageKey(h)); continue; }
    if (h.startsWith('/')) keys.add(pageKey(h));          // root-relative internal link
  }
  return keys;
}

// Which AI search/citation crawlers are blocked (Disallow: /) in robots.txt.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Bingbot'];
function aiBotsBlocked(robots) {
  // split into groups starting at each User-agent line
  const lines = robots.split(/\r?\n/);
  const blocked = [];
  for (const bot of AI_BOTS) {
    let inGroup = false, disallowAll = false;
    for (const line of lines) {
      const ua = line.match(/^\s*User-agent:\s*(.+?)\s*$/i);
      if (ua) { inGroup = ua[1].toLowerCase() === bot.toLowerCase() || ua[1] === '*'; continue; }
      if (inGroup && /^\s*Disallow:\s*\/\s*$/i.test(line)) disallowAll = true;
      if (inGroup && /^\s*Allow:\s*\/\s*$/i.test(line)) disallowAll = false;
    }
    if (disallowAll) blocked.push(bot);
  }
  return blocked;
}

// ── site-wide checks ──────────────────────────────────────────────────────────
async function siteChecks(origin) {
  const out = [];
  try {
    const r = await fetchHtml(new URL('/robots.txt', origin).href);
    if (r.status !== 200) out.push({ sev: 'med', msg: 'robots.txt not found (200 expected)' });
    else {
      if (/^\s*Disallow:\s*\/\s*$/im.test(r.html)) out.push({ sev: 'high', msg: 'robots.txt blocks the whole site (Disallow: /)' });
      if (!/Sitemap:/i.test(r.html)) out.push({ sev: 'low', msg: 'robots.txt does not reference a Sitemap:' });
      const blocked = aiBotsBlocked(r.html);
      if (blocked.length) out.push({ sev: 'med', msg: `AI crawlers blocked (can't be cited by them): ${blocked.join(', ')} — see geo-aeo.md` });
    }
  } catch { out.push({ sev: 'low', msg: 'Could not fetch robots.txt' }); }
  // llms.txt (optional GEO signal)
  try {
    const l = await fetchHtml(new URL('/llms.txt', origin).href);
    if (l.status !== 200) out.push({ sev: 'low', msg: 'No /llms.txt (optional — a content map some AI engines read)' });
  } catch { /* ignore */ }
  return out;
}

// ── main ──────────────────────────────────────────────────────────────────────
(async () => {
  const sitemap = getArg('--sitemap', null);
  const urlsArg = getArg('--urls', null);
  const dir = getArg('--dir', null);

  let pages = []; // { url, html, status }
  const renderer = await getRenderer();

  if (dir) {
    for (const f of htmlFilesIn(path.resolve(dir)).slice(0, limit)) {
      pages.push({ url: f, html: readFileSync(f, 'utf8'), status: 200 });
    }
  } else {
    let urls = [];
    if (sitemap) urls = await urlsFromSitemap(sitemap);
    else if (urlsArg) urls = urlsArg.split(',').map(s => s.trim()).filter(Boolean);
    else { console.error('Provide --sitemap, --urls or --dir. See header for usage.'); process.exit(2); }
    urls = urls.slice(0, limit);
    for (const url of urls) {
      try {
        const r = renderer ? await renderer.render(url) : await fetchHtml(url);
        pages.push({ url, html: r.html, status: r.status });
      } catch (e) { pages.push({ url, html: '', status: 0, error: String(e.message || e) }); }
    }
  }
  if (renderer) await renderer.browser.close();

  // analyze
  const results = pages.map(p => {
    if (!p.html) return { seo: { url: p.url }, issues: [{ sev: 'high', msg: `Could not load (status ${p.status}${p.error ? ', ' + p.error : ''})` }] };
    const seo = extractSeo(p.html, p.url);
    return { seo, issues: pageIssues(seo), status: p.status };
  });

  // duplicate titles / descriptions
  const dupT = {}, dupD = {};
  for (const r of results) {
    if (r.seo.title) (dupT[r.seo.title] ??= []).push(r.seo.url);
    if (r.seo.description) (dupD[r.seo.description] ??= []).push(r.seo.url);
  }
  const dupTitles = Object.entries(dupT).filter(([, u]) => u.length > 1);
  const dupDescs = Object.entries(dupD).filter(([, u]) => u.length > 1);

  // near-duplicate content clusters + internal-link / orphan analysis
  const firstHttp = pages.find(p => /^https?:/i.test(p.url));
  const origin = firstHttp ? new URL(firstHttp.url).origin : null;
  let nearDup = [];       // [{ url, simTo, sim }]
  let orphans = [];       // [{ url, inbound }]
  if (pages.length >= 3 && pages.length <= 500) {
    const ok = pages.filter(p => p.html);
    const sigs = ok.map(p => shingles(bodyTextOf(p.html)));
    // near-duplicate: each page's max body-shingle Jaccard vs any other page
    const SIM = 0.80;
    for (let i = 0; i < ok.length; i++) {
      let best = 0, bestJ = -1;
      for (let j = 0; j < ok.length; j++) {
        if (i === j) continue;
        const s = jaccard(sigs[i], sigs[j]);
        if (s > best) { best = s; bestJ = j; }
      }
      if (best >= SIM) nearDup.push({ url: ok[i].url, simTo: bestJ >= 0 ? ok[bestJ].url : null, sim: best });
    }
    // internal inbound-link count per page (orphans drive "Discovered – not indexed")
    const keys = ok.map(p => pageKey(p.url));
    const known = new Set(keys);
    const linkSets = ok.map(p => internalLinkKeys(p.html, origin));
    const inbound = Object.fromEntries(keys.map(k => [k, 0]));
    linkSets.forEach((set, i) => { for (const k of set) if (known.has(k) && k !== keys[i]) inbound[k]++; });
    const isNoindex = (html) => /<meta\b[^>]*\bname=["']robots["'][^>]*noindex/i.test(html);
    orphans = ok
      .map((p, i) => ({ url: p.url, key: keys[i], inbound: inbound[keys[i]], noindex: isNoindex(p.html) }))
      .filter(o => o.inbound <= 1 && o.key && !o.noindex)
      .sort((a, b) => a.inbound - b.inbound);
  }

  // site-wide
  let site = [];
  if (firstHttp) { try { site = await siteChecks(origin); } catch { /* ignore */ } }

  if (asJson) {
    console.log(JSON.stringify({ pages: results, dupTitles, dupDescs, nearDup, orphans, site }, null, 2));
    return;
  }

  // text report
  const sevRank = { high: 0, med: 1, low: 2 };
  const icon = { high: '🔴', med: '🟡', low: '⚪' };
  let totals = { high: 0, med: 0, low: 0 };
  console.log(`\n=== SEO AUDIT · ${results.length} pages ===\n`);
  for (const r of results) {
    const s = r.seo;
    console.log(`── ${s.url}`);
    if (s.title !== undefined) {
      console.log(`   title: ${s.title ? `"${s.title}" (${s.titleLen})` : '—'}`);
      console.log(`   desc:  ${s.description ? `(${s.descLen} chars)` : '—'}   h1:${s.h1Count ?? '?'}   words:${s.wordCount ?? '?'}   jsonld:[${(s.jsonld||[]).join(', ') || '—'}]`);
    }
    for (const i of (r.issues || []).sort((a, b) => sevRank[a.sev] - sevRank[b.sev])) {
      console.log(`   ${icon[i.sev]} ${i.msg}`);
      totals[i.sev]++;
    }
    console.log('');
  }

  if (dupTitles.length || dupDescs.length || site.length || nearDup.length || orphans.length) {
    console.log('=== SITE-WIDE ===');
    for (const i of site) { console.log(`   ${icon[i.sev]} ${i.msg}`); totals[i.sev]++; }
    for (const [t, u] of dupTitles) { console.log(`   🟡 Duplicate title on ${u.length} pages: "${t.slice(0, 60)}"`); totals.med++; }
    for (const [, u] of dupDescs) { console.log(`   🟡 Duplicate meta description on ${u.length} pages`); totals.med++; }
    if (nearDup.length) {
      console.log(`   🟡 ${nearDup.length} page(s) are near-duplicates (≥80% body overlap) — templated/"doorway" content; Google parks these in "Discovered – currently not indexed". Add unique per-page content (see local-seo.md). e.g.:`);
      for (const d of nearDup.slice(0, 4)) console.log(`        • ${pageKey(d.url)}  ~${(d.sim * 100).toFixed(0)}% like ${pageKey(d.simTo)}`);
      totals.med++;
    }
    if (orphans.length) {
      console.log(`   🟡 ${orphans.length} indexable page(s) have ≤1 internal inbound link (near-orphan) — reachable mainly via the sitemap, which Google deprioritizes ("Discovered – currently not indexed"). Cross-link them (see local-seo.md / search-console.md). e.g.:`);
      for (const o of orphans.slice(0, 6)) console.log(`        • ${pageKey(o.url)}  (${o.inbound} inbound)`);
      totals.med++;
    }
    console.log('');
  }

  console.log(`SUMMARY  🔴 ${totals.high} high   🟡 ${totals.med} medium   ⚪ ${totals.low} low`);
  console.log('Fix order: high → medium → low. See the skill references for the "why" behind each.\n');
})();
