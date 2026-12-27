# Sonoma Lawn Games launch kit

Operational and brand reference for Sonoma Lawn Games. The site redesign lives in `design/` and `src/`. This folder is purely operational and brand reference context.

## Directory map

```
launch-kit/
  README.md
  seo-blueprint.md
  marketplace-and-nextdoor.md
  gbp-and-ops-checklist.md
  b2b-outreach-targets.md
  qr-cards/
    README.md
    make_cards.py
    make_sheet.py
    sonoma-lawn-games-qr-cards-print-sheet.pdf
    cornhole-qr-3x4.png
    cornhole-qr-4x6.png
    giant-jenga-qr-3x4.png
    giant-jenga-qr-4x6.png
    giant-connect-four-qr-3x4.png
    giant-connect-four-qr-4x6.png
```

- `seo-blueprint.md`: local SEO, page architecture, schema, and indexing notes.
- `marketplace-and-nextdoor.md`: Marketplace listings, Nextdoor park-neighbor post, photo shot list, and warmup cadence.
- `gbp-and-ops-checklist.md`: Google Business Profile setup, pickup privacy, rental ops, and QR attachment steps.
- `b2b-outreach-targets.md`: verified Sonoma County venue and planner targets, plus unsent outreach templates.
- `qr-cards/`: physical QR plaque assets, generator scripts, print sheet, and plaque specs.

## Locked business rules

Inventory is 6 games: 2 Cornhole, 2 Giant Jenga, and 2 Giant Connect Four.

Whole-weekend standard website pricing:

- Single game: $60, Santa Rosa pickup only
- 3-Game Bundle: $150 pickup / $225 delivered within 20 miles
- Full 6-Game Pack: $250 pickup / $325 delivered within 20 miles
- Refundable damage deposit: $100 on every booking

The Nextdoor park-neighbor tier ($40 single / $99 3-game, same-day) stays OFF the public website.

Privacy: public contact is `hello@sonomalawngames.com` only. Do not publish a personal phone number or home street address.

## Play pages and QR plaques

These destinations must stay live and mobile-first:

- https://sonomalawngames.com/play
- https://sonomalawngames.com/play/cornhole
- https://sonomalawngames.com/play/giant-jenga
- https://sonomalawngames.com/play/giant-connect-four

Quote requests go through `POST /api/inquiry`. Plaque specs, current card art, and generator scripts are in `launch-kit/qr-cards/`. If plaques are regenerated, match `design/direction.md`.
