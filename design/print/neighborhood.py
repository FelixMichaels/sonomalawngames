"""Render the same-day park offer for the neighborhood post."""
from io import BytesIO

import pypdfium2 as pdfium
from reportlab.lib.colors import HexColor
from reportlab.pdfgen.canvas import Canvas

from signs import BOLD, FOREST, ROOT, SANS, SERIF, SUN, VIEW, WHITE, brand, fonts, title


def graphic():
    fonts()
    out = ROOT / "output/neighborhood"
    out.mkdir(parents=True, exist_ok=True)
    buf = BytesIO()
    c = Canvas(buf, pagesize=(540, 675), invariant=1)
    c.setFillColor(HexColor("#FAF9F1"))
    c.rect(0, 0, 540, 675, stroke=0, fill=1)
    brand(c, 270, 622, 1.34)
    title(c, "Party at the park?", 270, 524, SERIF, 49, 476)
    title(c, "Same-day lawn game rentals for Santa Rosa neighbors", 270, 487, SANS, 19.5, 466)
    title(c, "Cornhole   ·   Giant Jenga   ·   Giant Connect Four", 270, 453, BOLD, 18, 463)
    c.setFillColor(HexColor(FOREST))
    c.roundRect(28, 235, 484, 184, 16, fill=1, stroke=0)
    for x, label, price in [(150, "Any one game", 40), (390, "All three games", 99)]:
        title(c, label, x, 384, BOLD, 18, 220, WHITE)
        title(c, f"${price}", x, 321, SERIF, 54, 214, SUN)
        title(c, f"${price + 100} held at booking", x, 295, SANS, 16, 213, WHITE)
    c.setStrokeColor(HexColor("#648375"))
    c.setLineWidth(0.8)
    c.line(270, 293, 270, 391)
    c.line(48, 279, 492, 279)
    title(c, "Each hold includes a $100 refundable damage deposit.", 270, 251, BOLD, 16.5, 447, WHITE)
    title(c, "Message me with your date.", 270, 187, SERIF, 25, 483)
    title(c, "We’ll meet at the park. No delivery fee.", 270, 157, SANS, 17, 480)
    c.saveState()
    c.setFillColor(HexColor("#FAF9F1"))
    c.rect(0, 0, 540, 141, stroke=0, fill=1)
    c.setBlendMode("Multiply")
    c.drawImage(str(VIEW), 0, -39, 540, 180)
    c.restoreState()
    c.showPage()
    c.save()
    with pdfium.PdfDocument(buf.getvalue()) as doc:
        image = doc[0].render(scale=2).to_pil().convert("RGB")
        image.save(out / "Park-party.png", dpi=(144, 144))


if __name__ == "__main__":
    graphic()
