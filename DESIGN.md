# Sonoma Lawn Games design guide

**Hosts** need to see the games, compare a weekend rental with the total due at booking, and ask about a date. **Guests** scan a sign on the equipment to find rules and keep score on one phone. Start each change by deciding which of those jobs it helps.

[Visual system](#visual-system) · [Page layouts](#page-layouts) · [Prices and deposits](#rental-prices-and-deposits) · [Availability](#availability) · [Inquiry API](#inquiry-api) · [Routes and signs](#routes-and-signs) · [Release checks](#release-checks)

[![The opening view pairs a shaded headline with a wooden cornhole board in the sun.](design/screens/hero.jpg)](design/screens/home-desktop.jpg)

## What to preserve

- **A quote is free.** The form requests a weekend date. The team replies by email. An inquiry collects nothing and reserves no games. Only a confirmed booking collects the rental fee and the refundable $100 damage deposit.
- **The only customer-facing email is `hello@sonomalawngames.com`.** Use [`site.email`](src/config/site.ts). Keep the home address, personal phone number and mail routing out of copy, metadata, structured data, screenshots and signs. Share the pickup spot after booking.
- **Printed links are permanent.** Customers already have plaques pointing at the four game URLs. Preserve the [14 sitemap paths](#routes-and-signs), the separate `/availability` page and the [existing inquiry payload](#inquiry-api).
- **Weekend prices and stock are fixed.** The [neighborhood post](output/neighborhood) is a separate same-day offer. Keep it outside `src/` and `public/`, including search metadata and the quote form. The repository itself is public.

## Visual system

The chosen direction is **A weekend in the vines**. Show how a gathering feels through the wood grain, canvas bags, a hand on the tower and late light on a Sonoma lawn. Use the landscape mark, the shape of the lettering and the local scenery to make the business recognizable. The [original brief](design/direction.md) explains the alternatives.

### Color and type

Use the variables in [globals.css](src/app/globals.css). The values below help match other media. In the app, reference the tokens so changes stay consistent.

| Role | Tokens and values | Use |
| --- | --- | --- |
| Paper | `--linen` `#faf9f1` · `--cream` `#fffef9` | Page, header and lighter input surfaces |
| Print | `--ink` `#173b2c` · `--muted` `#516358` | Headings and body, then supporting text |
| Forest | `--forest` `#173f30` · `--forest-soft` `#285844` | Primary controls on paper, calendar, rates, footer and hover |
| Sun | `--sun` `#ffcc58` | Actions on dark backgrounds, selected date and small highlights with dark text |
| Separation | `--line` `#d6dacb` · `--linen-deep` `#eef0df` | Fine rules and highlighted options |
| Feedback | `--oak` `#885025` · `--oak-deep` `#9c311d` | Hovered links and validation errors on paper |

**Young Serif** at weight 400 carries headings, the wordmark and prominent totals. Keep the slight negative tracking and balanced lines. **Hanken Grotesk** carries body text, labels, buttons and data. Both ship [locally with licenses](src/app/fonts) through [layout.tsx](src/app/layout.tsx).

Use `--type-small` and `--type-base` for 14 and 16 px text at the default root size. Move up through `--type-lead`, `--type-title`, `--type-section`, `--type-page` and `--type-hero`. These scale with the viewport. Reserve the largest size for the opening headline.

### Composition and controls

- Align content to `.wrap` and `.columns`. The 12-column grid caps at 1320 px. Share `--inset` and `--gutter` across sections. A typical split uses five columns for the introduction and columns 7–12 for the task.
- Use `--space-1` through `--space-9` for 4, 8, 12, 16, 24, 40, 64, 96 and 144 px. Use `--section-pad` for fluid section spacing. Let the gallery, open game lineup, green price table and illustrated landscape give the page its rhythm. Avoid a box around every section.
- Reuse [Brand](src/components/Brand.tsx) and the [line icons](src/components/Icons.tsx). Use rounded primary buttons, underlined secondary links and simple dividers. Most buttons are 52 px tall, fields 48 px with 12 px corners, and photos use `--radius` at 18 or 14 px.
- Keep arrows for directional actions like changing photos. A game image and title share one link. Ordinary section links need no trailing arrow. Preserve visible focus, labeled icon buttons, pressed and disabled states, the skip link and reduced motion.
- Put site-wide styles in [globals.css](src/app/globals.css), shared rental layouts in [rentals.css](src/app/rentals.css) and feature-specific rules in the matching CSS module. Reuse the existing Tailwind theme aliases where appropriate.

### Voice and imagery

Keep the voice **local, sunny and easygoing**. Give the practical answer first, as in “Pick up curbside in Santa Rosa on Friday and return on Sunday.” Use exact prices, inclusions and next steps. Avoid invented reviews, urgency, venue endorsements, stock badges or a promise of instant availability.

The [artwork record](design/imagery.md) identifies the generated images and their prompts. Check equipment details against the real rentals before treating an image as product documentation. Keep meaningful alt text on game images and empty alt text on decorative scenery.

## Page layouts

| Visitor’s question | Design decision | Where to work |
| --- | --- | --- |
| What can I rent here? | Open with “Lawn game rentals in Sonoma County,” one line of context and **View packages**. Follow with the three games, weekend prices, service area and a final invitation. | [Home](src/app/page.tsx) · [Gallery](src/components/LawnGallery.tsx) · [Game lineup](src/components/GameLineup.tsx) |
| Will the games fit? | Pair a close view with included pieces, dimensions and play space. **Request this game** carries the selected game into a single pickup inquiry. | [Games page](src/app/games/page.tsx) · [Game data](src/config/games.ts) · [Game art](src/components/GameArt.tsx) |
| What will I pay? | Use the same interactive comparison on home and packages. Show pickup and delivery side by side. Explain the deposit alongside prices and open the refund question first. | [Estimator](src/components/PackageEstimator.tsx) · [Cost display](src/components/RentalCost.tsx) · [FAQ](src/app/faq/page.tsx) |
| Can you deliver here? | Give each town useful local copy, a rate table, the pickup policy, nearby links and a prefilled inquiry. Check the venue or ZIP before promising delivery. | [Town template](src/components/TownLanding.tsx) · [Towns](src/config/towns.ts) · [Local copy](src/data/town-copy.ts) |
| Is my date free? | Keep the calendar and form on a dedicated page. Preserve the visitor’s selections and make the reply process clear. | [Availability page](src/app/availability/page.tsx) · [Quote form](src/components/QuoteForm.tsx) |
| How do we play? | Show short numbered rules and usable score controls close together. On phones, provide **Keep score** and **Back to rules**. | [Game guides](src/app/play) · [Score controls](src/components/play) |

**Frame the opening photo for each screen.** On desktop put the copy in the shade on the left and the board in the light on the right. At 700 px and below, [the gallery](src/components/LawnGallery.module.css) uses a separate portrait image so the board stays visible below the copy. Support horizontal swipes and labeled buttons while leaving vertical scrolling alone.

**Keep the next step visible.** The opening button jumps to `#packages`. The sticky header offers **Check availability**, switches to a menu at 900 px and shortens the action to **Check dates** at 560 px. Keep links like `/#service-area` and `/games#cornhole` clear of the header using `--header` and scroll padding.

[Home on desktop](design/screens/home-desktop.jpg) · [Home on a phone](design/screens/home-mobile.jpg) · [Package comparison](design/screens/packages.jpg) · [FAQ on desktop](design/screens/faq-desktop.jpg) · [FAQ on a phone](design/screens/faq-mobile.jpg)

## Rental prices and deposits

Use [pricing.ts](src/config/pricing.ts) for `listedPackages()`, `quotePrice()`, `dueAtBooking()` and `formatUsd()`. These are the expected results for a Friday–Sunday weekend. One **$100 refundable damage deposit** applies to the entire booking. Collect the rental fee plus that deposit at booking confirmation, then refund the $100 in full within 24 hours of Sunday evening return once the games come back complete and undamaged.

| Package | Contents | Pickup rental | Pickup due at booking | Delivered rental | Delivered due at booking |
| --- | --- | ---: | ---: | ---: | ---: |
| Single Game | Any one game | $60 | $160 | Pickup only | — |
| 3-Game Bundle | One of each game | $150 | $250 | $225 | $325 |
| Full 6-Game Pack | Two of each game | $250 | $350 | $325 | $425 |

The fleet has two each of Wooden Cornhole, Giant Jenga and Giant Connect Four. Show what a package includes. Leave fleet counts off game listings. Curbside pickup is in Santa Rosa. Delivered prices include drop-off and collection within **20 miles of Downtown Santa Rosa**. A custom mix gets a quote with the total due at booking to be confirmed.

**Show the arithmetic first.** Otherwise a customer who picked a $60 rental can mistake $160 for the price. Follow this order in both the estimator and the form.

> $60 weekend rental + [**$100 refundable deposit**](https://sonomalawngames.com/faq#deposit)\
> **$160 due at booking**

Use `DepositLink` for `/faq#deposit` on home, games, package and town pages. Keep the breakdown and “Requesting a quote costs nothing” beside the submit button so the customer can finish in place. Both the estimator and the form stack the action below the amount when their container is narrower than 530 px.

The [policy copy](src/data/faqs.ts) explains deposit refund timing, normal wear, damage, cancellations and rain. Keep the [structured data](src/lib/schema.ts) consistent with the visible answers. Offer prices use the rental amount.

## Availability

[Desktop form](design/screens/calendar-desktop.jpg) · [Phone form](design/screens/calendar-mobile.jpg) · [Open menu and sticky summary](design/screens/menu-mobile.jpg)

1. **Carry choices forward.** Use [QuoteLink](src/components/QuoteLink.tsx) with `packageId`, `fulfillment` and, for a specific game, `game`. Town pages supply `town`. Default to 3-Game Bundle pickup. Switching from delivery to Single Game forces pickup and replaces the method toggle with a game picker.
2. **Let people choose a weekend date.** [EventCalendar](src/components/EventCalendar.tsx) starts with no selection. Use Santa Rosa’s day boundary, dim and disable past dates and Monday through Thursday, outline today and fill the selected date in gold. Highlight the Friday–Sunday weekend that a chosen date reserves. The month heading opens a month and year chooser. Keep arrow keys, Home, End and Page Up/Down working, skipping weekday dates. A selectable Friday, Saturday or Sunday is a request for that whole weekend, with availability confirmed by email. Direct weekday corporate or winery requests to `hello@sonomalawngames.com`.
3. **Keep context while scrolling.** On screens at least 961 px wide and 620 px tall, the calendar sticks below the header. At 960 px and below it sits above the form. When the month heading scrolls behind the header, [Header](src/components/Header.tsx) uses `#rental-summary` for two buttons. The date returns to the calendar and the amount due returns to the package field. Keep the visitor’s entries intact.
4. **Keep the form still when a menu opens.** [ChoiceField](src/components/ChoiceField.tsx) positions the list against its trigger, flips above when needed and scrolls within the available space. Preserve typeahead, keyboard selection, Escape, outside dismissal and the selected checkmark. Use the branded inline calendar and controls. Avoid browser pickers, alert boxes and modal forms.
5. **Finish in place.** Keep labels visible and errors beside their fields. Focus the first invalid control, disable submission while sending and allow retry after failure. On success, focus the request receipt with the reference, estimate, deposit and total due at booking. Say explicitly that requesting a quote costs nothing and collects nothing.

## Inquiry API

Preserve `POST /api/inquiry` with JSON. The [form](src/components/QuoteForm.tsx), [validator](src/lib/inquiry.ts), [route](src/app/api/inquiry/route.ts) and [email](src/lib/email.ts) form one contract. Keep Gmail SMTP on Vercel and the customer as the reply-to contact.

| Fields | Expected values |
| --- | --- |
| `eventDate`, `eventTown` | Required Friday, Saturday or Sunday in `YYYY-MM-DD` and town or ZIP |
| `packageId`, `fulfillment` | `single`, `bundle`, `full` or `custom` and `pickup` or `delivery`. Reject single delivery on the server too. |
| `eventType` | Show **Birthday** and submit `Birthday/Backyard`. Other values are `Wedding`, `Winery Event`, `Corporate` and `Other`. |
| `name`, `email` | Required customer contact details |
| `phone`, `notes` | Optional. Put a single-game preference before the customer’s notes. Keep their text intact. |
| `company` | Hidden spam trap. Leave it empty. |

The server calculates the estimate. Read `confirmation.id` and `confirmation.summary` on success. Handle the response `message` and any field `errors` on failure. Use test data locally with SMTP, Resend and the webhook unset to avoid sending real inquiries.

## Routes and signs

Keep every existing [sitemap](src/app/sitemap.ts) URL directly reachable with HTTP 200 at `https://sonomalawngames.com`. Check all 14 paths by name. Also test `/availability`, which sits outside the sitemap.

| Group | Paths |
| --- | --- |
| Rental pages | `/` · `/games` · `/packages` · `/faq` |
| Town pages | `/santa-rosa-yard-game-rentals` · `/healdsburg-wedding-lawn-games` · `/sonoma-wedding-yard-games` · `/petaluma-yard-game-rentals` · `/sebastopol-yard-game-rentals` · `/windsor-yard-game-rentals` |
| Printed QR destinations | `/play` · `/play/cornhole` · `/play/giant-jenga` · `/play/giant-connect-four` |

[PlayGuide](src/components/play/PlayGuide.tsx) puts rules beside scoring on wide screens. Preserve `#rules`, `#score` and per-game [local storage](src/lib/play-storage.ts) so reloading the page keeps the score on that phone. Cornhole tracks teams, cancellation scoring, undo and the two 21-point modes. Jenga counts successful pulls. Connect Four tracks round wins. [See the phone scoreboard](design/screens/play-mobile.jpg).

For equipment, start with the [4 × 6 tags](output/pdf/Compact-tags.pdf), pages 1–3 for a pair of each game. Print page 4 alone for six 3 × 4 tags. Use [half sheets](output/pdf/Equipment-half-sheets.pdf) on large cases and [full pages](output/pdf/Full-page-signs.pdf) for display. Keep the readable fallback URL, high error correction and four clear modules around each code. Follow the [printing guide](design/print/README.md) to regenerate and verify all 22 codes at 100 and 300 DPI. Test one laminated copy outdoors before printing the set.

## Release checks

Use the checks relevant to the change. Read [AGENTS.md](AGENTS.md) for the installed Next.js documentation. Run `npm ci` on a fresh checkout, `npm run dev` for local review, then `npm run lint` and `npm run build`. Use `npm start` to check the production build locally.

- [ ] Compare full pages at 1440 and 390 px against the [reference screens](design/screens). Try 320 px and a short laptop viewport. Check image crops, table labels, sticky elements, keyboard focus, reduced motion and horizontal overflow.
- [ ] Choose each of the five listed rates. Check the rental, deposit and total due at booking in the estimator and form. Switch from a delivered pack to a single game. Confirm pickup, the game picker and the $160 due at booking.
- [ ] Follow a game link and a town link into the form. Pick a date, scroll, reopen both header controls and check that an open menu leaves the next row in place. Check the custom quote and invalid, sending, failed and successful states locally.
- [ ] Check the 14 paths above plus `/availability`, the deposit link, page titles, canonical URLs and JSON-LD. Verify the public contact details. Open each plaque destination on a phone, change a score, reload and reset.
- [ ] When an approved decision changes, refresh the guide and the affected screenshots together. Keep real customer information and credentials out of examples.
