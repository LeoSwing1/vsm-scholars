"""Regenerate every campus and gallery photograph from the source set.

Run after dropping new sources in, or after changing tools/crop.py:
    python3 -I tools/make-photos.py /path/to/sources
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from crop import smart_crop
from PIL import Image, ImageOps, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/elite'
CAMPUS, GALLERY = 1400 / 1070, 4 / 3

# Never enlarge. The first pass resized every crop up to a fixed 1400 or 1200
# wide regardless of what the source held, which on the street photo meant a
# 525px crop blown up 2.67x -- 2.6 million invented pixels carrying no detail,
# which is exactly what "blurry" looks like. A file is now written at its
# native crop width when that is smaller than the target, and a mild unsharp
# is applied only where the image was genuinely reduced, since downscaling
# softens edges and sharpening an upscale just sharpens the guesswork.

# `top` is set only where the room's wood ceiling defeats the skin mask; see
# the note at the top of crop.py.
JOBS = [
    # The street photo is the smallest source in the set at 675x900, so it uses
    # the FULL frame width -- an earlier hand crop took only 525px of it and
    # threw away a fifth of the detail the photo actually had before enlarging
    # what was left. top is set by hand because the green board, not the people,
    # is the subject here.
    ('Elite Module-p28-01.jpg', 'campus/building.jpg',       CAMPUS,  (1400, 1070), 340),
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
capped = []
for src, dst, ar, size, top in JOBS:
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, src))).convert('RGB')
    crop = smart_crop(im, ar, top=top)
    tw, th = size
    if crop.width < tw:                       # cap at what the source actually holds
        tw, th = crop.width, round(crop.width / ar)
        capped.append('%s %dpx (source had no more)' % (dst.split('/')[-1], tw))
    shrunk = tw < crop.width
    img = crop.resize((tw, th), Image.LANCZOS)
    if shrunk:
        img = img.filter(ImageFilter.UnsharpMask(radius=0.8, percent=60, threshold=3))
    out = os.path.join('src/assets', dst)
    img.save(out, 'JPEG', quality=86, optimize=True, progressive=True)   # save() drops EXIF
    total += os.path.getsize(out)
print('%d photographs, %d KB' % (len(JOBS), total // 1024))
if capped:
    print('capped at native size rather than enlarged:')
    for c in capped: print('   ' + c)
