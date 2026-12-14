# Structured data (Schema.org / JSON-LD)

Structured data tells Google exactly what a page *is* (a business, a service, an FAQ, an
article) in a machine-readable way. It rarely changes rank directly, but it unlocks
**rich results** (star ratings, FAQ accordions, business info panels, breadcrumbs) that
dramatically raise click-through at the same position — cheap, high-visibility wins.

**Format:** always JSON-LD in a `<script type="application/ld+json">` in `<head>` (or
body). Preferred by Google over microdata. Multiple blocks are fine; or combine with
`@graph`.

**Golden rule:** structured data must describe content **actually visible on the page**
and must be **true**. Marking up reviews you don't have, fake offers, or hidden content
is a manual-action risk. Validate every block with Google's Rich Results Test and the
Schema.org validator after adding it.

## Table of contents
- Organization (every site, once — homepage)
- LocalBusiness (local businesses — the big one)
- Service (each service page)
- BreadcrumbList (any page with a hierarchy)
- FAQPage (pages with real Q&A)
- Article / BlogPosting (blog/news)
- Review / AggregateRating (only for genuine reviews)

---

## Organization — site identity (homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Elektro GmbH",
  "url": "https://example-elektro.de",
  "logo": "https://example-elektro.de/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/...",
    "https://www.instagram.com/..."
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+49-30-0000000",
    "contactType": "customer service",
    "areaServed": "DE",
    "availableLanguage": ["German", "English", "Arabic"]
  }
}
```

## LocalBusiness — the highest-value schema for a local company
Use the most specific subtype if one fits (`Electrician`, `Plumber`, `HVACBusiness`,
`HomeAndConstructionBusiness`…); otherwise `LocalBusiness`. NAP must **exactly** match
the site, Google Business Profile, and every directory (see `local-seo.md`).
```json
{
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "Example Elektro GmbH",
  "image": "https://example-elektro.de/og-image.jpg",
  "url": "https://example-elektro.de",
  "telephone": "+49-30-0000000",
  "email": "info@example-elektro.de",
  "priceRange": "€€",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Musterstraße 1",
    "addressLocality": "Musterstadt",
    "postalCode": "12345",
    "addressRegion": "NRW",
    "addressCountry": "DE"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 52.5200, "longitude": 13.4050 },
  "areaServed": [
    { "@type": "City", "name": "Musterstadt" },
    { "@type": "City", "name": "Nachbarstadt" },
    { "@type": "City", "name": "Beispielort" }
  ],
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "08:00", "closes": "17:00"
  }]
}
```
Fill only fields that are true. Omit `aggregateRating` unless real reviews exist.

## Service — per service page
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Wallbox Installation",
  "provider": { "@type": "Electrician", "name": "Example Elektro GmbH" },
  "areaServed": { "@type": "City", "name": "Musterstadt" },
  "description": "Installation und Anschluss von Wallboxen für E-Autos in Musterstadt und Umgebung.",
  "url": "https://example-elektro.de/leistungen/wallbox-installation"
}
```

## BreadcrumbList — shows the path in results
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://example-elektro.de/" },
    { "@type": "ListItem", "position": 2, "name": "Leistungen", "item": "https://example-elektro.de/leistungen" },
    { "@type": "ListItem", "position": 3, "name": "Wallbox Installation", "item": "https://example-elektro.de/leistungen/wallbox-installation" }
  ]
}
```

## FAQPage — only if the page really shows these Q&As
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Was kostet eine Wallbox-Installation?",
    "acceptedAnswer": { "@type": "Answer", "text": "Die Kosten hängen von … ab. Typisch 600–1.200 €." }
  }]
}
```

## Article / BlogPosting — blog & news
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "…",
  "image": "…",
  "datePublished": "2026-01-15",
  "dateModified": "2026-02-01",
  "author": { "@type": "Organization", "name": "Example Elektro GmbH" }
}
```

## Review / AggregateRating — genuine reviews ONLY
Attach to the LocalBusiness/Product the review is about. Never self-serve fabricated
ratings; Google increasingly ignores self-hosted review markup and penalizes fakes.
```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.9",
  "reviewCount": "37"
}
```

## Workflow
1. Pick the schema types that match each page (most local sites: Organization +
   LocalBusiness on home, Service + Breadcrumb per service page, FAQ where real Q&A
   exists, Article on blog posts).
2. Fill with **real** data pulled from the site (NAP, hours, services). Ask the user for
   anything missing — never invent.
3. Inject via the project's existing head mechanism (e.g. `react-helmet`, a layout
   component, or static HTML).
4. **Validate** every block (Rich Results Test) and confirm no "page does not match
   structured data" warnings.
