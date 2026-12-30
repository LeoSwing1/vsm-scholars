"""Generate the full icon set from the VSM Scholars mark.

The shipped icons were placeholders from the original clone (a generic
green swirl). The real logo is a detailed badge: a graduation cap and
lightbulb inside a ring of text. That badge is unreadable below ~48px,
so the small sizes use a simplified mark taken from it -- the cap and
tassel in the logo's own green and amber. The full badge stays on the
site header and the share cards, where it has room.

  python3 -I tools/make-icons.py
"""
from PIL import Image, ImageDraw

GREEN = (10, 154, 74)      # matches theme_color in site.webmanifest
AMBER = (228, 149, 44)     # the lightbulb in the real badge
WHITE = (255, 255, 255)
S = 1024                   # master size, everything downsamples from here


def mark(size=S, pad=0.0, radius=0.22, bleed=False):
    """The cap-and-tassel mark. pad insets it for maskable safe zones."""
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if bleed:
        d.rectangle([0, 0, size - 1, size - 1], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, size - 1, size - 1],
                            radius=int(size * radius), fill=GREEN)

    s = 1.0 - pad * 2
    cx, cy, w = size / 2, size * (0.47 * s + pad), size * 0.36 * s

    # mortarboard
    d.polygon([(cx, cy - w * 0.60), (cx + w, cy),
               (cx, cy + w * 0.60), (cx - w, cy)], fill=WHITE)
    # cap body
    d.polygon([(cx - w * 0.54, cy + w * 0.20), (cx + w * 0.54, cy + w * 0.20),
               (cx + w * 0.54, cy + w * 0.80), (cx, cy + w * 1.04),
               (cx - w * 0.54, cy + w * 0.80)], fill=WHITE)
    # tassel, in the badge's amber
    tx, tw = cx + w * 0.80, size * 0.045 * s
    d.line([(tx, cy + w * 0.10), (tx, cy + w * 0.78)], fill=AMBER, width=int(tw))
    d.ellipse([tx - tw, cy + w * 0.78, tx + tw, cy + w * 0.78 + tw * 2], fill=AMBER)
    return im


def save(im, path, size):
    out = im.resize((size, size), Image.LANCZOS)
    out.save(path, optimize=True)
    return path


base = mark()
save(base, 'public/apple-touch-icon.png', 180)
save(base, 'public/assets/img/icon-192.png', 192)
save(base, 'public/assets/img/icon-512.png', 512)
# Android crops maskable icons to a circle, so inset the mark into the safe zone
save(mark(pad=0.11, bleed=True), 'public/assets/img/icon-512-maskable.png', 512)

# Multi-resolution .ico so the browser picks the right one per context
base.resize((48, 48), Image.LANCZOS).save(
    'public/favicon.ico', sizes=[(16, 16), (24, 24), (32, 32), (48, 48)])

print('wrote favicon.ico, apple-touch-icon.png, icon-192/512/512-maskable')
