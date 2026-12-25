"""PNG pieces -> webp: python3 src/letter/pack_envelope.py <pngDir>"""
import sys, glob, os
from PIL import Image
for f in glob.glob(sys.argv[1] + '/*.png'):
    n = os.path.basename(f)[:-4]; i = Image.open(f)
    i.save(f'docs/letter/img/env-{n}.webp', quality=60 if n.endswith('-in') else 74, method=6)
