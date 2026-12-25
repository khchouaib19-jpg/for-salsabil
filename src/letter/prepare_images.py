"""Cuts and compresses the two family pictures. Run from the repo root: python3 src/letter/prepare_images.py"""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
SRC, OUT = 'src/letter/originals/', 'docs/letter/img/'

def edge_region(mask):
    """Part of mask connected to the picture border."""
    lab, _ = nd.label(mask)
    ids = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    return np.isin(lab, list(ids))

# 1. bouquet: remove only the white that touches the border
im = Image.open(SRC + 'bouquet.jpg').convert('RGB'); a = np.asarray(im).astype(int)
bg = edge_region(a.min(2) > 243)
alpha = Image.fromarray(((~nd.binary_dilation(bg)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))
cut = im.convert('RGBA'); cut.putalpha(alpha); cut = cut.crop(cut.getbbox())
cut.save(OUT + 'bouquet.webp', quality=86, method=6); print('bouquet', cut.size)

# 2. plush friend: her black outline separates her from the pink fur
im = Image.open(SRC + 'plush.jpg').convert('RGB'); box = (300, 790, 736, 1308)
a = np.asarray(im.crop(box)).astype(int); dark = nd.binary_closing(a.max(2) < 92, iterations=2)
pink = (a[..., 0] - a[..., 1] > 20) & ~dark                       # fur is pink, her face is white
pad = np.pad(pink, ((1, 0), (1, 0)), constant_values=True)
lab, _ = nd.label(pad); out = (lab == lab[0, 0])[1:, 1:]
keep = ~out; lab, n = nd.label(keep); keep = nd.binary_fill_holes(nd.binary_opening(lab == 1 + np.argmax(nd.sum(keep, lab, range(1, n + 1)))))
alpha = Image.fromarray((keep * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))
cut = im.crop(box).convert('RGBA'); cut.putalpha(alpha); cut = cut.crop((*cut.getbbox()[:2], *cut.size))
cut.save(OUT + 'plush-friend.webp', quality=86, method=6); print('plush', cut.size)

# 3. cherry fur backdrop (the part without the character) and a seamless fur tile
im.crop((0, 0, 736, 790)).save(OUT + 'cherries.webp', quality=72, method=6)
f = im.crop((14, 330, 190, 500)); low = np.asarray(f.filter(ImageFilter.GaussianBlur(14))).astype(float)
x = np.asarray(f).astype(float); x = x - low + low.mean((0, 1)); o = 40        # flatten light, then cross-fade the edges
r = np.linspace(0, 1, o)[None, :, None]; x[:, :o] = x[:, :o] * r + x[:, -o:] * (1 - r); x = x[:, :-o]
r = np.linspace(0, 1, o)[:, None, None]; x[:o] = x[:o] * r + x[-o:] * (1 - r); x = x[:-o]
Image.fromarray(np.clip(x + 6, 0, 255).astype('uint8')).save('src/letter/fur-tile.png')
