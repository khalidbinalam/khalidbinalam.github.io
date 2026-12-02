# Project memory

## Product intent & audience

- Website for a Bangladeshi electronic music artist/group at khalidbinalam.com
- Multiple artist projects under one umbrella: Apurba (অপূর্ব, experimental/ambient), Zalvix (melodic progressive house/DJ), Luminous Lullabies (ambient/focus + sync licensing), PlayLSD (curation ecosystem)
- Offers mixing & mastering services targeting "mixing mastering Bangladesh" and "audio engineer Dhaka"
- Audience: Bangladeshi electronic music listeners, club/DJ audiences, sync-licensing clients, artists seeking audio services
- Local SEO targeting via Bengali-language homepage at `/bn/`

## Brand personality & voice

- Professional music artist/producer brand with multiple sub-projects
- Bilingual: English (primary) and Bengali (for local Bangladesh audience)
- Service-oriented tone on mixing/mastering page (deliverables, process, FAQ)

## Visual design & UX direction

- Multi-page architecture (7 pages in production build)
- Navigation links to each artist project page + Bengali page
- Language toggle between English and Bengali
- Social share images for Facebook/WhatsApp
- Rich structured data: FAQ, music group schema, Dhaka location, email
- hreflang tags pointing to Bengali version

## Decisions, constraints & rationale

- Removed hidden backlinks section — identified as Google spam risk
- Separate page per artist project so each builds its own search authority
- Bengali homepage created to rank for local Bangladesh searches (e.g. বাংলাদেশ ইলেকট্রনিক মিউজিক, অপূর্ব)
- Sitemap lists real page URLs only (no fake section-anchor URLs); dates kept current
- All pages cross-link to Bengali version for Google to serve locally
- Production build verified: all 7 pages, share image, stylesheet compile successfully

## Open questions & assumptions

- Sitemap submission to Google Search Console pending (post-publish action)
- Google Business Profile not yet created — needed for "near me" and local Bangladesh searches
- Backlinks from Bangladeshi music blogs/event pages/directories still needed
- Assumption: build framework is DEFAULT_TO_DEV; build config updated to include all pages in production