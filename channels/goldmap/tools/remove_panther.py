import cv2, numpy as np, sys
src, out = sys.argv[1], sys.argv[2]
im = cv2.imread(src).astype(np.float32)
H, W = im.shape[:2]
rng = np.random.default_rng(3)

# ---------- mask covering the panther (incl. glow rim + whiskers) ----------
poly = np.array([(0,345),(90,310),(180,258),(238,200),(278,125),(318,52),(400,34),(470,52),(560,88),(650,108),
                 (705,110),(742,118),(760,160),(752,240),(748,300),(795,365),(808,420),(790,485),
                 (725,525),(640,552),(520,582),(380,598),(200,600),(0,592)], np.int32)
mask = np.zeros((H, W), np.uint8)
cv2.fillPoly(mask, [poly], 255)
mask = cv2.dilate(mask, np.ones((15, 15), np.uint8))
soft = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 14)[..., None]

# ---------- background plate: smooth low-res inpaint ----------
s = 8
small = cv2.resize(im, (W // s, H // s), interpolation=cv2.INTER_AREA).astype(np.uint8)
msmall = cv2.resize(mask, (W // s, H // s), interpolation=cv2.INTER_NEAREST)
msmall = cv2.dilate(msmall, np.ones((3, 3), np.uint8))
plate = cv2.inpaint(small, msmall, 12, cv2.INPAINT_TELEA)
plate = cv2.resize(plate, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32)
plate = cv2.GaussianBlur(plate, (0, 0), 10)
# keep the plate dark: clamp to the navy range seen around the panther
navy = np.array([52, 22, 4], np.float32)  # BGR
plate = np.minimum(plate, navy[None, None] * 1.6 + 20)

# ---------- fog ----------
def noise(scale):
    n = rng.random((H // scale + 2, W // scale + 2)).astype(np.float32)
    return cv2.resize(n, (W + 2 * scale, H + 2 * scale), interpolation=cv2.INTER_CUBIC)[scale:scale + H, scale:scale + W]
fog = noise(160) * .5 + noise(70) * .3 + noise(30) * .2
fog = np.clip((fog - .45) * 2.2, 0, 1)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
band = np.exp(-((yy - 500) / 95) ** 2) * (0.55 + 0.45 * (xx / W))       # smoky band at the base of the hero
band += np.exp(-((yy - 300) / 160) ** 2) * 0.25
fogc = np.array([120, 55, 10], np.float32)  # blue (BGR)
plate += (fog * band)[..., None] * fogc * .55

# ---------- grid, continuing the one on the right ----------
grid = np.zeros((H, W), np.float32)
x = 746.0
while x > -40:
    cv2.line(grid, (int(round(x)), 0), (int(round(x)), 420), 1, 1, cv2.LINE_AA); x -= 29.6
x = 746.0 + 29.6
while x < W:
    cv2.line(grid, (int(round(x)), 0), (int(round(x)), 420), 1, 1, cv2.LINE_AA); x += 29.6
for i in range(-14, 12):
    y940 = 162 + 31 * i
    slope = np.tan(np.radians(15 + 0.25 * (5 - i)))          # slightly steeper higher up, like the source
    p1 = (940, int(y940)); p0 = (-20, int(y940 + slope * 960))
    cv2.line(grid, p0, p1, 1, 1, cv2.LINE_AA)
gfade = np.clip((430 - yy) / 160, 0, 1) * np.clip(xx / 260, .35, 1)
gcol = np.array([95, 45, 8], np.float32)
plate += (grid * gfade * .38)[..., None] * gcol

# ---------- candlesticks bridging the left and right charts ----------
cand = np.zeros((H, W, 3), np.float32)
pts = [(262, 150), (380, 128), (470, 150), (560, 176), (640, 196), (712, 206)]
xs = np.arange(262, 714, 12.5)
ys = np.interp(xs, [p[0] for p in pts], [p[1] for p in pts]) + rng.normal(0, 7, len(xs))
for x, y in zip(xs, ys):
    body = rng.uniform(9, 26); wick = rng.uniform(6, 14)
    bright = rng.uniform(.75, 1.0)
    col = np.array([55, 160, 225], np.float32) * bright   # gold (BGR)
    xi = int(x)
    cv2.line(cand, (xi + 3, int(y - wick)), (xi + 3, int(y + body + wick)), (col * .7).tolist(), 1, cv2.LINE_AA)
    cv2.rectangle(cand, (xi, int(y)), (xi + 6, int(y + body)), col.tolist(), -1)
cglow = cv2.GaussianBlur(cand, (0, 0), 5)
cfade = np.clip((xx - 255) / 15, 0, 1)[..., None]
plate = plate + (cand * .9 + cglow * .5) * cfade

# ---------- red streak that sat over the panther on the left ----------
red = np.zeros((H, W, 3), np.float32)
cv2.line(red, (-10, 492), (75, 458), (40, 40, 255), 2, cv2.LINE_AA)
plate += cv2.GaussianBlur(red, (0, 0), 4) * 1.4 + red * .8

# ---------- composite + film grain to match the source texture ----------
plate += rng.normal(0, 2.2, plate.shape).astype(np.float32)
res = im * (1 - soft) + plate * soft
res = np.clip(res, 0, 255).astype(np.uint8)
cv2.imwrite(out, res)
cv2.imwrite(out.replace('.png', '_mask.png'), (soft[..., 0] * 255).astype(np.uint8))
