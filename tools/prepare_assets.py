# Asli assets ko web ke liye crop/compress karta hai. Run: python3 tools/prepare_assets.py
from PIL import Image, ImageDraw, ImageOps
import numpy as np, cv2
N, X, W = 'src/assets/new/', 'src/assets/extra-photos/', 'src/assets/web/'

def save(im, name, width=None, q=82):
    if width and im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(W + name + '.webp', quality=q, method=6)

# Page 1: mandir dwaar. Photo mein likha text hata kar lakdi ka panel saaf karte hain.
a = np.array(Image.open('tools/gate-source.png').convert('RGB'))
box = np.zeros(a.shape[:2], np.uint8)
for x0, y0, x1, y1 in [(250, 208, 700, 272), (240, 258, 708, 405), (168, 405, 778, 478), (240, 476, 705, 514), (255, 512, 690, 575)]:
    box[y0:y1, x0:x1] = 1
luma = a @ np.array([.3, .59, .11])
mask = cv2.dilate(((luma > 100) & (box == 1)).astype(np.uint8) * 255, np.ones((13, 13), np.uint8))
a = cv2.inpaint(a, mask, 9, cv2.INPAINT_TELEA)
grain = np.random.default_rng(3).normal(0, 1, (a.shape[0], a.shape[1] // 40 + 1))
grain = cv2.resize(grain.astype(np.float32), (a.shape[1], a.shape[0]))
a = np.clip(a + (grain * 7 * (cv2.GaussianBlur(mask, (15, 15), 0) / 255))[..., None], 0, 255).astype(np.uint8)
im = Image.fromarray(a)
im.paste(ImageOps.mirror(im.crop((14, 1535, 114, 1640))), (827, 1535))   # corner watermark hatao
save(im.crop((198, 660, 473, 1612)), 'gate-door-l', q=85)
save(im.crop((473, 660, 750, 1612)), 'gate-door-r', q=85)
ImageDraw.Draw(im).rectangle((198, 660, 749, 1611), fill=(70, 30, 6))
save(im, 'gate', q=84)
save(im.crop((0, 0, 941, 260)), 'gate-top', q=75)

def cut(name, width, out=None, q=84):
    im = Image.open(N + name + '.webp').convert('RGBA')
    bb = Image.fromarray(((np.array(im)[..., 3] > 30) * 255).astype(np.uint8)).getbbox()
    save(im.crop(bb), out or name, width, q)
    return im.crop(bb)
cut('arch', 860); cut('bell', 180); g = cut('garland', 72); cut('scroll', 760, q=85); cut('mandala', 560, q=65)
full = Image.open(N + 'garland.webp').convert('RGBA').crop((447, 76, 577, 160))
yy, xx = np.mgrid[0:full.height, 0:full.width]
cx, cy = full.width / 2, full.height / 2
alpha = np.array(full)[..., 3] * np.clip((40 - np.hypot(xx - cx, yy - cy)) / 4, 0, 1)
full.putalpha(Image.fromarray(alpha.astype(np.uint8)))
save(full.crop((int(cx) - 41, int(cy) - 41, int(cx) + 41, int(cy) + 41)), 'marigold', 40)
sheet = Image.open(N + 'lotus-petals.webp').convert('RGBA')
for name, (x, y, w, h), width in [('lotus', (254, 120, 1041, 784), 300), ('petal1', (73, 26, 271, 338), 40), ('petal2', (1207, 200, 277, 251), 40), ('petal3', (39, 695, 380, 258), 46)]:
    save(sheet.crop((x, y, x + w, y + h)), name, width)
# Maa Tapti: poora canvas, koi crop ya rang badlav nahi — sirf size chhota.
save(Image.open(N + 'maa-tapti-cutout.png').convert('RGBA'), 'maa', 1000, 90)
save(Image.open(N + 'multai-ghat.png').convert('RGB'), 'ghat', 1200, 80)
save(Image.open(N + 'door-left.webp').convert('RGB'), 'door', 360, 78)
for f, n in [('yatra-rath', 'g-rath'), ('darshan-mandir', 'g-mandir'), ('maa-tapti-1', 'g-shringar'), ('maa-tapti-4', 'g-deep')]:
    save(Image.open(X + f + '.jpg').convert('RGB'), n, 560, 74)

# Kamal: sirf bada phool rakhein, paas ki pankhudiyon ke kate tukde hata dein.
a = np.array(sheet.crop((254, 120, 254 + 1041, 120 + 784)))
_, lab, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 8).astype(np.uint8))
main = 1 + int(np.argmax(st[1:, 4]))
a[..., 3] = np.where(lab == main, a[..., 3], 0)
save(Image.fromarray(a), 'lotus', 300)

save(Image.open(N + 'surat-sangam.png').convert('RGB'), 'surat', 1200, 82)
wall = Image.open(N + 'temple-wall.png').convert('RGB')
save(wall, 'wall', 720, 72)
save(wall.crop((132, 722, 894, 868)), 'frieze', 600, 80)

# Page 2: shahi frame (chhat-toran-ghanti, stambh, kone). Text aur button-icon hata diye jaate hain.
src = Image.open('tools/darshan-source.png').convert('RGB')
src = src.resize((888, round(src.height * 888 / src.width)), Image.LANCZOS)
a = np.array(src)
box = np.zeros(a.shape[:2], np.uint8); box[258:328, 222:664] = 1
hsv = cv2.cvtColor(a, cv2.COLOR_RGB2HSV)
m = cv2.dilate(((hsv[..., 2] > 170) & (hsv[..., 1] < 235) & (box == 1)).astype(np.uint8) * 255, np.ones((11, 11), np.uint8))
src = Image.fromarray(cv2.inpaint(a, m, 9, cv2.INPAINT_TELEA))
src.paste(ImageOps.mirror(src.crop((30, 0, 160, 130))), (888 - 160, 0))   # speaker icon ki jagah nakkashi

def piece(boxx, poly, name, feather=14):
    c = src.crop(boxx).convert('RGBA'); al = Image.new('L', c.size, 0)
    ImageDraw.Draw(al).polygon(poly, fill=255)
    al = np.array(al)
    pad = np.pad(al, feather * 2, mode='edge')
    al = cv2.GaussianBlur(pad, (0, 0), feather / 2)[feather * 2:-feather * 2, feather * 2:-feather * 2]
    c.putalpha(Image.fromarray(al)); save(c, name, q=88)
piece((0, 0, 888, 430), [(0, 0), (888, 0), (888, 430), (716, 430), (660, 318), (228, 318), (172, 430), (0, 430)], 'royal-top', 34)
piece((0, 410, 158, 1300), [(0, 0), (103, 0), (103, 865), (0, 885)], 'royal-pillar-l', 16)
piece((730, 410, 888, 1300), [(55, 0), (158, 0), (158, 885), (55, 865)], 'royal-pillar-r', 16)
piece((0, 1450, 300, 1712), [(0, 0), (120, 5), (150, 105), (300, 262), (0, 262)], 'royal-corner-l', 12)
piece((588, 1450, 888, 1712), [(300, 0), (180, 5), (150, 105), (0, 262), (300, 262)], 'royal-corner-r', 12)

# chhat ke neeche ki seedhi rekha ko ghulayein (ghantiyan aur stambh poore rahein)
t = np.array(Image.open(W + 'royal-top.webp').convert('RGBA')).astype(np.float32)
yy, xx = np.mgrid[0:t.shape[0], 0:t.shape[1]]
keep = ((xx < 88) | (xx > 800)).astype(np.float32)
hsv = cv2.cvtColor(t[..., :3].astype(np.uint8), cv2.COLOR_RGB2HSV)
bells = (((xx > 100) & (xx < 225)) | ((xx > 665) & (xx < 795))) & (hsv[..., 0] > 14) & (hsv[..., 2] > 120)
keep = cv2.GaussianBlur(np.maximum(keep, bells.astype(np.float32)), (0, 0), 3)
ramp = np.clip((428 - yy) / 110, 0, 1)
t[..., 3] *= np.maximum(ramp, keep)
save(Image.fromarray(t.astype(np.uint8)), 'royal-top', q=88)

# Browser tab ka gol logo: mukh aur mukut
face = Image.open(N + 'maa-tapti-cutout.png').convert('RGBA').crop((470, 310, 1070, 910))
fav = Image.new('RGBA', face.size, (90, 12, 10, 255)); fav.alpha_composite(face)
ring = Image.new('L', (1920, 1920), 0); ImageDraw.Draw(ring).ellipse((0, 0, 1919, 1919), fill=255)
d = ImageDraw.Draw(fav); d.ellipse((2, 2, 597, 597), outline=(233, 189, 92, 255), width=20)
fav.putalpha(ring.resize(face.size, Image.LANCZOS))
fav.resize((192, 192), Image.LANCZOS).save('public/favicon.png', optimize=True)
