# BRIEF: Tecito de La Verdad, home page (scroll-world run 2026-12-09)

Status: **draft, waiting on Bambu.** Self-authored from the repository, not from an interview, and not under explicit creative delegation. Bambu said on 2026-12-09 that he would send more context; every line marked *assumed* is open until he confirms it.

## Sources read (checked 2026-12-09)

- `README.md`, `BUSINESS_LAYER.md`, `MEDIA.md`, `GAUNTLET.md` in this repository at main 890a833.
- The live page at tecitodelaverdad.vercel.app (Firecrawl full-page capture, 2026-12-09).
- The six generated stills listed in `MEDIA.md`, opened one by one.
- The `public.tecito_submit_inquiry` and `public.tecito_catalog` database functions (read-only query).

## Answers, from the repository's own words

1. **What is this, and who is it for?** "A Mexico City-rooted luxury House of Editions built around finite seasonal tea releases, bilingual truth tags, commissioned hospitality/corporate editions, and nonprofit fundraising collaborations." Two visitors: a person who wants the first edition, and an organisation (hotel, brand or team, nonprofit) that wants its own edition. *checked*
2. **What must the visitor believe by the end?** That an edition is finite and worth waiting for: it appears once, lives one season, and retires. *assumed from README "Product thesis"*
3. **What does the visitor do next?** Join the list for the first edition. One label everywhere: **Entrar a la lista / Join the list**. Organisations get a second, quieter path: the commission form. *checked (both exist on the current page)*
4. **What do they already have?** No logo file, no brand kit, no product, no packaging, no product photography. Six generated stills and four Seedance clips, all hosted on fal.media. See `owned-assets.md`. *checked*
5. **Art direction.** Photographic, Mexico City rooftop at golden and blue hour, quiet luxury. Brand-named palette tokens in `app/globals.css`: obsidiana, cantera, copal, oro, barro, nopal. *checked*
6. **One thing no site you have seen does.** The truth tag: every edition carries bilingual truths on its tags, and "the tag does not decorate the cup, it completes the ritual" (current copy). *checked*
7. **One unbroken world, distinct scenes, or scenes with one flight?** Not asked yet. Proposed: distinct scenes (Layers). See `route.md`.
8. **Language.** Spanish first, English toggle. *checked*

## Journey (six beats)

1. **Invitation.** A title page: the house's name and its promise, nothing else.
2. **The pause.** A rooftop in Mexico City at the end of the day; tea as a pause.
3. **The rule.** Nothing here is permanent: appear, live one season, retire.
4. **The truth (peak).** A tag tears open and a truth is there for you.
5. **The edition.** Cosecha, the first edition, and the house book.
6. **Commitment.** Join the list; or, for organisations, commission an edition.

## Feeling curve

| Beat | Feeling | What on screen causes it |
| --- | --- | --- |
| Invitation | quiet curiosity | Large type on paper, one sentence, no image yet |
| The pause | calm, let in | A layered rooftop scene whose planes slide apart slowly beside short prose |
| The rule | intrigue | The four seasonal houses revealed one at a time, each with its season |
| The truth (peak) | surprise, then intimacy | The page holds still while a paper tag tears along its perforation and the truth inside is set in large type |
| The edition | anticipation | The first edition named, the house book to turn by hand |
| Commitment | belonging | A colophon page; the list is one line of running text and an email field |

**Peak, as a visitor would tell a friend:** "You scroll and a tea tag tears open, and there's a sentence inside meant for you."

**It's the site where** the tea tag tears open and tells you a truth.

## Open questions for Bambu

1. The current copy says the first edition is **Cosecha, Otoño 2026**. Today is 2026-12-09, so that date is past. Is Cosecha still the first edition, and what date or season should the page say? The new page names Cosecha with no date until you answer.
2. Does the first edition exist physically yet (blend, tin or box, tags)? Without it, any product image is a concept and the page labels it so.
3. Is "distinct scenes" right, or do you want one unbroken flight (more expensive)?
4. Do the truths on the page (five lines in `components/experience.js`) belong to the first edition, or are they examples?
