# Physical QR plaques

These files are the current Sonoma Lawn Games board plaques. Guests scan a card on the crate, board, or frame and land on a mobile-first rules page with a scorekeeper.

## Destination URLs

Each QR code encodes one of these live URLs. Keep them live and mobile-first.

| Game | Encoded URL | Printed short URL |
| --- | --- | --- |
| Cornhole | https://sonomalawngames.com/play/cornhole | sonomalawngames.com/play/cornhole |
| Giant Jenga | https://sonomalawngames.com/play/giant-jenga | sonomalawngames.com/play/giant-jenga |
| Giant Connect Four | https://sonomalawngames.com/play/giant-connect-four | sonomalawngames.com/play/giant-connect-four |

The plaques show the brand, short rules, and `sonomalawngames.com`. They do not show a phone number or street address.

## Card sizes and print format

All PNG cards are portrait, RGB, 300 DPI.

| File | Pixel size | Print size |
| --- | --- | --- |
| `cornhole-qr-3x4.png` | 900 x 1200 | 3 x 4 in |
| `giant-jenga-qr-3x4.png` | 900 x 1200 | 3 x 4 in |
| `giant-connect-four-qr-3x4.png` | 900 x 1200 | 3 x 4 in |
| `cornhole-qr-4x6.png` | 1200 x 1800 | 4 x 6 in |
| `giant-jenga-qr-4x6.png` | 1200 x 1800 | 4 x 6 in |
| `giant-connect-four-qr-4x6.png` | 1200 x 1800 | 4 x 6 in |

`sonoma-lawn-games-qr-cards-print-sheet.pdf` is a 2-page US Letter sheet at 300 DPI:

- Page 1: portrait letter with three 3 x 4 in sticker cards at true size (900 x 1200 px).
- Page 2: landscape letter with three larger board plaques, about 3.3 x 5.0 in, rendered from the same 4 x 6 layout. Full-size 4 x 6 PNGs are the separate files above.

Print at 100% / actual size. Cut on the light guides. Laminate or print on waterproof vinyl. Matte laminate scans better in sun than gloss.

## Current palette, type, and copy

`make_cards.py` is the source of the current plaques. Match this art, or regenerate updated plaques with the script so they follow `design/direction.md`.

Palette:

- Forest `#1F3A2E`
- Cream `#F8F5EE`
- Walnut `#8C4A27`
- Terracotta `#B45309`
- Ink `#1C1917`
- White `#FFFFFF`
- Rule line `#E4D9C8`
- Header and footer accent `#E7C7A4`

Typography in the generator:

- Brand and game names: Fraunces
- Rules, callouts, and footer: Source Sans 3
- Font paths in the script point at `/usr/share/fonts/truetype/sand-box/google/`

Shared card copy:

- Header: `SONOMA LAWN GAMES` / `HOW TO PLAY`
- Footer: `Hosting an event in Sonoma County?` / `Book these games at sonomalawngames.com`

Cornhole rules:

- 27 ft apart (21 ft casual)
- 3 pts in the hole
- 1 pt on the board
- Cancellation scoring
- First to 21
- Callout: Scan for full rules + live scoreboard

Giant Jenga rules:

- One hand only
- Pull below the top complete row
- Stack on top
- Last clean pull before the crash wins
- Callout: Scan for full rules + turn counter

Giant Connect Four rules:

- Drop 1 disc per turn
- First to 4 in a row (across, down, or diagonal) wins
- Slide bottom bar to reset
- Callout: Scan for full rules + match tracker

QR settings: error correction H, quiet-zone border 4, black modules on white.

## Regenerating

`make_cards.py` writes 3 x 4 and 4 x 6 PNGs. `make_sheet.py` builds the US Letter PDF from the same renderer. Both scripts currently write to `/workspace/sonoma-lawn-games/qr-cards`. Point `OUT` and the `make_sheet.py` import path at this folder, and install `qrcode` plus Pillow, before regenerating.

If the site style changes, keep the encoded URLs the same unless the live `/play` routes change. After any reprint, scan each card with a phone and confirm it opens the matching page.
