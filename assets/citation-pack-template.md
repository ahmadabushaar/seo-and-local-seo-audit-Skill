# Citation Pack — <Business Name>

A single source of truth for getting listed consistently across directories, maps, and AI
surfaces. Fill every `<…>` once, then **copy verbatim** into each platform. Consistency is the
whole point — see `references/citations-directories.md` §2. Never enter anything you can't verify.

---

## 1. Canonical NAP record (copy these EXACTLY everywhere)

| Field | Value | Format rule (decide once, never vary) |
|---|---|---|
| **Business name** | `<Legal or trading name>` | One spelling everywhere; decide GmbH/e.K./none up front |
| **Street + no.** | `<Straße + Hausnummer>` | One abbreviation style ("Straße" *or* "Str.", not both) |
| **Postal code + city** | `<PLZ Stadt>` | — |
| **Country** | `Deutschland` | — |
| **Phone** | `<+49 … or 0…>` | One format everywhere (recommend international `+49`) |
| **Email** | `<contact email>` | — |
| **Website** | `<https://…>` | One canonical form (with/without `www`, trailing slash) |
| **Primary category** | `<e.g. Elektriker / Electrician>` | Match the platform's nearest category + your real licence |
| **Secondary categories** | `<…>` | Only ones you truthfully serve |
| **Service area(s)** | `<cities / radius>` | The towns actually served |
| **Opening hours** | `<Mo–Fr …; Sa …>` | Keep current incl. holidays |
| **Founded** | `<year>` | — |
| **Geo (lat,lng)** | `<lat, lng>` | For `LocalBusiness` schema |

> **Licensing check before you publish (esp. trade portals):** only claim qualifications that are
> truthfully held and documented. If this is a Kleingewerbe that is **not** a Meisterbetrieb / not
> in the Handwerksrolle, do **not** use "Meisterbetrieb / zugelassen / eingetragen / Meister-".
> See `references/citations-directories.md` §6. When unsure, leave it out and ask.

---

## 2. Listing copy (paste the length each platform allows)

Keep all three saying the same true things; vary only length. No keyword stuffing, no invented
claims. Include the city for local relevance.

**Short (~160 characters):**
> `<One sentence: what you do + main service + city. e.g. "Elektroinstallation, Wallbox & Smart
> Home für <Stadt> und Umgebung — schnelle Termine, faire Festpreise.">`

**Medium (~300–400 characters):**
> `<2–3 sentences: services, area served, what makes you reliable (response time, fixed prices,
> guarantee) — only true claims.>`

**Long (~600–1000 characters):**
> `<Full paragraph: services list, service area/cities, how you work, real differentiators,
> contact invitation. Truthful, human-readable, no qualification claims you can't document.>`

**Services list (reuse across platforms):**
- `<Service 1>`
- `<Service 2>`
- `<Service 3>`
- `<…>`

**`sameAs` URLs (also put these in Organization/LocalBusiness JSON-LD — see `structured-data.md`):**
`<GBP URL>`, `<LinkedIn>`, `<Instagram>`, `<YouTube>`, `<ProvenExpert/Trustpilot>`,
`<Facebook>`, `<Wikidata if any>`

---

## 3. Directory tracker

Status: ☐ not started · ◐ submitted/pending · ✅ live & verified. "NAP match" = does the live
listing match §1 byte-for-byte? Fix any ✗ first — wrong listings hurt more than missing ones.
**Prio** = submit order (P1 first, then P2, P3). **Paid?** = Free / Freemium / Lead-fee — adjust to
the current plan; you do **not** need paid tiers to get most of the value.

| # | Platform | Tier | Prio | Listing URL | Status | NAP match | Paid? | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | Google Business Profile | 0 | P1 | `<url>` | ☐ | — | Free | Biggest lever; fill 100%; collect reviews |
| 2 | Bing Places | 0 | P1 | `<url>` | ☐ | — | Free | Import from Google; route to Copilot/ChatGPT |
| 3 | Apple Business Connect | 0 | P1 | `<url>` | ☐ | — | Free | Apple Maps / Siri |
| 4 | Gelbe Seiten | 1 | P1 | `<url>` | ☐ | — | Free | Largest DE directory; basic listing free |
| 5 | Das Örtliche | 1 | P1 | `<url>` | ☐ | — | Free | |
| 6 | Das Telefonbuch | 1 | P1 | `<url>` | ☐ | — | Free | |
| 7 | 11880.com | 1 | P1 | `<url>` | ☐ | — | Freemium | Verify existing entry matches §1 |
| 8 | Cylex | 1 | P2 | `<url>` | ☐ | — | Free | |
| 9 | GoLocal | 1 | P2 | `<url>` | ☐ | — | Free | |
| 10 | Yelp DE | 1 | P2 | `<url>` | ☐ | — | Freemium | Feeds Apple Maps |
| 11 | meinestadt.de | 1 | P2 | `<url>` | ☐ | — | Free | |
| 12 | Stadtbranchenbuch | 1 | P2 | `<url>` | ☐ | — | Free | |
| 13 | IHK directory | 1 | P2 | `<url>` | ☐ | — | Member | Authoritative registry |
| 14 | HWK / Innung directory | 1/3 | P3 | `<url>` | ☐ | — | Member | Only if eligible (see caveat) |
| 15 | ProvenExpert | 2 | P2 | `<url>` | ☐ | — | Freemium | Reviews + badge |
| 16 | Trustpilot | 2 | P2 | `<url>` | ☐ | — | Freemium | Read by AI engines |
| 17 | WerKenntDenBesten | 2 | P3 | `<url>` | ☐ | — | Free | Tied to 11880 |
| 18 | MyHammer | 3 | P3 | `<url>` | ☐ | — | Lead-fee | Trade — check licensing |
| 19 | Blauarbeit | 3 | P3 | `<url>` | ☐ | — | Lead-fee | Trade — check licensing |
| 20 | Check24 Profis | 3 | P3 | `<url>` | ☐ | — | Lead-fee | Trade — check licensing |
| 21 | OpenStreetMap | 4 | P2 | `<url>` | ☐ | — | Free | Feeds many apps |
| 22 | Foursquare | 4 | P3 | `<url>` | ☐ | — | Free | |
| 23 | `<add more / secondary directories>` | | P3 | `<url>` | ☐ | — | Free | GoYellow, Hotfrog, Branchen-Info, YellowMap, Firmenwissen… |

---

## 4. Content syndication tracker (republish best content with canonical → your site)

Only after the original is published on your site **and indexed**. Set `rel="canonical"` to the
original wherever the platform supports it. See `references/citations-directories.md` §8.

| Original page (on your site) | Republished on | Canonical set? | URL | Notes |
|---|---|---|---|---|
| `<your article URL>` | Medium | ☐ | `<url>` | Supports canonical |
| `<your article URL>` | LinkedIn Article | ☐ | `<url>` | |
| `<topic>` | YouTube (how-to / before-after) | n/a | `<url>` | Strongest AI-citation signal |
| `<question>` | Reddit / Quora | n/a | `<url>` | Post original short-form, be useful |
| `<news>` | PR distribution | n/a | `<url>` | Reach/mentions, not a backlink |
