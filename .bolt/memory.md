# Project memory

## Product intent & audience

- Website for a Bangladeshi electronic music artist/group at khalidbinalam.com
- Multiple artist projects under one umbrella: Apurba (অপূর্ব, experimental/ambient), Zalvix (melodic progressive house/DJ), Luminous Lullabies (ambient/focus + sync licensing), PlayLSD (curation ecosystem, associated with "Unofficial Remix" brand)
- Offers mixing & mastering services targeting "mixing mastering Bangladesh" and "audio engineer Dhaka"
- Audience: Bangladeshi electronic music listeners, club/DJ audiences, sync-licensing clients, artists seeking audio services
- Local SEO targeting via Bengali-language homepage at `/bn/`
- Contact handled via Typeform embed on homepage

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
- **Live color-theme picker**: Theme button fixed bottom-left on every page; cycles six palettes via CSS custom properties; persisted in localStorage, applied site-wide instantly (buttons, tags, ticker, highlights, shadows)
- Palettes: Acid Yellow (default; yellow + orange), Acid Toxin (rave green + orange), Riot Red (red + amber), Ice Cyan (cyan + hot pink), Warehouse Pink (pink + yellow), Concrete Steel (monochrome white/grey + orange)

## Decisions, constraints & rationale

- Underground palette chosen for cultural fit; mono + heavy display type and sharp corners/hard shadows match photocopied-flyer language
- Theme picker lets user self-select palette without code changes; all themes are underground-derived variants
- Ticker on homepages only to avoid repetition on project/service pages
- Removed hidden backlinks section — Google spam risk
- Separate page per artist project so each builds its own search authority
- Sitemap lists real page URLs only; dates kept current
- Production build verified: all 7 pages, share image, stylesheet compile successfully
- **Full link audit completed (user-requested)**: all internal page links, same-page anchors, and the Typeform embed verified working
- Fixed during audit: removed dead RSS link (`/rss.xml` never existed) from homepage; flagged "Press Kit (EPK)" Resources link pointing to `#` as a false link
- External links verified working: Spotify artist page, PlayLSD playlist user, SoundCloud set (Qbic Pulse), Zalvix Facebook page
- External links unverifiable by automation (user must confirm manually): Linktree profiles (`linktr.ee/youmeiyou` for Apurba, `linktr.ee/khalidbinalam` for PlayLSD — Linktree blocks bots), LinkedIn
- Known dead external link pending user decision: YouTube `@unofficialremix001` returns 404 (brand exists per LinkedIn showcase, but channel URL is wrong or deleted); options are fix or remove from homepage Featured Music Links

## Open questions & assumptions

- Awaiting user decisions: fix vs. remove the dead YouTube "Unofficial Remix" link; confirm Linktree profiles and LinkedIn load correctly
- Decision needed on the false "Press Kit (EPK)" Resources link (currently points to `#`) — needs a real EPK destination or removal
- User has not chosen a permanent default palette — Acid Yellow remains default
- Theme intensity may need tuning (grain amount, accent color, headline size)
- Sitemap submission to Google Search Console pending (post-publish action)
- Google Business Profile not yet created — needed for "near me" and local Bangladesh searches
- Backlinks from Bangladeshi music blogs/event pages/directories still needed
- Assumption: build framework is DEFAULT_TO_DEV; build config includes all pages in production