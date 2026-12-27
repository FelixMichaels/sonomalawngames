"""Build the offline review ZIP from the same PDFs and graphics used for printing."""
from html import escape
from pathlib import Path
import re
import shutil
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

import pypdfium2 as pdfium

from signs import FONTS, GAMES, OUTPUT, ROOT

HERE = Path(__file__).resolve().parent
FILES = OUTPUT.parent
ZIP = FILES / "Sonoma-Lawn-Games-preview.zip"


def build(folder):
    assets = folder / "assets"
    assets.mkdir()
    for font in ("hanken-grotesk", "young-serif"):
        for suffix in (".woff2", "-OFL.txt"):
            shutil.copyfile(FONTS / (font + suffix), assets / (font + suffix))
    source = (ROOT / "src/components/Brand.tsx").read_text()
    svg = re.search(r"<svg.*?</svg>", source, re.S).group()
    svg = svg.replace('className="brand-landscape"', 'xmlns="http://www.w3.org/2000/svg" color="#173f30"')
    (assets / "brand.svg").write_text(svg.replace("strokeWidth", "stroke-width").replace("strokeLinecap", "stroke-linecap"))

    for name in ("Compact-tags", "Equipment-half-sheets", "Full-page-signs"):
        path = OUTPUT / f"{name}.pdf"
        shutil.copyfile(path, folder / path.name)
        with pdfium.PdfDocument(path) as pdf:
            for i, page in enumerate(pdf, 1):
                sheet = page.render(scale=2).to_pil().convert("RGB")
                sheet.save(assets / f"{name}-{i}.png", optimize=True)
                if name == "Equipment-half-sheets":
                    half = sheet.crop((0, 0, sheet.width // 2, sheet.height))
                    half.save(assets / f"half-{i}.png", optimize=True)

    for i, slug in enumerate(GAMES, 1):
        for size in ("3x4", "4x6"):
            card = FILES / "qr-cards" / f"{slug}-qr-{size}.png"
            shutil.copyfile(card, assets / f"{size}-{i}.png")
    for name in ("Nextdoor-draft.txt", "Park-party.png"):
        shutil.copyfile(FILES / "neighborhood" / name, folder / name)
    shutil.copyfile(HERE / "Printing.txt", folder / "Printing.txt")
    template = (HERE / "preview.template.html").read_text()
    draft = (folder / "Nextdoor-draft.txt").read_text().strip()
    (folder / "index.html").write_text(template.replace("{{DRAFT}}", escape(draft)))


def package():
    # Build in an empty folder so unrelated files never enter the download.
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        build(folder)
        with ZipFile(ZIP, "w") as archive:
            for path in sorted(folder.rglob("*")):
                if path.is_file():
                    entry = ZipInfo("Sonoma-Lawn-Games/" + path.relative_to(folder).as_posix())
                    archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED)
        shutil.copytree(folder, ROOT / "out/private-preview", dirs_exist_ok=True)
    print(ZIP.relative_to(ROOT))


if __name__ == "__main__":
    package()
