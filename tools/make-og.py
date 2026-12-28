import json, os, textwrap
from PIL import Image, ImageDraw, ImageFont

ROWS = json.load(open('/tmp/og-rows.json'))
OUT = 'public/og'; os.makedirs(OUT, exist_ok=True)
W, H = 1200, 630
INK = (10, 15, 12); GREEN = (15, 169, 88); GREEN2 = (22, 201, 100)
DIM = (158, 176, 166); WHITE = (255, 255, 255)
G = lambda s: ImageFont.truetype('tools/fonts/Geist.ttf', s)
J = lambda s: ImageFont.truetype('tools/fonts/Jakarta.ttf', s)

def wrap(dr, text, font, maxw):
    out, line = [], ''
    for w in text.split():
        t = (line + ' ' + w).strip()
        if dr.textlength(t, font=font) <= maxw: line = t
        else:
            if line: out.append(line)
            line = w
    if line: out.append(line)
    return out

def headline(title):
    t = title.strip()
    for tail in (' | VSM Scholars', ' | VSM', '| VSM Scholars', '| VSM'):
        if t.endswith(tail): t = t[: -len(tail)].strip()
    for lead in ('VSM Scholars | ', 'VSM Scholars: ', 'VSM | '):
        if t.startswith(lead): t = t[len(lead):].strip()
    return t or title.strip()

for r in ROWS:
    im = Image.new('RGB', (W, H), INK); dr = ImageDraw.Draw(im)
    # green edge + soft glow in the corner
    dr.rectangle([0, 0, 10, H], fill=GREEN)
    glow = Image.new('RGB', (W, H), INK); gd = ImageDraw.Draw(glow)
    gd.ellipse([W - 520, -300, W + 220, 380], fill=(16, 54, 34))
    im = Image.blend(im, glow, 0.5); dr = ImageDraw.Draw(im)
    dr.rectangle([0, 0, 10, H], fill=GREEN)

    dr.text((64, 70), 'MEERUT  &  NOIDA   ·   SINCE 2021', font=G(21), fill=GREEN2)

    head = headline(r['title'])
    size = 74 if len(head) < 34 else (62 if len(head) < 52 else 52)
    f = G(size)
    lines = wrap(dr, head, f, W - 128)[:3]
    y = 150
    for ln in lines:
        dr.text((64, y), ln, font=f, fill=WHITE); y += int(size * 1.14)

    y += 14
    fd = J(25)
    for ln in wrap(dr, r['description'], fd, W - 150)[:3]:
        dr.text((64, y), ln, font=fd, fill=DIM); y += 36

    dr.line([64, H - 108, W - 64, H - 108], fill=(38, 48, 42), width=1)
    dr.text((64, H - 78), 'VSM SCHOLARS', font=G(28), fill=WHITE)
    foot = 'vsmscholars.com'
    dr.text((W - 64 - dr.textlength(foot, font=J(22)), H - 72), foot, font=J(22), fill=DIM)

    im.save(os.path.join(OUT, r['slug'] + '.jpg'), quality=88, subsampling=1)

print('wrote', len(ROWS), 'share images to', OUT)
