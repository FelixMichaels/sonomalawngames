# Sonoma Lawn Games SEO blueprint

Pre-February kit, updated Dec 26, 2026 for Sonoma Lawn Games.

Status: https://sonomalawngames.com is live on Vercel, deployed from FelixMichaels/sonomalawngames. Google Search Console property `sc-domain:sonomalawngames.com` is verified, and `https://sonomalawngames.com/sitemap.xml` was submitted with 10 discovered pages. `/play`, `/play/cornhole`, `/play/giant-jenga`, `/play/giant-connect-four`, and `POST /api/inquiry` are all live on `main` as of Dec 26, 2026.

Inventory the site can honestly claim: 2 cornhole sets, 2 Giant Jenga sets, 2 Giant Connect Four sets. 6 games total. That supports 2 simultaneous 3-game bundles, or 1 larger pack that uses most or all 6. Do not advertise games Felix does not own.

Locked weekend pricing. These match the live site price list, plus the park-neighbor tier Felix set for the park across from the house.

| Offer | Pickup | Delivery |
| --- | --- | --- |
| Single game | $60/weekend, Santa Rosa curbside/park pickup only | not offered |
| 3-Game Bundle (1 cornhole, 1 Giant Jenga, 1 Giant Connect Four) | $150/weekend pickup | $225 delivered and picked up within 20 miles of Santa Rosa |
| Full 6-Game Pack (2 cornhole, 2 Giant Jenga, 2 Giant Connect Four) | $250/weekend pickup | $325 delivered and picked up within 20 miles of Santa Rosa |
| Park-neighbor tier | $40 single game / $99 3-game set, same-day park handoff | not a delivery product |
| Refundable damage deposit | $100 on every booking | $100 on every booking |

Ops rules on the site:
- Default is Friday-to-Sunday Santa Rosa curbside pickup. The exact handoff spot is shared after booking. Do not publish the home address.
- Single games are pickup only.
- Delivery is offered on the 3-Game Bundle and the Full 6-Game Pack, within 20 miles of Downtown Santa Rosa. Delivery adds $75.
- Past 20 miles: ask for the town or ZIP and confirm before quoting. Do not publish an unlocked per-mile fee.
- $100 refundable damage deposit, collected when the booking is confirmed.
- Service area: Santa Rosa base, about 20 miles, covering Santa Rosa, Healdsburg, Sebastopol, Petaluma, Sonoma, Windsor, Rohnert Park.
- Park-neighbor pricing is for neighbors using the park nearby. Keep it off the public town pages unless Felix wants it listed. It belongs on the Nextdoor post.

No search-volume numbers are included. None were pulled from a keyword tool. Treat the keyword map as intent targets, then check Google Search Console after the site is live and indexed.

## Local keyword map

Primary intent: people renting lawn / yard games for a wedding, party, or backyard weekend in Sonoma County.

| Page | Primary phrase | Secondary phrases | Intent |
| --- | --- | --- | --- |
| / | yard game rentals Santa Rosa | lawn game rentals Sonoma County, giant yard games rental Santa Rosa | brand + local rental |
| /packages | yard game rental packages Sonoma County | wedding lawn game rental bundle, 3 game yard rental weekend | price shoppers |
| /games | giant jenga rental Santa Rosa | cornhole rental Santa Rosa, giant connect four rental Sonoma County | single-game renters |
| /faq | yard game rental policy Santa Rosa | lawn game rental deposit, yard game delivery Sonoma County | trust / objections |
| /santa-rosa-yard-game-rentals | Santa Rosa yard game rentals | Santa Rosa lawn games for parties, backyard game rental Santa Rosa | local party + pickup |
| /healdsburg-wedding-lawn-games | Healdsburg wedding lawn games | Healdsburg yard game rental, winery lawn games Healdsburg | wedding / winery |
| /sonoma-wedding-yard-games | Sonoma wedding yard games | Sonoma lawn game rentals, Sonoma Valley wedding lawn games | wedding |
| /petaluma-yard-game-rentals | Petaluma yard game rentals | Petaluma lawn game rental, Petaluma party yard games | party + wedding |
| /sebastopol-yard-game-rentals | Sebastopol yard game rentals | Sebastopol lawn games wedding, Sebastopol backyard games | party + wedding |
| /windsor-yard-game-rentals | Windsor yard game rentals | Windsor lawn game rental, Windsor party games | local party |
| /rohnert-park-yard-game-rentals | Rohnert Park yard game rentals | Rohnert Park lawn games, Cotati backyard game rental | local party |

Do not build thin duplicate town pages. Each town page needs unique local copy: drive-time reality from Santa Rosa, pickup vs delivery, which venues or event types are common there, and a clear package CTA. If a town page cannot be unique, do not publish it.

Wedding modifiers to weave in, not stuff: wedding lawn games, cocktail hour lawn games, welcome party yard games, winery wedding games, rehearsal dinner backyard games.

Party modifiers: birthday backyard games, graduation party lawn games, family reunion yard games, corporate picnic lawn games.

Season modifiers: spring wedding lawn games, summer backyard rentals. Season is April through October. Prep is now through February so pages can be indexed before inquiries spike.

## Page architecture (Next.js refresh)

The refreshed site is already live on GitHub + Vercel Pro. Use this section as the SEO checklist for later edits, including a UI polish pass.

### Global
- Header: logo wordmark Sonoma Lawn Games, Packages, Games, Service Area, FAQ, Book.
- Footer: service-area list (town names only), pickup vs delivery rule, no street address, contact method Felix chooses, link to FAQ/policy.
- No home address anywhere in HTML, schema, or images.
- Real photos of Felix's actual 6 games only. No stock that implies extra inventory.
- One primary CTA: request a date. Form fields: name, email or phone, event date, event town, pickup or delivery, package, guest count optional, notes.
- Until Stripe is approved, the form is an inquiry, not a payment.

### /
Homepage
- H1: Yard game rentals in Santa Rosa and Sonoma County
- Above the fold: 3-game weekend bundle, pickup default, delivery for bundles.
- Sections: what's included (the 6 owned games), packages snapshot, how pickup works, towns served, wedding vs backyard, FAQ teaser, inquiry CTA.
- Title: Yard Game Rentals Santa Rosa | Sonoma Lawn Games
- Meta: Weekend lawn game rentals in Santa Rosa and Sonoma County. Cornhole, Giant Jenga, and Giant Connect Four. Self-pickup or bundle delivery.

### /packages
Packages & Pricing
- H1: Packages and pricing
- Cards: single game pickup, 3-game bundle pickup, 3-game bundle delivered, premium / 6-game pack.
- State the delivery minimum and the 20-mile travel rule.
- Title: Yard Game Rental Packages | Sonoma County | Sonoma Lawn Games

### /games
Individual Games
- H1: The games
- Three sections, one per game type, with quantity owned (2 each).
- Single-game rule: self-pickup only.
- Title: Cornhole, Giant Jenga and Giant Connect Four Rentals | Santa Rosa

Optional child pages only if photos and copy are unique:
- /games/cornhole
- /games/giant-jenga
- /games/giant-connect-four

### /faq
FAQ & Rental Policy
- H1: FAQ and rental policy
- Answers must match the ops checklist: deposit, damage hold, weather, cancellation, pickup window, delivery minimum, travel fee, what's included, supervision, damage.
- Title: Rental Policy and FAQ | Sonoma Lawn Games

### Town landing pages
Each page:
- Unique H1 with town + yard/lawn games.
- 250-450 words of local copy, not a swapped town name.
- Package table.
- Pickup vs delivery note for that town.
- 3 local FAQs.
- Internal links to /packages, /games, /faq, and 2 neighboring town pages.
- Inquiry CTA with the town prefilled if easy.

1. /santa-rosa-yard-game-rentals
   - H1: Santa Rosa yard game rentals
   - Angle: home base, self-pickup default, backyard parties, graduations, neighborhood weekends.
   - Title: Santa Rosa Yard Game Rentals | Sonoma Lawn Games

2. /healdsburg-wedding-lawn-games
   - H1: Healdsburg wedding lawn games
   - Angle: wedding and winery cocktail-hour games, delivery only for bundles, travel rule if outside 20 miles.
   - Title: Healdsburg Wedding Lawn Games | Sonoma Lawn Games

3. /sonoma-wedding-yard-games
   - H1: Sonoma wedding yard games
   - Angle: Sonoma Valley weddings and outdoor receptions, bundle delivery.
   - Title: Sonoma Wedding Yard Games | Sonoma Lawn Games

4. /petaluma-yard-game-rentals
   - H1: Petaluma yard game rentals
   - Angle: farm and ranch venues plus backyard parties.
   - Title: Petaluma Yard Game Rentals | Sonoma Lawn Games

5. /sebastopol-yard-game-rentals
   - H1: Sebastopol yard game rentals
   - Angle: west county backyard parties and small outdoor weddings.
   - Title: Sebastopol Yard Game Rentals | Sonoma Lawn Games

6. /windsor-yard-game-rentals
   - H1: Windsor yard game rentals
   - Angle: north county parties and winery events, delivery for bundles.
   - Title: Windsor Yard Game Rentals | Sonoma Lawn Games

Rohnert Park can be a later page if the first five index and get impressions. Do not launch 7 thin town pages at once.

### /service-area
Optional hub linking the town pages. H1: Where we deliver and where pickup works. List towns. No map pin on the house.

### Technical SEO checklist
- One H1 per page.
- Canonical on the production domain once chosen.
- sitemap.xml with homepage, packages, games, faq, and published town pages.
- robots.txt allows crawl.
- Unique title and meta description per page.
- Image alt text describes the actual game, e.g. "Giant Jenga set on grass".
- Compress photos. Real photos beat generated ones for a rental.
- Mobile layout first. Marketplace and Google Business Profile traffic is mostly phone.
- Internal links from homepage to every town page.
- Search Console is already set up for sc-domain:sonomalawngames.com. Keep the DNS TXT record. Recheck indexing after new pages, including /play pages, are published.
- NAP consistency: business name Sonoma Lawn Games, service area Santa Rosa, CA, same contact method everywhere once Felix chooses a public one. Do not publish a placeholder phone, and do not publish the home street address.

## JSON-LD schema spec

Service Area Business. No street address. No geo coordinates of the home.

Put LocalBusiness on the homepage. Put Service on /packages and town pages. Put FAQPage only on /faq, and only for questions that are visible on that page.

### Homepage: LocalBusiness

Use a more specific type only if it fits. `LocalBusiness` is safe. Do not use a storefront type that implies customers visit a shop.

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://sonomalawngames.com/#business",
  "name": "Sonoma Lawn Games",
  "url": "https://sonomalawngames.com/",
  "description": "Seasonal yard game rentals based in Santa Rosa, serving Sonoma County. Cornhole, Giant Jenga, and Giant Connect Four for weddings, parties, and backyard weekends.",
  "image": "https://sonomalawngames.com/photos/three-game-bundle.jpg",
  "areaServed": [
    { "@type": "City", "name": "Santa Rosa" },
    { "@type": "City", "name": "Healdsburg" },
    { "@type": "City", "name": "Sebastopol" },
    { "@type": "City", "name": "Petaluma" },
    { "@type": "City", "name": "Sonoma" },
    { "@type": "City", "name": "Windsor" },
    { "@type": "City", "name": "Rohnert Park" },
    { "@type": "AdministrativeArea", "name": "Sonoma County" }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Santa Rosa",
    "addressRegion": "CA",
    "addressCountry": "US"
  },
  "priceRange": "$$"
}
```

Rules:
- Do not add `streetAddress`.
- Do not add `geo`.
- Add `telephone` and `email` only after Felix chooses public contact details.
- `image` must be a real hosted photo URL after the site exists. Do not point schema at a Lovable preview URL.

### Packages page: Service

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Yard game rental packages",
  "serviceType": "Lawn game and yard game rental",
  "provider": { "@id": "https://sonomalawngames.com/#business" },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Sonoma County"
  },
  "description": "Weekend rental of cornhole, Giant Jenga, and Giant Connect Four. Single games are self-pickup. Delivery is for bundles.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": "https://sonomalawngames.com/packages"
  }
}
```

Prices are locked. If schema includes a price, use the live pickup price for that offer: $60 single, $150 3-Game Bundle, $250 Full 6-Game Pack. Do not put the park-neighbor prices in public schema unless Felix wants that tier public.

Town page variant: same Service block, with `name` set to the town offer, for example "Healdsburg wedding lawn game rental", and `areaServed` set to that city.

### FAQ page: FAQPage

Only mark up Q&As that appear on the page.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you deliver yard games in Sonoma County?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Delivery is offered on the 3-Game Bundle ($225) and the Full 6-Game Pack ($325), within about 20 miles of Santa Rosa. Single games are Santa Rosa curbside pickup only, $60."
      }
    },
    {
      "@type": "Question",
      "name": "What games do you rent?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Two cornhole sets, two Giant Jenga sets, and two Giant Connect Four sets."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a deposit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A $100 refundable damage deposit is collected when the booking is confirmed and returned after the games come back complete and in rentable condition."
      }
    },
    {
      "@type": "Question",
      "name": "What happens if it rains?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Weather and cancellation terms are listed on the rental policy. Outdoor games can still be used under cover if the pieces stay dry."
      }
    }
  ]
}
```

Validate with Google's Rich Results Test after the pages are deployed. Schema does not replace a Google Business Profile.

## Indexing plan before February
- The marketing site and sitemap are already live and submitted. Check Search Console in January for indexed pages and queries.
- Add /play/cornhole, /play/giant-jenga, and /play/giant-connect-four before printing QR cards for the boards. After those pages are live, resubmit the sitemap.
- Keep town pages unique. Do not add thin duplicates.
- Do not buy links, directories, or ads in this kit.

## QR rules pages
Planned board-card destinations:
- https://sonomalawngames.com/play/cornhole : full rules + live scoreboard
- https://sonomalawngames.com/play/giant-jenga : full rules + turn counter
- https://sonomalawngames.com/play/giant-connect-four : full rules + match tracker

Each page should include a clear "Book these games" link back to https://sonomalawngames.com, with no address or phone number. These pages can be noindex if Felix wants them only for guests who scan a board, or indexable if they are useful public rules pages. Default: indexable, linked from /games, unless Felix says otherwise.
