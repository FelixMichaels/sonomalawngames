#!/usr/bin/env python3
"""US Letter print sheet for Sonoma Lawn Games QR cards."""
import sys
sys.path.insert(0, "/workspace/sonoma-lawn-games/qr-cards")
from make_cards import render_card, GAMES
from PIL import Image, ImageDraw, ImageFont

OUT = "/workspace/sonoma-lawn-games/qr-cards/sonoma-lawn-games-qr-cards-print-sheet.pdf"
DPI = 300
GUIDE = "#B7B1A6"
LABEL = "#6B6560"
SANS = "/usr/share/fonts/truetype/sand-box/google/Source Sans 3/SourceSans3-VariableFont_wght.ttf"

def font(size, weight=600):
    f = ImageFont.truetype(SANS, size)
    try:
        f.set_variation_by_axes([weight])
    except Exception:
        pass
    return f

def crop_marks(draw, x, y, w, h, length=28, gap=10, width=2):
    # light corner crop marks, outside the card
    corners = [
        (x, y, -1, -1),
        (x + w, y, 1, -1),
        (x, y + h, -1, 1),
        (x + w, y + h, 1, 1),
    ]
    for cx, cy, sx, sy in corners:
        draw.line([(cx + sx * gap, cy), (cx + sx * (gap + length), cy)], fill=GUIDE, width=width)
        draw.line([(cx, cy + sy * gap), (cx, cy + sy * (gap + length))], fill=GUIDE, width=width)
    # faint dashed outline just outside the card edge
    dash = 14
    inset = 4
    x0, y0, x1, y1 = x - inset, y - inset, x + w + inset, y + h + inset
    def dashed_h(xa, xb, yy):
        xx = xa
        while xx < xb:
            draw.line([(xx, yy), (min(xx + dash, xb), yy)], fill=GUIDE, width=1)
            xx += dash * 2
    def dashed_v(ya, yb, xx):
        yy = ya
        while yy < yb:
            draw.line([(xx, yy), (xx, min(yy + dash, yb))], fill=GUIDE, width=1)
            yy += dash * 2
    dashed_h(x0, x1, y0)
    dashed_h(x0, x1, y1)
    dashed_v(y0, y1, x0)
    dashed_v(y0, y1, x1)

def label(draw, text, cx, y, size=26):
    f = font(size, 600)
    b = draw.textbbox((0, 0), text, font=f)
    w = b[2] - b[0]
    draw.text((cx - w / 2 - b[0], y - b[1]), text, font=f, fill=LABEL)

# Page 1: portrait letter, three 3x4 stickers at true size
p1 = Image.new("RGB", (int(8.5 * DPI), int(11 * DPI)), "white")
d1 = ImageDraw.Draw(p1)
label(d1, "SONOMA LAWN GAMES  ·  3 x 4 in waterproof sticker cards  ·  print at 100% / actual size", p1.width / 2, 48, 28)
label(d1, "Cut on the light guides. Laminate or use waterproof vinyl. Do not scale to fit.", p1.width / 2, 88, 24)

cards_3x4 = []
for g in GAMES:
    img, _, _ = render_card(g, 900, 1200)
    cards_3x4.append(img)

cw, ch = 900, 1200
gap_x = 150
top_y = 180
left_x = (p1.width - (cw * 2 + gap_x)) // 2
positions = [
    (left_x, top_y),
    (left_x + cw + gap_x, top_y),
    ((p1.width - cw) // 2, top_y + ch + 160),
]
for img, (x, y) in zip(cards_3x4, positions):
    p1.paste(img, (x, y))
    crop_marks(d1, x, y, cw, ch)

label(d1, "3 x 4 in  ·  900 x 1200 px  ·  300 DPI", p1.width / 2, p1.height - 70, 22)

# Page 2: landscape letter, three larger plaques scaled from the 4x6 art with nearest-neighbor
# so QR modules stay square. Native render at the placed size is cleaner.
land_w, land_h = int(11 * DPI), int(8.5 * DPI)
p2 = Image.new("RGB", (land_w, land_h), "white")
d2 = ImageDraw.Draw(p2)
label(d2, "SONOMA LAWN GAMES  ·  larger board plaques  ·  print at 100% / actual size, landscape", land_w / 2, 36, 28)
label(d2, "Each plaque is about 3.3 x 5.0 in. Cut on the light guides, laminate, attach to the board or crate.", land_w / 2, 74, 24)

margin_x = 90
gap = 70
top = 140
avail_w = land_w - margin_x * 2 - gap * 2
card_w = avail_w // 3
card_h = int(round(card_w * 1.5))
# keep bottom margin
if top + card_h > land_h - 90:
    card_h = land_h - 90 - top
    card_w = int(round(card_h / 1.5))

plaques = []
for g in GAMES:
    img, _, _ = render_card(g, card_w, card_h)
    plaques.append(img)

total = card_w * 3 + gap * 2
x = (land_w - total) // 2
for img in plaques:
    p2.paste(img, (x, top))
    crop_marks(d2, x, top, card_w, card_h)
    x += card_w + gap

inches_w = card_w / DPI
inches_h = card_h / DPI
label(d2, f"plaque size {inches_w:.2f} x {inches_h:.2f} in  ·  300 DPI  ·  full-size 4 x 6 PNGs are separate files", land_w / 2, land_h - 52, 22)

p1.save(OUT, "PDF", resolution=DPI, save_all=True, append_images=[p2])
p1.save("/workspace/sonoma-lawn-games/qr-cards/_sheet-page1.png", dpi=(DPI, DPI))
p2.save("/workspace/sonoma-lawn-games/qr-cards/_sheet-page2.png", dpi=(DPI, DPI))
print("wrote", OUT, "plaque", card_w, card_h, f"{inches_w:.2f}x{inches_h:.2f}in")
