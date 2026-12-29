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

LOGO = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', 'img', 'logo-badge.png')

# course colours, matching src/config/course-colors.js
COURSE_HEX = {
    'digital-marketing': '#12C062', 'graphic-design': '#A78BFA', 'video-editing': '#F59E0B',
    'web-development': '#5B9BFF', 'app-development': '#22C9E5',
}
def hexrgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def accent_for(slug):
    for key, hx in COURSE_HEX.items():
        if key in slug:
            return hexrgb(hx)
    return GREEN

for r in ROWS:
    ACC = accent_for(r['slug'])
    im = Image.new('RGB', (W, H), INK); dr = ImageDraw.Draw(im)
    # green edge + soft glow in the corner
    dr.rectangle([0, 0, 10, H], fill=ACC)
    glow = Image.new('RGB', (W, H), INK); gd = ImageDraw.Draw(glow)
    gd.ellipse([W - 520, -300, W + 220, 380], fill=tuple(int(c * 0.26) for c in ACC))
    im = Image.blend(im, glow, 0.5); dr = ImageDraw.Draw(im)
    dr.rectangle([0, 0, 10, H], fill=ACC)

    dr.text((64, 70), 'MEERUT  &  NOIDA   ·   SINCE 2021', font=G(21), fill=ACC)

    head = headline(r['title'])
    size = 74 if len(head) < 34 else (62 if len(head) < 52 else 52)
    f = G(size)
    lines = wrap(dr, head, f, W - 128)[:3]
    y = 140
    for ln in lines:
        dr.text((64, y), ln, font=f, fill=WHITE); y += int(size * 1.14)

    y += 14
    fd = J(25)
    for ln in wrap(dr, r['description'], fd, W - 150)[:3]:
        dr.text((64, y), ln, font=fd, fill=DIM); y += 36

    # proof row, so the card says something instead of sitting empty
    py = H - 196
    chips = [('4.9', 'rated on Google'), ('5', 'courses'), ('2', 'campuses'), ('Live', 'client work')]
    cx = 64
    for big, small in chips:
        fb, fs = G(36), J(19)
        dr.text((cx, py), big, font=fb, fill=WHITE)
        dr.text((cx, py + 46), small, font=fs, fill=DIM)
        cx += int(max(dr.textlength(big, font=fb), dr.textlength(small, font=fs))) + 58

    dr.line([64, H - 108, W - 64, H - 108], fill=(38, 48, 42), width=1)

    # logo badge next to the wordmark
    bx, by = 64, H - 86
    try:
        badge = Image.open(LOGO).convert('RGBA').resize((46, 46), Image.LANCZOS)
        mask = Image.new('L', (46, 46), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, 45, 45], fill=255)
        im.paste(badge, (bx, by), mask)
        tx = bx + 60
    except Exception:
        tx = bx
    dr = ImageDraw.Draw(im)
    dr.text((tx, H - 78), 'VSM SCHOLARS', font=G(28), fill=WHITE)
    foot = 'vsmscholars.com'
    dr.text((W - 64 - dr.textlength(foot, font=J(22)), H - 72), foot, font=J(22), fill=DIM)

    im.save(os.path.join(OUT, r['slug'] + '.jpg'), quality=88, subsampling=1)

print('wrote', len(ROWS), 'share images to', OUT)
