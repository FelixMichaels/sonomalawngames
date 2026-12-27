# Sonoma Lawn Games

Weekend rentals of handcrafted wooden lawn games based in Santa Rosa, serving Sonoma County.

## QR signs and neighborhood post

[Download the offline preview](https://github.com/FelixMichaels/sonomalawngames/raw/refs/heads/main/output/Sonoma-Lawn-Games-preview.zip), unzip it and open `index.html` to compare sign sizes and review the neighborhood post.

- [Print-ready PDFs](output/pdf) and [individual tags](output/qr-cards) match the website. See the [printing and lamination guide](design/print/README.md) for page numbers and sizes.
- The [neighborhood draft and graphic](output/neighborhood) are for same-day park handoffs. Keep this offer off the rental website.

## Edit prices

All weekend rates, the damage deposit, and the delivery radius live in `src/config/pricing.ts`. Change the numbers there; pages, the estimator, the quote form, and schema read from that file.

## Quote requests

`POST /api/inquiry` validates the form and returns a confirmation summary. It works without secrets in local development. In production, set Gmail SMTP (`SMTP_USER` and `SMTP_PASS`) or `RESEND_API_KEY` so every quote inquiry emails `INQUIRY_TO_EMAIL` (default `sonomalawngames@gmail.com`) with `replyTo` set to the customer. Copy `.env.example` for the full list. `INQUIRY_WEBHOOK_URL` remains an optional extra forwarder.

Set `NEXT_PUBLIC_SITE_URL` to the production origin when it differs from `https://sonomalawngames.com`.

## Scripts

```bash
npm run dev
npm run build
npm start
```

Pickup is described as Convenient Santa Rosa Curbside Pickup. Do not add a personal street address or phone number to the site.
