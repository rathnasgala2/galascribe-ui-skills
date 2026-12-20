# 6. Wallet

### Adding passes
1. When an action creates a pass (ticket, loyalty sign-up) offer one-tap add with system UI. For frequent predictable actions (flight check-in), add in the background after one-time permission. Wallet notifies on every addition.
2. If a pass was made on your site or another device, suggest adding it the next time the app opens. If declined, never ask again.
3. Add related passes together (multi-leg flights). Bundle ticket sets offered on a website.
4. Show an "Add to Apple Wallet" button wherever pass info appears, for people who declined or removed it. A badge exists for email and web.
5. Link to the pass: "View in Wallet".
6. Set expiration date, relevant date and voided correctly so Wallet hides expired passes (people can reveal them).
7. Never delete passes without permission (an in-app switch or an alert).
8. Give time and place relevance so the pass shows on the Lock Screen when needed (gym card at the gym). Some passes, such as event tickets, can start a Live Activity.
9. Keep passes current (gate changes). Use change messages only for time-critical updates, per field. Never for marketing.

### Anatomy and design
- Pass fields give content and layout. Semantic tags tell the system what the content means (surfacing, featured actions like venue directions). Poster event tickets and semantic boarding passes require semantic tags, and should also include fields for older iOS.
- Field areas: logo and logo text and header (visible when collapsed), primary (most important), secondary and auxiliary, footer (category such as "Family"), back (rare details, legal text).
- Design: do not copy the physical card. Keep the front uncluttered. Put essentials (event date, balance) in the header so they show collapsed. Less-needed detail goes on the additional-info sheet. Use brand colors and images. Keep contrast for text over solid and image backgrounds. Do not put essential data in elements missing on some devices (Apple Watch shows fewer images and crops white space). Text must work on any device ("Slide to view" does not on Watch).
- Pass Designer previews and builds passes from templates.
- Styles: boarding pass (semantic tags for airlines; fields for other transport), coupon, event ticket (poster style uses full artwork; standard uses fields plus background and thumbnail), store card (loyalty, gift, balance), poster generic (full background, flexible), generic (gym card, coat check).

### Images (PNG, `@2x` and `@3x`, keep files small)
| Image | File | Size (pt) | Used for |
|---|---|---|---|
| Logo | logo.png | 50 high, 50 to 160 wide | Field-based styles, top leading. No inner drop shadows |
| Primary logo | primaryLogo.png | 30 high, 30 to 126 wide | Airline boarding, poster event, poster generic |
| Secondary logo | secondaryLogo.png | 12 high, 12 to 135 wide | Poster event, bottom trailing |
| Icon | icon.png | 38 x 38 | All styles. Lock Screen, Mail, Wallet. System rounds corners |
| Strip | strip.png | 375 x 144 | Coupon, store card. Keep text areas calm, key art low or trailing, no embedded text |
| Thumbnail | thumbnail.png | 90 high, 60 to 90 wide | Event ticket, generic. Round the art, transparent PNG |
| Background | background.png | 343 x 503 | Non-poster event ticket |
| Poster artwork | artwork.png | 358 x 448 | Poster event, poster generic. Keep content in the safe area, a material strip covers the bottom, plan for the barcode |
| Footer | footer.png | 268 x 15 | Airline boarding only |
- Images carry visuals only, no embedded text or barcodes (not accessible, may not display). Use fields, tags and the barcode API.

### Order tracking
1. Add the order automatically after an Apple Pay purchase, and offer the "Track with Apple Wallet" button on confirmation, status and tracking pages and emails. Adding twice opens Wallet to the order.
2. Give order data right at purchase. If details come later, show what you have and a status like "Check back later for full order details."
3. Report fulfillment as soon as it exists and keep status current. Statuses include Order Placed, Processing, Ready for Pickup, Picked Up, Out for Delivery, Delivered, Issue, Canceled. Updates can notify the customer.
4. Logo: 300x300 px PNG or JPEG, not transparent. Product images: 300x300 px, PNG or JPEG, simple subject, solid background, distinct per product.
5. Keep text short, clear, localized. The shown price must equal the confirmed price.
6. Provide a universal link to order management, line items per item (a fulfillment lists only its items), optional PDF receipts.
7. Give a prioritized list of your apps. Wallet links the highest one on the device, else the first.
8. Avoid duplicate notifications when an associated app is on the device.
9. Contact methods: at least a website or landing page. Add Messages for Business, phone, email, support link. The Contact button shows a menu.
10. Each fulfillment is shipping or pickup (an order can have both). Give an ETA, a direct carrier tracking link plus number, a scannable pickup barcode when needed, and pickup instructions.
11. Keep the fulfillment screen about tracking, not promotion.
12. Shipping values: set the carrier name if known (else default "Track Shipment"). With carrier step data use onTheWay, outForDelivery, delivered. Without it use shipped. Always add a tracking link.
13. Status text is friendly, accurate, on brand. For Issue or Canceled, say why and what to do.

### Verify with Wallet (iOS 16+)
1. Apple does not see the ID. You receive encrypted data only.
2. Show the button only if the device can return the data. Provide a fallback verification method.
3. Ask at the exact moment needed, not at account creation.
4. Write a purpose string: one direct sentence in sentence case, active voice, ends with a period. Example shape: "Federal law requires this information to verify your identity and also to help [App Name] prevent fraud." or "Applicable state law requires [App Name] to verify your driving privileges."
5. Ask only for needed data. For an age check, request an age threshold, not a birth date.
6. State retention (period, indefinite, or only during verification) using the API so the sheet explains it.
7. Button types: Verify Age (age check completes the transaction), Verify Identity (identity completes it), Continue (part of a larger flow that also needs other personal details), and a general verify-with-Wallet label for other flows. A multiline variant is automatic when narrow.
8. Always white text on black. A light-outline style is available for dark backgrounds. Corner radius adjustable.

### watchOS
- Passes show in a carousel. Tapping opens a scrolling detail view. The strip image is cropped to the card ratio, other images may lose white space. Overflow info moves to details.

