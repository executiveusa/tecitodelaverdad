#!/usr/bin/env python3
"""Make the Tecito box-back QR code: logo in the middle, error correction H.

Usage:
  python3 tools/qr/make_box_qr.py BASE_URL OUT_DIR [--path /r/caja] [--proof]

BASE_URL must be the owned public host the box will be printed with, e.g.
https://tecitodelaverdad.com. Do not print a preview host (docs/LAUNCH-GAUNTLET.md).
--proof writes a big PROOF mark under the code so a proof cannot be mistaken for
press artwork.

Writes OUT_DIR/tecito-qr-<slug>.svg (vector, sized in mm) and a 1200 px PNG, then
decodes the PNG at several sizes with two independent decoders (zxing-cpp and
OpenCV) and fails if any read does not return the exact URL.
Needs: pip install segno cairosvg zxing-cpp opencv-python-headless pillow
"""
import argparse, io, sys
from pathlib import Path

import segno

OBSIDIANA, CANTERA, ORO = '#171512', '#f2eadf', '#b8964f'
# The T with suspended tag from public/brand/monogram.svg (viewBox 0 0 100 100).
MONOGRAM = ('<path d="M14 16H86V35H83L79 23H56V79H65V83H35V79H44V23H21L17 35H14Z"/>'
            '<path d="M79 23H81V53H79Z M73 53H87L91 58V75H69V58Z" fill-rule="evenodd"/>')
QUIET = 4          # modules of quiet zone, the QR standard minimum
LOGO_SHARE = 0.30  # logo patch width as a share of the symbol width (about 9% of area; H recovers up to ~30%)


def build_svg(url, proof=False, size_mm=30.0):
    qr = segno.make(url, error='h', micro=False, boost_error=True)
    n = qr.symbol_size(border=0)[0]
    total = n + 2 * QUIET
    # Knock out a square of whole modules in the middle for the logo.
    k = int(round(n * LOGO_SHARE))
    if k % 2 != n % 2:
        k += 1
    lo = (n - k) // 2
    hi = lo + k
    rects = []
    for y, row in enumerate(qr.matrix):
        for x, v in enumerate(row):
            if not v or (lo <= x < hi and lo <= y < hi):
                continue
            rects.append(f'M{x + QUIET} {y + QUIET}h1v1h-1z')
    c = QUIET + n / 2
    r = k / 2 - 0.35                 # disk sits inside the knocked-out square
    s = (2 * r) * 0.74 / 100         # monogram scale inside the disk
    proof_h = 9 if proof else 0
    h_units = total + proof_h
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{size_mm}mm" height="{size_mm * h_units / total:.3f}mm" '
        f'viewBox="0 0 {total} {h_units}" shape-rendering="crispEdges">',
        f'<title>Tecito · {url}</title>',
        f'<g id="ground"><rect width="{total}" height="{h_units}" fill="{CANTERA}"/></g>',
        f'<g id="ink"><path fill="{OBSIDIANA}" d="{"".join(rects)}"/></g>',
        f'<g id="logo" shape-rendering="geometricPrecision"><circle cx="{c}" cy="{c}" r="{r:.3f}" fill="{OBSIDIANA}"/>'
        f'<circle cx="{c}" cy="{c}" r="{r - 0.45:.3f}" fill="none" stroke="{ORO}" stroke-width="0.12"/>'
        f'<g fill="{ORO}" transform="translate({c - 50 * s:.4f} {c - 48 * s:.4f}) scale({s:.5f})">{MONOGRAM}</g></g>',
    ]
    if proof:
        svg.append(f'<g id="proof"><text x="{total / 2}" y="{total + 4}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" '
                   f'font-size="3.2" font-weight="700" fill="#b0281c">PROOF · NOT FOR PRINT</text>'
                   f'<text x="{total / 2}" y="{total + 7.4}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" '
                   f'font-size="2" fill="{OBSIDIANA}">{url}</text></g>')
    svg.append('</svg>')
    info = {'version': qr.version, 'error': qr.error, 'modules': n, 'logo_modules': k,
            'logo_area_share': round(k * k / (n * n), 3)}
    return '\n'.join(svg), info


def decode_all(png_bytes, url):
    import cairosvg  # noqa: F401  (imported by caller)
    import cv2, numpy as np, zxingcpp
    from PIL import Image, ImageFilter
    base = Image.open(io.BytesIO(png_bytes)).convert('RGB')
    results = []
    cases = [('1200px', base), ('240px', base.resize((240, 240))), ('120px', base.resize((120, 120))),
             ('blur', base.resize((300, 300)).filter(ImageFilter.GaussianBlur(1.2))),
             ('gray-lowcontrast', base.convert('L').point(lambda p: 60 + p * 0.6).convert('RGB')),
             ('rotated-12deg', base.rotate(12, expand=True, fillcolor=(242, 234, 223)))]
    for name, img in cases:
        z = [r.text for r in zxingcpp.read_barcodes(img)]
        arr = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
        cv_text, _, _ = cv2.QRCodeDetector().detectAndDecode(arr)
        results.append((name, url in z, cv_text == url))
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('base_url')
    ap.add_argument('out_dir')
    ap.add_argument('--path', default='/r/caja')
    ap.add_argument('--proof', action='store_true')
    a = ap.parse_args()
    if not a.base_url.startswith('https://'):
        sys.exit('BASE_URL must start with https://')
    url = a.base_url.rstrip('/') + a.path
    slug = a.path.strip('/').split('/')[-1] or 'home'
    out = Path(a.out_dir); out.mkdir(parents=True, exist_ok=True)
    svg, info = build_svg(url, proof=a.proof)
    stem = f'tecito-qr-{slug}' + ('-proof' if a.proof else '')
    (out / f'{stem}.svg').write_text(svg)
    import cairosvg
    png = cairosvg.svg2png(bytestring=svg.encode(), output_width=1200)
    (out / f'{stem}.png').write_bytes(png)
    # Decode the code itself, without the proof caption under it.
    clean_svg, _ = build_svg(url, proof=False)
    results = decode_all(cairosvg.svg2png(bytestring=clean_svg.encode(), output_width=1200), url)
    print(f'url: {url}')
    print(f'qr: version {info["version"]}, error {info["error"]}, {info["modules"]}x{info["modules"]} modules, '
          f'logo {info["logo_modules"]}x{info["logo_modules"]} modules ({info["logo_area_share"]:.1%} of area)')
    ok = True
    for name, z, c in results:
        print(f'  {name:18} zxing-cpp {"ok" if z else "FAIL"}   opencv {"ok" if c else "FAIL"}')
        ok = ok and z and c
    print('wrote', out / f'{stem}.svg', 'and .png')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
