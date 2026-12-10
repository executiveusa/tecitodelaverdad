import sys, numpy as np, cv2
src, out = sys.argv[1], sys.argv[2]
im = cv2.imread(src)
mask = np.zeros(im.shape[:2], np.uint8)
for (x0, y0, x1, y1, t) in [(240, 392, 268, 418, 28), (781, 669, 802, 697, 9)]:
    roi = cv2.cvtColor(im[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY).astype(int)
    paper = np.percentile(roi, 80)
    dark = (roi < paper - t).astype(np.uint8) * 255
    mask[y0:y1, x0:x1] = cv2.dilate(dark, np.ones((3, 3), np.uint8))
res = cv2.inpaint(im, mask, 3, cv2.INPAINT_TELEA)
cv2.imwrite(out, res)
print('pixels cleaned', int((mask > 0).sum()))
