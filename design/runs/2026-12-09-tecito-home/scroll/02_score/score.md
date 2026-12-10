# Score: Tecito de La Verdad home (proposed)

Status: **proposed.** Built as a draft so Bambu can see it; the stage 02 check (an independent reviewer plus Bambu's yes to the spend) is still open.

## Grammar: Chaptered editorial (uniqueness.md 2.2)

Tecito calls itself a House of Editions: it publishes finite editions with printed truths and keeps a house book. A page that reads like a printed feature, chapter by chapter, says that structurally.

Why the other seven lost:
- **Filmic one-shot:** what the current live site already is (six-scene film). Repeating it would not be a better page, only a re-skin.
- **Live surface:** there is no software to operate.
- **Continuous world:** no real geography to travel; most expensive route; the video provider already refused two of its clips.
- **Typographic poster:** the brand's asset is a sentence (the truths), but the editions and commissions need images and forms that a poster forbids.
- **Gallery / catalog:** there is one edition, not a range. A catalog of one is thin.
- **Split stage:** there is no two-sided argument.
- **Rhythmic cutlist:** energy brand grammar; Tecito is quiet luxury.

Grammar rules applied: no fixed bar (a folio in the margin carries the wordmark, chapter title and language toggle); title page hero with type on paper and no media above the fold; hard cuts between chapter grounds, no continuous drift; media sits in its own column with a caption and never under type; close is a colophon with the call to action as running text. Bans honoured: no `scrub`, no `spotlight`, no `magnet`, no pinned crossfade type act. The folio shows the chapter **title only**, never a number, so it is not a section counter (ruling 4).

## Signature move: the tag tears

In chapter III the page pins a paper tea tag. Scroll tears it along its perforation: the upper half lifts and swings away on its string, the lower stub stays, and the truth printed inside is set in large type in the gap. "Otra verdad" stitches a fresh tag and the next truth. Coded in the page (`components/truth-tag.js`) from the act's `--sc-p`; the engine is untouched. Reduced motion shows the tag already open.

## Fingerprint gate

The registry that `workspace.mjs --ensure` resolved for this project on 2026-12-09 was seeded empty, so there is no row to clear. Bambu's own registry (if he keeps one elsewhere) was not reachable from the builder's container; check it before stage 07 appends a row.

For honesty, against the current live build (not a registry row):

| Dimension | Live build | This build | Differs |
| --- | --- | --- | --- |
| Grammar | Filmic one-shot | Chaptered editorial | yes |
| Nav | Fixed centred bar, links, EN pill | Margin folio, chapter title, toggle | yes |
| Hero device | Pinned video film with crossfading copy and side progress bars | Title page, type only | yes |
| Act-sequence shape | 1 long pinned film then flat sections | 8 chapters, flow/parallax/reveal/pin, about 10.5 viewport-heights | yes |
| Close | Coloured waitlist band then footer | Colophon with running-text call to action | yes |
| Signature | none | The tag tears | yes |

## Score

| # | Chapter | Feeling | Device | Why this one |
| --- | --- | --- | --- | --- |
| 0 | Title page | quiet curiosity | `flow` + `in` | A title page arrives once, like a printed page |
| I | La pausa | calm | `parallax` (layered plate in the media column) | Depth that slides apart slowly is the pause |
| II | Nada es permanente | intrigue | `reveal` at the chapter boundary, per season | A wipe is a change of state, the rule of the house |
| III | La verdad (peak) | surprise, intimacy | `pin` + signature tear, span 2.6 | The page stops; the only moving thing is the tag |
| IV | Edición 01 | anticipation | `parallax` (edition card and concept image) | Quiet after the peak |
| V | El libro de la casa | curiosity, touch | `flow` (the flipbook, turned by hand) | The visitor drives, not the scroll |
| VI | Por encargo | confidence | `reveal` per commission type, then the form | Three kinds of edition, each a clean change of state |
| VII | Colofón | belonging | `flow` + `in` | The close resolves and holds |

Checks: device families used: flow, parallax, reveal, pin (4). No family twice in a row. Zero `scrub` acts. One peak (III), the largest span by a clear margin (2.6 against at most 1 elsewhere), preceded by a quieter chapter. Eight acts, so it stays out of the 6-to-7 act band.

## Plane plan, chapter I (desktop)

| Plane | Asset and depth | Independent movement | Contact or occlusion rule |
| --- | --- | --- | --- |
| 0 back | Sky and skyline, rebuilt behind the people (P1 layer 0) | slowest, rate -1.4 | none |
| 1 mid | The glass railing | rate -0.9 | sits on the roof edge; moves with plane 0's horizon |
| 2 subject | The woman in the hat, her chair and the round table with the teapots | rate -0.5 | chair, table and teapots in one layer so nothing floats |
| 3 near | The man in the foreground | rate 0 (rides with the column) | overlaps the table edge; keeps his hand on the teapot handle |

Opening: the scene sits as photographed. Midpoint: the skyline has dropped behind the railing and the man has slid a little across the table. Exit: the column ends on the caption; the next chapter's ground cuts in.

**Phone:** a 3:4 composition, not a crop: the table and the woman centred, the man as a darker near edge on the right, the headline above the image, not over it. Rates halved.

Until stage 04 passes, the column shows plate s3 as one flat image with no parallax, and the page says nothing about depth it does not have.

**Revised 2026-12-09 (free route, see `../04_layers/free-route/README.md`):** three planes, not four. The railing could not be cut cleanly without the paid decompose, so it stays with the city; the man could not be separated from the table he touches. Built stack: 0 sky (rate -0.7), 1 city with railing, roof and the woman in her chair (rate -0.35), 2 the man with the table and tea set (rate 0). Rates are about half the plan so the rebuilt strips behind the subjects stay out of sight. Phone uses the same stack with a crop, not its own composition.

## Rendering method

Generated photograph (no real product or venue exists yet), cleaned of every baked letter.
