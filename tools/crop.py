"""Crop a photograph to an aspect ratio, centred on the people in it.

Run this whenever new photographs are added; it takes a source, a destination
and a ratio. `debug=True` reports which rule fired and where it cropped.

The history is worth keeping, because three plausible rules all failed:

  fixed fraction  — took a constant slice from the top. Put a ceiling fan dead
                    centre on the institute page. These rooms have tall
                    ceilings, so any constant is wrong for some photographs.

  gradient energy — edges per row. Fails because a slatted wood ceiling has
                    MORE edge energy than a group of seated people: grain,
                    panel joins, downlights and fan blades, all in focus.

  max-energy window — worse still. It maximises exactly the thing the ceiling
                    wins at, so it framed the ceiling deliberately rather than
                    by accident.

What works is asking the question directly. Every photograph here is a
photograph of people, so skin decides the window: a YCrCb mask, the vertical
band holding the middle 80% of its mass, and a crop centred on that. Energy is
only the fallback for a frame with no people in it (the street view), where it
behaves fine.

A face detector would be the textbook answer; this OpenCV build ships no
cascade files, and for "where are the people" a colour mask is sufficient --
it needs no count and no identity.

This rule frames eight of the eleven photographs correctly. It fails on the
three shot in rooms with WOOD ceilings, because varnished pine sits inside the
skin range in YCrCb -- warm, mid-saturation, exactly the hue the mask is
looking for -- and those ceilings fill half the frame. Rather than keep
bending the rule until it fits, those three pass an explicit `top`. A stated
override for an awkward frame is honest; a rule tuned until it happens to
agree with three hand-picked numbers is the same override, hidden.
"""
from PIL import Image, ImageFilter
import numpy as np

SKIN_MIN = 0.003          # below this, assume nobody is in frame


def _skin(rgb):
    r, g, b = rgb[..., 0] * 255, rgb[..., 1] * 255, rgb[..., 2] * 255
    cr = 128 + (0.5 * r - 0.418688 * g - 0.081312 * b)
    cb = 128 + (-0.168736 * r - 0.331264 * g + 0.5 * b)
    y = 0.299 * r + 0.587 * g + 0.114 * b
    return ((cr >= 133) & (cr <= 180) & (cb >= 77) & (cb <= 130) & (y > 50)).astype(float)


def smart_crop(im, ar, debug=False, top=None):
    rgb = np.asarray(im.convert('RGB')).astype(float) / 255.0
    cw, ch = im.size
    horizontal = cw / ch > ar
    n = int(ch * ar) if horizontal else int(cw / ar)
    full = cw if horizontal else ch
    span = full - n
    if span <= 0:
        return im

    if top is not None:                      # explicit window, see module note
        off = int(min(max(top, 0), span))
        if debug:
            print('    manual  window %d-%d of %d' % (off, off + n, full))
        return im.crop((off, 0, off + n, ch)) if horizontal else im.crop((0, off, cw, off + n))

    skin = _skin(rgb)
    prof = skin.sum(axis=0 if horizontal else 1)
    rule = 'skin'
    if skin.mean() < SKIN_MIN or prof.sum() <= 0:
        g = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.2))).astype(float)
        gy, gx = np.gradient(g)
        prof = np.hypot(gx, gy).sum(axis=0 if horizontal else 1)
        rule = 'energy'

    # centre on the middle 80% of the mass, so one stray patch cannot drag it
    cum = np.cumsum(prof) / prof.sum()
    lo = int(np.searchsorted(cum, 0.10))
    hi = int(np.searchsorted(cum, 0.90))
    off = int(min(max(((lo + hi) // 2) - n // 2, 0), span))
    if debug:
        print('    %-7s band %d-%d of %d, window %d-%d' % (rule, lo, hi, full, off, off + n))
    return im.crop((off, 0, off + n, ch)) if horizontal else im.crop((0, off, cw, off + n))
