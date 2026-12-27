"""Build print-ready Sonoma Lawn Games QR signs from the website fonts and artwork."""
from io import BytesIO
from pathlib import Path
import re

import qrcode
from fontTools.pens.basePen import BasePen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont as Font
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter, landscape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "output" / "pdf"
FONTS = ROOT / "src/app/fonts"
VIEW = ROOT / "public/images/sonoma.jpg"
DOMAIN = "sonomalawngames.com"
FOREST, SUN, MUTED = "#173F30", "#FFCC58", "#496353"
LINE, WHITE = "#A9BBAC", "#FFFFFF"
SERIF, SANS, BOLD = "Young", "Hanken", "HankenBold"

# The same destinations work on the original plaques. Keep the paths stable.
GAMES = {
    "cornhole": (
        "Cornhole", "Scan for rules and a scoreboard",
        [
            "Set boards 27 ft apart, or 21 ft for casual play.",
            "Count 3 points in the hole and 1 on the board.",
            "Score the difference each round. First to 21 wins.",
        ],
    ),
    "giant-jenga": (
        "Giant Jenga", "Scan for rules and a turn counter",
        [
            "Use one hand. Pull from below the top full row.",
            "Stack the block on top and wait 10 seconds.",
            "The last clean pull before the tower falls wins.",
        ],
    ),
    "giant-connect-four": (
        "Giant Connect Four", "Scan for rules and a match tracker",
        [
            "Take turns dropping one disc into a column.",
            "Line up four across, down or diagonally to win.",
            "Slide the bottom bar to release the discs and reset.",
        ],
    ),
}
STATION = (
    "Pick your game", "Scan for rules and scorekeeping",
    [entry[0] for entry in GAMES.values()],
)


def fonts():
    pdfmetrics.registerFont(TTFont(SERIF, str(FONTS / "young-serif.ttf")))
    for name, weight in [(SANS, 530), (BOLD, 720)]:
        font = Font(FONTS / "hanken-grotesk.woff2")
        instantiateVariableFont(font, {"wght": weight}, inplace=True)
        font.flavor = None
        buf = BytesIO()
        font.save(buf)
        pdfmetrics.registerFont(TTFont(name, BytesIO(buf.getvalue())))


class LogoPen(BasePen):
    def __init__(self, path):
        super().__init__(None)
        self.path = path

    def _moveTo(self, p):
        self.path.moveTo(*p)

    def _lineTo(self, p):
        self.path.lineTo(*p)

    def _curveToOne(self, a, b, c):
        self.path.curveTo(*a, *b, *c)

    def _closePath(self):
        self.path.close()


def brand(c, x, y, scale=1):
    """Draw the same landscape mark as the site, as vector paths."""
    c.saveState()
    c.translate(x, y)
    c.scale(scale, scale)
    c.saveState()
    c.translate(-67, 17)
    c.scale(.59, -.59)
    c.setFillColor(HexColor("#F9B536"))
    c.circle(43, 18, 11, stroke=0, fill=1)
    c.setFillColor(HexColor(FOREST))
    c.setStrokeColor(HexColor(FOREST))
    c.setLineWidth(2.8)
    c.setLineCap(1)
    source = (ROOT / "src/components/Brand.tsx").read_text()
    paths = re.findall(r'<path d="([^"]+)"', source)
    if len(paths) != 2:
        raise ValueError("Check the website logo paths before printing.")
    for i, data in enumerate(paths):
        path = c.beginPath()
        parse_path(data, LogoPen(path))
        c.drawPath(path, stroke=i, fill=1-i)
    c.restoreState()
    c.setFillColor(HexColor(FOREST))
    c.setFont(SERIF, 22)
    c.drawString(-21, -3, "Sonoma")
    text = c.beginText(-19, -13)
    text.setFont(BOLD, 7.3)
    text.setCharSpace(1.98)
    text.textOut("LAWN GAMES")
    text.setCharSpace(0)
    c.drawText(text)
    c.restoreState()


def qr(c, url, x, y, size):
    code = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, border=4)
    code.add_data(url)
    code.make(fit=True)
    grid = code.get_matrix()
    unit = size / len(grid)
    c.setFillColorRGB(1, 1, 1)
    c.rect(x, y, size, size, fill=1, stroke=0)
    path = c.beginPath()
    for row, cells in enumerate(grid):
        start = None
        for col, on in enumerate(cells + [False]):
            if on and start is None:
                start = col
            if not on and start is not None:
                path.rect(x + start * unit, y + size - (row+1)*unit, (col-start)*unit, unit)
                start = None
    c.setFillColorCMYK(0, 0, 0, 1)
    c.drawPath(path, fill=1, stroke=0)
    c.linkURL(url, (x, y, x+size, y+size), relative=1, thickness=0)


def title(c, text, x, y, font, size, width, color=FOREST):
    size = min(size, width / pdfmetrics.stringWidth(text, font, 1))
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawCentredString(x, y, text)


def plaque(c, slug, left, bottom, width, height, margin):
    game, scan, rules = GAMES[slug] if slug else STATION
    dest = DOMAIN + "/play" + ("/" + slug if slug else "")
    url = "https://" + dest
    c.saveState()
    c.translate(left, bottom)
    scale = height / 612
    c.scale(scale, scale)
    w, m = width / scale, margin / scale
    mid = w / 2
    inset = m + 20
    inside = w - 2 * inset
    # Keep all ink clear of the edges of the trimmed card.
    c.saveState()
    mask = c.beginPath()
    mask.roundRect(m, m, w-2*m, 612-2*m, 14)
    c.clipPath(mask, stroke=0)
    strip = m + 31
    art_width = w-2*m
    c.drawImage(str(VIEW), m, 148-art_width/3, art_width, art_width/3)
    c.setFillColor(HexColor(FOREST))
    c.rect(m, m, art_width, 31, fill=1, stroke=0)
    title(c, "Rent the games at " + DOMAIN, mid, m+11, BOLD, 12, inside, WHITE)
    c.linkURL("https://" + DOMAIN, (m, m, w-m, strip), relative=1, thickness=0)
    c.restoreState()
    c.setStrokeColor(HexColor(FOREST))
    c.setLineWidth(1.45)
    c.roundRect(m, m, w-2*m, 612-2*m, 14, stroke=1, fill=0)
    brand(c, mid, 554)
    c.setStrokeColor(HexColor(LINE))
    c.setLineWidth(.7)
    c.line(inset, 554, mid-82, 554)
    c.line(mid+82, 554, w-inset, 554)
    title(c, game, mid, 492, SERIF, 39, inside)
    title(c, scan, mid, 465, BOLD, 16.5, inside)
    qr(c, url, mid-91, 276, 182)
    title(c, dest, mid, 265, BOLD, 12.3, inside, MUTED)
    c.linkURL(url, (inset, 259, w-inset, 278), relative=1, thickness=0)
    rule_width = inside-30
    rule_font = SANS if slug else BOLD
    rule_size = min(14.5 if slug else 16.0, min(rule_width/pdfmetrics.stringWidth(t, rule_font, 1) for t in rules))
    for idx, text in enumerate(rules):
        y = 232-34*idx
        c.setFillColor(HexColor(SUN))
        c.circle(inset+10, y+1, 10, stroke=0, fill=1)
        title(c, str(idx+1), inset+10, y-3, BOLD, 12, 15)
        c.setFillColor(HexColor(FOREST))
        c.setFont(rule_font, rule_size)
        c.drawString(inset+29, y-4, text)
        if not slug:
            c.setFillColor(HexColor(MUTED))
            c.setFont(SANS, 13)
            c.drawRightString(w-inset, y-4, ("Scoreboard", "Turn counter", "Match tracker")[idx])
            target = "https://" + DOMAIN + "/play/" + list(GAMES)[idx]
            c.linkURL(target, (inset, y-12, w-inset, y+14), relative=1, thickness=0)
    c.restoreState()


def guide(c, x1, y1, x2, y2):
    c.setStrokeColor(HexColor("#8A968D"))
    c.setLineWidth(.4)
    c.line(x1, y1, x2, y2)


def new_pdf(path, name, pagesize):
    c = Canvas(str(path), pagesize=pagesize, pageCompression=1, invariant=1)
    c.setTitle("Sonoma Lawn Games | " + name)
    c.setAuthor("Sonoma Lawn Games")
    return c


def print_sets():
    OUTPUT.mkdir(exist_ok=True, parents=True)
    fonts()
    w, h = landscape(letter)
    c = new_pdf(OUTPUT / "Equipment-half-sheets.pdf", "Half-letter equipment signs", (w, h))
    for slug in GAMES:
        for left in (0, w/2):
            plaque(c, slug, left, 0, w/2, h, 23)
        for y in (24, h-43):
            guide(c, w/2, y, w/2, y+19)
        c.showPage()
    c.save()

    c = new_pdf(OUTPUT / "Full-page-signs.pdf", "Letter signs", letter)
    for slug in ("", *GAMES):
        plaque(c, slug, 0, 0, *letter, 28)
        c.showPage()
    c.save()

    c = new_pdf(OUTPUT / "Compact-tags.pdf", "4 x 6 and 3 x 4 inch tags", (w, h))
    for slug in GAMES:
        for left in (108, 396):
            plaque(c, slug, left, 90, 288, 432, 10)
        for x in (108, 396, 684):
            guide(c, x, 67, x, 86)
            guide(c, x, 526, x, 545)
        for y in (90, 522):
            guide(c, 85, y, 104, y)
            guide(c, 688, y, 707, y)
        c.showPage()
    for col, slug in enumerate(GAMES):
        left = 72 + col*216
        for bottom in (18, 306):
            plaque(c, slug, left, bottom, 216, 288, 10)
    # The tiny ticks sit on the trim line and stay outside the printed borders.
    for x in (72, 288, 504, 720):
        for y in (25, 299, 573):
            guide(c, x, y, x, y+14)
    for y in (18, 306, 594):
        guide(c, 45, y, 68, y)
        guide(c, 724, y, 747, y)
    c.showPage()
    c.save()


if __name__ == "__main__":
    print_sets()
