# Project memory

## Product intent & audience

- Luxury real estate brand landing site ("Ashcombe & Co."), single-page marketing site with working lead capture.
- Audience: high-net-worth property buyers; tone of exclusivity (e.g., "Private Viewing" requests, heritage/legacy messaging).
- User has pushed for an even more premium, cinematic feel; site upgraded accordingly.

## Brand personality & voice

- Premium, editorial, understated: legacy, discretion, credentials over salesiness.
- Copy uses estate terminology ("Collection," "Counsel," "Private Viewing") rather than generic listings language.

## Visual design & UX direction

- Dark editorial palette: deep charcoal backgrounds with gold accents; gold-themed scrollbar and text selection.
- Typography: elegant serif display (incl. italic serif accents) paired with clean sans body.
- Sections: branded preloader (gold monogram + drawing line, ~2s), cinematic hero with slow background push-in zoom and extending gold rules, locations marquee (italic serif, gold diamond separators, pauses on hover), featured collection grid with floating gold arrow overlay on card hover, parallax full-bleed founder quote interlude, lifestyle collage with scroll-triggered count-up stats ($4.2B, 38 years, 620+, 27), advisor team with B&W→color hover + inset gold frame, auto-rotating testimonials with crossfade/arrows/progress dots, contact, footer.
- Interactions: scroll-reveal hook, scroll progress bar in navbar, frosted-glass navbar, gold link underlines, shimmer sweep on primary buttons, vertical gold line draw on secondary buttons, mobile menu.
- Data: featured listings in shared data module; stats/credentials hardcoded.

## Decisions, constraints & rationale

- Inquiry form persists to Supabase (insert-only, no public read) with success confirmation and inline error feedback.
- Vite + React, Tailwind, lucide-react icons, `@/` path alias per global instructions.
- Stats counter uses IntersectionObserver-style trigger on scroll into view (fixed after initial bug).
- Build and type checks pass.

## Open questions & assumptions

- Preloader (~2s) duration may need shortening/removal — awaiting user feedback.
- Brand name, listings, imagery, and stats are placeholders pending user confirmation.
- Visual fidelity (spacing, imagery) not yet verified by user in preview.
- Supabase table schema/anon policy worth confirming if form requirements evolve.