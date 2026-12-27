"""Check every printed code at two resolutions and export the 300 DPI card images."""
from collections import Counter

import pypdfium2 as pdfium
from pypdf import PdfReader
import zxingcpp

from signs import OUTPUT

# Explicit expected destinations, independent of the PDF generator.
GAMES = ("cornhole", "giant-jenga", "giant-connect-four")
BASE = "https://sonomalawngames.com/play"
TAGS = OUTPUT.parent / "qr-cards"


def tiles(name, index):
    """Return game and trim bounds in inches, from the top left of the PDF."""
    if name == "Full-page-signs":
        yield ("", *GAMES)[index], (0, 0, 8.5, 11), None
    elif name == "Equipment-half-sheets":
        for x in (0, 5.5):
            yield GAMES[index], (x, 0, x+5.5, 8.5), None
    elif index < 3:
        for x in (1.5, 5.5):
            yield GAMES[index], (x, 1.25, x+4, 7.25), "4x6"
    else:
        for i, slug in enumerate(GAMES):
            for y in (.25, 4.25):
                x = 1 + 3*i
                yield slug, (x, y, x+3, y+4), "3x4"


def verify():
    TAGS.mkdir(exist_ok=True, parents=True)
    counts = Counter()
    for name, pages in (("Equipment-half-sheets", 3), ("Full-page-signs", 4), ("Compact-tags", 4)):
        path = OUTPUT / (name + ".pdf")
        pdf = pdfium.PdfDocument(path)
        reader = PdfReader(str(path))
        assert len(reader.pages) == pages
        size = (612, 792) if name == "Full-page-signs" else (792, 612)
        for i in range(pages):
            assert tuple(pdf[i].get_size()) == size
            text = reader.pages[i].extract_text()
            for dpi in (100, 300):
                rendered = pdf[i].render(scale=dpi/72).to_pil().convert("RGB")
                for slug, bounds, label in tiles(name, i):
                    img = rendered.crop(tuple(round(n*dpi) for n in bounds))
                    found = zxingcpp.read_barcodes(img, formats=zxingcpp.BarcodeFormat.QRCode)
                    url = BASE + ("/" + slug if slug else "")
                    assert [b.text for b in found] == [url], (name, i, slug, dpi, found)
                    assert url.removeprefix("https://") in text
                    counts[dpi] += 1
                    if label and dpi == 300:
                        img.save(TAGS / f"{slug}-qr-{label}.png", dpi=(300,300))
        pdf.close()
    assert counts == {100: 22, 300: 22}
    print("11 Letter pages, all 22 codes verified at 100 and 300 DPI, 6 individual PNGs exported.")


if __name__ == "__main__":
    verify()
