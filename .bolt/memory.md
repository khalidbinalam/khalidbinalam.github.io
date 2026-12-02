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
- Underground rave-culture aesthetic — DIY flyer energy, not corporate

## Visual design & UX direction

- Underground culture theme: near-black background, sharp corners, dashed dividers, hard offset drop shadows on card hover (layered-sticker effect)
- Film-grain texture overlay; genre tags slightly tilted (hand-placed sticker look)
- Scrolling marquee ticker at top of English and Bengali homepages only
- Typography: Archivo Black (heavy all-caps display), Space Mono (monospace labels/buttons)
- UI: solid primary-color buttons, underline on nav hover, active-page nav state, visible focus outlines, colored text selection
- **Live color-theme picker** added: Theme button fixed bottom-left on every page; cycles through six palettes via CSS custom properties; choice persisted in localStorage across visits and applied site-wide instantly (buttons, tags, ticker, highlights, shadows)
- Available palettes:
  - Acid Yellow (current default): yellow + orange
  - Acid Toxin: rave green + orange
  - Riot Red: red + amber
  - Ice Cyan: electric cyan + hot pink
  - Warehouse Pink: pink + yellow
  - Concrete Steel: monochrome white/grey + orange

## Decisions, constraints & rationale

- Underground palette chosen for cultural fit with electronic/club music audience
- Mono + heavy display type pairing reinforces DIY rave-flyer aesthetic
- Sharp corners and hard shadows chosen over soft/rounded to match photocopied-flyer language
- Theme picker implemented so user can self-select palette without code changes; all themes are underground-derived variants
- Ticker added to homepages only to avoid repetition on project/service pages
- Removed hidden backlinks section — Google spam risk (still applies)
- Separate page per artist project so each builds its own search authority
- Sitemap lists real page URLs only; dates kept current
- Production build verified: all 7 pages, share image, stylesheet compile successfully

## Open questions & assumptions

- User has not yet chosen permanent default palette — current default remains Acid Yellow until user decides
- Intensity of theme may need tuning (grain amount, accent color, headline size) — user may request adjustments
- Sitemap submission to Google Search Console pending (post-publish action)
- Google Business Profile not yet created — needed for "near me" and local Bangladesh searches
- Backlinks from Bangladeshi music blogs/event pages/directories still needed
- Assumption: build framework is DEFAULT_TO_DEV; build config includes all pages in production