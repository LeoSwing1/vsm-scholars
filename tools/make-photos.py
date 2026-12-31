"""Regenerate every campus and gallery photograph from the source set.

Run after dropping new sources in, or after changing tools/crop.py:
    python3 -I tools/make-photos.py /path/to/sources
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from crop import smart_crop
from PIL import Image, ImageOps

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/elite'
CAMPUS, GALLERY = 1400 / 1070, 4 / 3

# `top` is set only where the room's wood ceiling defeats the skin mask; see
# the note at the top of crop.py.
JOBS = [
    ('Elite Module-p02-05.jpg', 'campus/lab-wide.jpg',        CAMPUS,  (1400, 1070), 360),
    ('Elite Module-p02-02.jpg', 'campus/trainer.jpg',         CAMPUS,  (1400, 1070), None),
    ('Elite Module-p02-04.jpg', 'campus/counselling.jpg',     CAMPUS,  (1400, 1070), None),
    ('Elite Module-p02-02.jpg', 'gallery/class-laptops.jpg',  GALLERY, (1200, 900),  None),
    ('Elite Module-p02-03.jpg', 'gallery/edit-station.jpg',   GALLERY, (1200, 900),  None),
    ('Elite Module-p02-05.jpg', 'gallery/lab-corridor.jpg',   GALLERY, (1200, 900),  380),
    ('Elite Module-p02-06.jpg', 'gallery/lab-row.jpg',        GALLERY, (1200, 900),  None),
    ('Elite Module-p06-02.jpg', 'gallery/desk-work.jpg',      GALLERY, (1200, 900),  None),
    ('Elite Module-p27-02.jpg', 'gallery/lab-session.jpg',    GALLERY, (1200, 900),  825),
    ('Elite Module-p27-03.jpg', 'gallery/students-front.jpg', GALLERY, (1200, 900),  None),
    ('Elite Module-p27-04.jpg', 'gallery/batch-room.jpg',     GALLERY, (1200, 900),  None),
]

total = 0
for src, dst, ar, size, top in JOBS:
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, src))).convert('RGB')
    out = os.path.join('src/assets', dst)
    smart_crop(im, ar, top=top).resize(size, Image.LANCZOS).save(
        out, 'JPEG', quality=82, optimize=True, progressive=True)   # save() drops EXIF
    total += os.path.getsize(out)
print('%d photographs, %d KB' % (len(JOBS), total // 1024))
