import sys, numpy as np
from PIL import Image
from rembg import remove, new_session
src, model, out = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB')
s = new_session(model)
m = remove(im, session=s, only_mask=True)
m.save(out)
a = np.array(m); print(model, m.size, 'fg%', round((a > 128).mean() * 100, 1))
