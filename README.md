# Sonoma Lawn Games

Weekend rentals of handcrafted wooden lawn games based in Santa Rosa, serving Sonoma County.

**Building or updating the site?** Start with [DESIGN.md](DESIGN.md) for the visual system, screenshots, booking flow, pricing rules, printed QR destinations and release checks.

## QR signs and neighborhood post

[Download the offline preview](https://github.com/FelixMichaels/sonomalawngames/raw/refs/heads/main/output/Sonoma-Lawn-Games-preview.zip), unzip it and open `index.html` to compare sign sizes and review the neighborhood post.

- [Print-ready PDFs](output/pdf) and [individual tags](output/qr-cards) match the website. See the [printing and lamination guide](design/print/README.md) for page numbers and sizes.
- The [neighborhood draft and graphic](output/neighborhood) are for same-day park handoffs. Keep this offer off the rental website.

## Edit prices

Weekend rates, the deposit and the delivery radius live in [pricing.ts](src/config/pricing.ts). For an approved change, update the configuration and check the [rental and deposit amounts](DESIGN.md#rental-prices-and-deposits) across the site, email and structured data.

## Quote requests

`POST /api/inquiry` validates the form and returns a confirmation summary. It works without secrets in local development. Vercel uses Gmail SMTP (`SMTP_USER` and `SMTP_PASS`) for inquiry alerts, with the customer as the reply-to contact. Keep the recipient (`INQUIRY_TO_EMAIL`) server-side. The optional Resend and webhook settings are in `.env.example`.

Set `NEXT_PUBLIC_SITE_URL` to the production origin when it differs from `https://sonomalawngames.com`.

## Scripts

```bash
npm run dev
npm run build
npm start
```

Pickup is described as Convenient Santa Rosa Curbside Pickup. Do not add a personal street address or phone number to the site.
