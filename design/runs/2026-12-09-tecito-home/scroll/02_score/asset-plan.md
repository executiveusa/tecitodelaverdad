# Asset plan and price (proposed, needs Bambu's yes)

Price read from Google's Gemini pricing page (aistudio.google.com/docs/pricing) on **2026-12-09**, model `gemini-nano-banana-3`, Standard tier, USD:
image output $30 per 1M tokens, which Google states as **$0.0336 per 1K image, $0.0504 per 2K, $0.113 per 4K, $0.3402 per 8K**; image or text input $1.50 per 1M tokens (about 1,120 tokens, $0.0017, per input image); text and thinking output $7.50 per 1M tokens.

No paid call has been made. Nothing here runs until Bambu approves the total in `check.md`.

## Plan

| # | Asset | Command | Input | Ratio, size | Paid images out | Est. USD |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | P1 clean plate | `edit` | s3 cropped to 16:9 (2730x1536) | 16:9, 2K | 1 | 0.05 |
| 2 | P1 depth map (to order planes) | `depth` | P1 clean | 16:9, 1K | 1 | 0.03 |
| 3 | P1 split into 4 planes | `decompose` (3 `--layer`) | P1 clean | 16:9, 2K | 4 | 0.20 |
| 4 | P1 phone plate | `generate --ref` | P1 clean | 3:4, 2K | 1 | 0.05 |
| 5 | P1 phone split into 3 planes | `decompose` (2 `--layer`) | phone plate | 3:4, 2K | 3 | 0.15 |
| 6 | Upscale the 4 desktop planes | `upscale` | planes from 3 | 4K | 4 | 0.45 |
| 7 | Cosecha concept image, cleaned | `edit` | s4 cropped to 16:9 | 16:9, 2K | 1 | 0.05 |
|   | Inputs (about 12 images) | | | | | 0.02 |
|   | Thinking tokens (`high` on 2, 3, 5; estimate up to 20k tokens each) | | | | | 0.45 |
|   | **Planned total** | | | | **15** | **about 1.45** |
|   | Retry allowance (one reroll of 1, 3, 4, 5, 7) | | | | 10 | 0.70 |
|   | **Cap to approve** | | | | | **2.50** |

Thinking-token use is not published per call; that line is an estimate. Every call's real usage is written to `../assets.json` from the script's sidecar file, and the run stops and asks if it would pass the cap.

Item 7 is a concept image of packaging that does not exist yet. Under `truth.md` it needs Bambu's yes and is captioned "Imagen conceptual" on the page.

## Run sheet (from the project root, with GEMINI_API_KEY in the environment or a git-ignored .env)

Set `SW` to the installed skill folder (for example `.agents/skills/scroll-world`) and `A=design/scroll-assets/2026-12-09-tecito-home`.

```bash
# 0. Get the sources (fal.media) and crop to exactly 16:9
mkdir -p $A/src && curl -o $A/src/s3.jpg "https://v3b.fal.media/files/b/0aa63d1e/WKz2Oaw-3DDRRE2UoDt0x_3464686dd69c4f9292fa67f08dcb8151.jpg"
curl -o $A/src/s4.jpg "https://v3b.fal.media/files/b/0aa63d0d/I7h8K4EiWjmnNDPS488dL_85ef9ba157b54075b4496f3f08fa3577.jpg"
ffmpeg -i $A/src/s3.jpg -vf "crop=2730:1536" $A/src/s3-169.png
ffmpeg -i $A/src/s4.jpg -vf "crop=2730:1536" $A/src/s4-169.png

# 1. Clean plate
node $SW/scripts/nano-banana.mjs edit "Remove every small printed tag, label and letter: the tag on the glass decanter and the tag-shaped earring become plain glass and a plain gold drop earring. Change nothing else: keep the people, faces, light, framing and every edge exactly as they are." --in $A/src/s3-169.png --ar 16:9 --size 2K --out $A/plates --name p1-clean

# 2. Depth (decides plane order)
node $SW/scripts/nano-banana.mjs depth --in $A/plates/p1-clean-0.png --out $A/plates --name p1-depth

# 3. Split (layer 0 is the sky and skyline, rebuilt)
node $SW/scripts/nano-banana.mjs decompose --in $A/plates/p1-clean-0.png \
  --layer "the glass railing along the roof edge" \
  --layer "the woman in the red hat together with her wicker chair and the round glass table with the teapot, decanter and cups" \
  --layer "the man in the white shirt in the right foreground, with his hand on the teapot" \
  --size 2K --out $A/layers/p1 --name p1
python3 $SW/scripts/check_layers.py $A/layers/p1/p1-0.png $A/layers/p1/p1-1.png $A/layers/p1/p1-2.png $A/layers/p1/p1-3.png --source $A/plates/p1-clean-0.png --out design/runs/2026-12-09-tecito-home/scroll/04_layers/p1

# 4 and 5. Phone plate and split
node $SW/scripts/nano-banana.mjs generate "Photorealistic editorial photograph, golden hour on a Mexico City rooftop, warm low sun, 35mm, shallow depth of field. Image 1 is the approved scene: keep the same woman, hat, dress, table, teapots and skyline exactly. Recompose for a vertical 3:4 frame: the woman and the round table centred in the lower half, the man as a softly focused near edge on the right, open sky in the upper third. No text, letters or logos in the image." --ref $A/plates/p1-clean-0.png --ar 3:4 --size 2K --out $A/plates --name p1-phone
node $SW/scripts/nano-banana.mjs decompose --in $A/plates/p1-phone-0.png \
  --layer "the woman in the red hat together with her chair and the round table with the teapots" \
  --layer "the man at the right edge" --size 2K --out $A/layers/p1-phone --name p1m

# 6. Upscale the desktop planes after they pass the checker
node $SW/scripts/nano-banana.mjs upscale --in $A/layers/p1/p1-0.png --in $A/layers/p1/p1-1.png --in $A/layers/p1/p1-2.png --in $A/layers/p1/p1-3.png --size 4K --out $A/layers/p1 --name p1-4k

# 7. Cosecha concept image
node $SW/scripts/nano-banana.mjs edit "Replace the printed card in the box with a blank cream card and remove every letter in the image. Change nothing else." --in $A/src/s4-169.png --ar 16:9 --size 2K --out $A/plates --name cosecha-concept
```

Then convert the approved PNGs to WebP (alpha kept) into `public/scenes/p1/`, fill `lib/scenes.js`, and the page swaps the flat poster for the planes with no other change.
