# Project memory

## Product intent & audience

- Website for a Bangladeshi electronic music artist/group at khalidbinalam.com
- Multiple artist projects under one umbrella: Apurba (অপূর্ব, experimental/ambient), Zalvix (melodic progressive house/DJ), Luminous Lullabies (ambient/focus + sync licensing), PlayLSD (curation ecosystem, associated with "Unofficial Remix" brand)
- Offers mixing & mastering services targeting "mixing mastering Bangladesh" and "audio engineer Dhaka"
- Audience: Bangladeshi electronic music listeners, club/DJ audiences, sync-licensing clients, artists seeking audio services
- Local SEO targeting via Bengali-language homepage at `/bn/`
- Contact handled via Typeform embed on homepage; press kit now exposes a direct public email for media contacts

## Brand personality & voice

- Professional music artist/producer brand with multiple sub-projects
- Bilingual: English (primary) and Bengali (for local Bangladesh audience)
- Service-oriented tone on mixing/mastering page (deliverables, process, FAQ)
- Underground rave-culture aesthetic — DIY flyer energy, not corporate

## Visual design & UX direction

- Underground culture theme: near-black background, sharp corners, dashed dividers, hard offset drop shadows on card hover (layered-sticker effect)
- Film-grain texture overlay; genre tags slightly tilted (hand-placed sticker look)
- Scrolling marquee ticker at top of English and Bengali homepages only
- Typography: Archivo Black (heavy all-caps display), Space Mono (monospace labels/buttons)
- UI: solid primary-color buttons, underline on nav hover, active-page nav state, visible focus outlines, colored text selection
- Live color-theme picker: Theme button fixed bottom-left on every page; cycles six palettes via CSS custom properties; persisted in localStorage, applied site-wide instantly
- Palettes: Acid Yellow (default), Acid Toxin, Riot Red, Ice Cyan, Warehouse Pink, Concrete Steel
- Press kit Media Contact uses a clickable email button (mailto, opens visitor's email app) alongside a LinkedIn button

## Decisions, constraints & rationale

- Underground palette chosen for cultural fit; mono + heavy display type and sharp corners/hard shadows match photocopied-flyer language
- Theme picker lets user self-select palette without code changes
- Ticker on homepages only to avoid repetition on project/service pages
- Removed hidden backlinks section — Google spam risk
- Separate page per artist project so each builds its own search authority
- Sitemap lists real page URLs only; dates kept current
- A public media-contact email is deliberately displayed in the press kit as clickable mailto — intended for journalists/media, distinct from the Typeform general contact flow
- Production build verified: all 7 pages, share image, stylesheet compile successfully
- Link audit completed, then deep content-verified by opening each destination:
  - All internal page links, same-page anchors, Typeform embed working
  - Confirmed correct: both Linktree profiles (/youmeiyou → "অপূর্ব Official"; /khalidbinalam → "Khalid Bin Alam Official"), LinkedIn profile, Spotify artist page (Luminous Lullabies), PlayLSD Spotify playlist user, SoundCloud Qbic Pulse set, Zalvix Facebook, Euphonic YouTube
  - Fixed: homepage search/structured data pointed at nonexistent `soundcloud.com/khalidbinalam`; corrected to real Zalvix SoundCloud profile
  - Known dead external link pending user decision: YouTube `@unofficialremix001` returns 404 — fix or remove from homepage Featured Music Links

## Open questions & assumptions

- Awaiting user decision: fix vs. remove the dead YouTube "Unofficial Remix" link (404 confirmed)
- The press kit's former placeholder "Press Kit (EPK)" Resources link issue appears resolved — press kit content now includes a Media Contact section; confirm the Resources link points to the real page
- User has not chosen a permanent default palette — Acid Yellow remains default
- Theme intensity may need tuning (grain amount, accent color, headline size)
- Sitemap submission to Google Search Console pending (post-publish action)
- Google Business Profile not yet created — needed for "near me" and local Bangladesh searches
- Backlinks from Bangladeshi music blogs/event pages/directories still needed
- Assumption: build framework is DEFAULT_TO_DEV; build config includes all pages in production