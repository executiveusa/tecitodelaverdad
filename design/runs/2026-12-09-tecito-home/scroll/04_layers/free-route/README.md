# Free route for stages 03 and 04 (no paid API, 0 USD)

Used on 2026-12-09 at Bambu's request ("find a free way with a tool just as good"). Everything here ran on the builder's own machine; no account was charged.

## Tools and licences (checked 2026-12-09)

| Tool | Version | Licence | Used for |
| --- | --- | --- | --- |
| rembg (PyPI) | 2.0.90 | MIT | Runs the cutout model |
| IS-Net `isnet-general-use` model (DIS by Xuebin Qin) | as served by rembg | Apache 2.0 (github.com/xuebinqin/DIS LICENSE.md) | Subject masks |
| OpenCV (`opencv-python-headless`) | 5.1.0.95 | Apache 2.0 | Inpainting behind removed subjects, tag cleaning |
| onnxruntime | 1.32.0 | MIT | Model runtime |
| Pillow | system | MIT-CMU | WebP export |

No stock photo and no Hugging Face Space was used. Unsplash photos (Unsplash License, commercial use allowed) remain an option for the four seasons (jacarandas, rain, cempasúchil), but this builder's network cannot download them; a session that can reach images.unsplash.com can add them.

## Steps

1. `clean_tags.py`: blanks the lettering on the two tiny tags in plate s3.
2. `cut.py <plate> isnet-general-use mask.png`: soft subject mask.
3. `planes.py`: solidifies the mask, splits it into the woman (with her chair, kept in the city plane) and the man with the table, cuts the sky at the railing line (y = 360 + 0.0078x), rebuilds hidden areas with OpenCV Telea, writes three RGBA planes.
4. `check_layers.py` from the scroll-world skill on the three planes (PASS).

## Where it falls short of Nano Banana 3

- **Resolution:** 1469x820 instead of 2K or 4K. Fine for the half-width column; soft on a full-bleed 4K screen.
- **Rebuilt background:** OpenCV inpainting smears behind large subjects. It only shows in a strip as wide as the parallax travel (about 35 px each way), so the rates are kept small. Nano Banana's decompose rebuilds the whole background properly and would allow bigger, more dramatic travel.
- **Planes:** three planes (sky; city with the woman; man with the table) instead of the four planned. The railing could not be separated cleanly.
- **Phone:** the same stack with a new crop, not a separate 3:4 composition.
- **No new images:** the free route can split and clean images that exist, but not generate a new scene or a product shot.
