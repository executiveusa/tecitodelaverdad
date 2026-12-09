import numpy as np, cv2, json, sys
from PIL import Image
im = cv2.imread('p1-clean.png')
H, W = im.shape[:2]
M = cv2.imread('mask.png', 0)
Mb = (M > 30).astype(np.uint8)
Mb = cv2.morphologyEx(Mb, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
# fill holes
ff = Mb.copy() * 255
h2 = np.zeros((H + 2, W + 2), np.uint8)
cv2.floodFill(ff, h2, (0, 0), 128)
Mb = ((ff != 128)).astype(np.uint8)
n, lab, stats, cent = cv2.connectedComponentsWithStats(Mb)
info = [(i, int(stats[i, 4]), [int(v) for v in cent[i]], [int(v) for v in stats[i, :4]]) for i in range(1, n)]
print(json.dumps(sorted(info, key=lambda r: -r[1])[:8]))
np.save('labels.npy', lab)
cv2.imwrite('mask-solid.png', Mb * 255)

yy, xx = np.mgrid[0:H, 0:W]
woman = (Mb > 0) & (((yy <= 640) & (xx < 700)) | ((yy > 640) & (xx < 452)))
near = (Mb > 0) & ~woman
rail = 360 + 0.0078 * xx            # top edge of the railing bar
below = yy >= rail
soft = lambda m, r=2: cv2.GaussianBlur(m.astype(np.float32), (0, 0), r)
# alpha: keep isnet's soft edge where it is soft, solid inside
A = M.astype(np.float32) / 255.0
a_near = np.clip(np.maximum(soft(near, 1.2) * (A > 0.03), 0), 0, 1)
a_near = np.where(cv2.erode(near.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0, 1.0, np.minimum(a_near, np.maximum(A, soft(near, 1.2) * 0.9)))
a_woman = np.where(cv2.erode(woman.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0, 1.0, np.minimum(soft(woman, 1.2), np.maximum(A, 0.0)))
# mid plane: everything below the railing line, plus the woman; feather the horizon 1.5px
a_mid = np.maximum(np.clip((yy - rail + 1.5) / 3.0, 0, 1), a_woman)

def fill(img, hole):
    hole = cv2.dilate(hole.astype(np.uint8) * 255, np.ones((7, 7), np.uint8))
    out = cv2.inpaint(img, hole, 9, cv2.INPAINT_TELEA)
    return out, hole

# layer 0: sky only matters; remove the woman's hat/head and the man's head above the rail
sky_hole = (woman | near) & ~below
l0, _ = fill(im, sky_hole | below)  # sample only sky: the area below the rail is marked unknown
# below the rail line, continue the sky by mirroring the rows just above it, so a
# parallax gap under the railing shows horizon haze, not smeared city
rail_i = np.ceil(rail).astype(int)
src_y = np.clip(2 * rail_i - yy - 2, 0, H - 1)
mirror = l0[src_y, xx]
l0 = np.where(below[..., None], cv2.GaussianBlur(mirror, (0, 0), 6), l0)
# layer 1: city, railing, floor, the woman and her chair; rebuild behind the man and the table
l1, _ = fill(im, near)
def rgba(img, a):
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    return Image.fromarray(np.dstack([rgb, (np.clip(a, 0, 1) * 255).astype(np.uint8)]))
import os
os.makedirs('out', exist_ok=True)
Image.fromarray(cv2.cvtColor(l0, cv2.COLOR_BGR2RGB)).save('out/p1-0-sky.png')
rgba(l1, a_mid).save('out/p1-1-city-woman.png')
rgba(im, a_near).save('out/p1-2-man-table.png')
print('done')
