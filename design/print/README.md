# QR signs for the lawn games

The [sign PDFs](../../output/pdf) and [individual tags](../../output/qr-cards) use the current website branding. Use these files for new equipment.

Print on US Letter paper, single-sided, at **100% or Actual Size**. Let your printer rotate the page to match the PDF. Use the trim marks to cut the paper before laminating.

| PDF in `output/pdf/` | Page selection | Finished paper size |
| --- | --- | --- |
| Compact-tags.pdf | Pages 1 to 3 each have a matching pair for one game. Page 4 has two of each game. | 4 × 6 in on pages 1 to 3, 3 × 4 in on page 4 |
| Equipment-half-sheets.pdf | Pages 1 to 3 each have two identical signs. Cut down the middle. | 5½ × 8½ in |
| Full-page-signs.pdf | Page 1 opens the game menu. Pages 2 to 4 each open a specific game. | 8½ × 11 in |

The game order is Cornhole, Giant Jenga, then Giant Connect Four. For a complete 4 × 6 set, print only pages 1 to 3 of Compact-tags.pdf. Individual 300 DPI PNGs are in `output/qr-cards/`.

## Finishing

1. Check the size against the crate or frame with one paper copy. Try the 4 × 6 tag first for a handle, or a half sheet for the broad side of a crate.
2. Laminate each card separately. Use a matte finish and leave the clear seal intact on every side. A hanging sleeve with a mounting tab lets you attach a loop without piercing the sealed area.
3. Keep the sign off the playing surface, release bar and moving parts. Avoid reflective tape over the code.
4. Scan the finished piece on a phone outdoors. Check the game name, rules and scorekeeper before making the remaining copies.

## Regenerate

From the repository root with Python 3.12 in an isolated environment, run

```sh
python -m pip install -r design/print/requirements.txt
python design/print/signs.py
python design/print/verify.py
python design/print/neighborhood.py
python design/print/preview.py
```

The generator reads the site's local Young Serif and Hanken Grotesk fonts, landscape logo and Sonoma illustration. It draws vector QR codes with high error correction and a four-module clear border. The verifier checks US Letter page dimensions and the printed fallback text, decodes each sign at 100 and 300 DPI, and exports the six compact PNGs.

Keep the public routes `/play`, `/play/cornhole`, `/play/giant-jenga` and `/play/giant-connect-four` on `https://sonomalawngames.com`. Existing physical signs rely on these URLs.

## Offline preview

Unzip [the preview](../../output/Sonoma-Lawn-Games-preview.zip) and open `index.html` in a browser. Send only the relevant PDF to the print shop.

The [neighborhood post](../../output/neighborhood) includes a text draft and a 1080 × 1350 graphic. Both are visible in this repository. Keep them outside `src/` and `public/` so the same-day offer stays separate from weekend rentals. Edit the text in `Nextdoor-draft.txt` and the graphic in `neighborhood.py`, then rebuild the preview. The preview script also creates a local copy in `out/private-preview/`.
