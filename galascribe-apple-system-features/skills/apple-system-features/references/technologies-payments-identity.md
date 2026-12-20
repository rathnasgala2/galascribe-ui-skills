# Payments, purchases, sign-in and Wallet

Contents:
1. Choosing the right payment technology
2. Apple Pay: offering it, checkout flow, payment sheet, errors, subscriptions, donations
3. Apple Pay buttons: types, styles, size, mark, naming
4. In-app purchase: store, Family Sharing, refunds, subscriptions, offer codes, watchOS
5. Sign in with Apple: when to ask, data, buttons, custom buttons
6. Wallet: passes, pass images, order tracking, Verify with Wallet
7. Web equivalents and quick checklist

## 1. Choosing the right payment technology

- Apple Pay: physical goods (groceries, clothing, appliances), services (memberships, hotel bookings, event tickets) and donations. Works in apps and in any browser.
- In-app purchase: digital goods inside an app (premium content, subscriptions for digital content, game currency).
- Never swap them. A web or app flow that sells a physical thing uses Apple Pay. A flow that unlocks digital content in an iOS app uses in-app purchase.
- Apple Pay authorizes with Face ID, Touch ID, Optic ID, or a double click on Apple Watch. In browsers, a nearby iPhone or Apple Watch, or a scanned code, can authorize. Apple Pay is not supported on tvOS.

## 2. Apple Pay: behavior

### Offering it
1. Offer Apple Pay on every device and browser that supports it. Where it is not supported, do not show it as an option.
2. If you check whether the person has an active card in Wallet, make Apple Pay the primary payment option everywhere you ask (not necessarily the only one). Do not move it to a separate step or flow. Pre-selecting it next to other options is fine.
3. Use an Apple Pay button only to start payment or, when fitting, to start Apple Pay setup. When a person presses the button without Apple Pay set up, the system offers setup. Use the button for nothing else.
4. A custom button that starts Apple Pay must not show the words "Apple Pay" or the logo. Then say you accept Apple Pay with the mark graphic or text on the same page as the button.
5. The mark only says "we accept Apple Pay". It never pays. Never style or place it like a button.
6. Never hide an Apple Pay button or make it look disabled. If something is missing (size, color not chosen), let the press happen, then point out the problem gracefully.
7. Tell search engines Apple Pay is accepted: list it as a payment method in product structured data (standard product markup).
8. A site offering Apple Pay needs a privacy statement.

### Streamlining checkout
1. Keep the whole checkout inside your branding. Do not open other pages or windows. A new window makes people think they were handed to another site.
2. Assume people want Apple Pay when it is available. Show its button first, larger than the others, or set off by a line.
3. Put an Apple Pay button on product detail pages for one-item purchase, besides the cart. That purchase is for that item only, excluding anything already in the cart. If the cart holds the item, remove it from the cart after purchase.
4. Express checkout: show the payment sheet at once for the whole cart with one shipping method and one destination.
5. Let people enter a coupon or promo code on the sheet itself. This matters most in express checkout, where the normal checkout is skipped.
6. Collect required options (size, color) before the button. If something is still missing, highlight it, show warning text, and jump to the field.
7. The sheet has no field for optional data (gift message, delivery notes). Ask before checkout or after purchase.
8. If different items ship to different places or by different methods, collect that before the sheet. The sheet takes one method and one destination per order.
9. For in-store pickup, let the person pick the location before the sheet. Show the address on the sheet. Optionally let them pick a pickup window through the shipping method's date range.
10. Trust Apple Pay data as complete and current. Fetch contact, shipping and payment details from it even if you have your own on file.
11. Do not require an account before purchase. Offer account creation on the confirmation page, with fields prefilled from checkout.
12. Show transaction results in the sheet. For failures (bad address) give an error message the person can act on.
13. Show an order confirmation page: thanks, ship date, how to check status. Naming Apple Pay there is optional. If you do, write it after the last four digits ("1234 (Apple Pay)") or as a note ("Paid with Apple Pay").

### Payment sheet content
1. Request and show only essential information. A gift card delivered by email needs an email address, not a shipping address (a shipping field implies something physical).
2. Show the active coupon or promo code so people know it applied.
3. Shipping methods: for each give a clear description, a cost and optionally an estimated date or date range. Use the method's calendar and time zone support so dates are right wherever the person is.
4. Line items explain extra charges, discounts, pending costs, donation add-ons, recurring and future payments. A line item is a label plus a cost (recurring ones can add a frequency). Do not use line items to list products. Keep each short enough for one line.
5. Total line: write "Pay [Business Name]" using the same name the person will see on their statement.
6. If you are a marketplace or other intermediary, name both: "Pay [End Merchant (via Your Business)]".
7. When the final cost is unknown (ride fare, tip later), where local rules allow, explain it on the sheet and mark a subtotal "Amount Pending". If you preauthorize a fixed amount, the sheet must show exactly that.
8. Do not add your own spinners. The sheet already shows loading and progress.

### Website icon
- Sites with Apple Pay provide an icon used in authorization, especially Handoff to another device, and in Wallet for subscriptions. Sizes: 60x60 pt at `@2x` (120x120 px) and at `@3x` (180x180 px).

### Errors and validation
1. Before authorization, only card type and a redacted shipping address are visible to you (privacy). Validate what you can then, and always show errors when authorization fails.
2. Return custom messages with the right status code so the sheet highlights the right field. People can open the field for detail.
3. Be tolerant. Ignore extra digits on a Zip+4 when you need five. Accept phone numbers with or without dashes or country code. Infer missing data when you can.
4. Messages name the field and what is expected: "Zip code doesn't match city", "Shipping not available for this state". Never "Address is invalid".
5. Style of message: noun phrase, sentence-style capitalization, no ending punctuation, 128 characters or fewer.
6. If a cancel or timeout dismisses the sheet, you must cancel the in-progress payment. The person can start again by pressing the button.

### Subscriptions and donations
1. Explain billing frequency and terms before the sheet appears. The sheet can also show frequency.
2. Add line items for frequency, discounts and upfront fees. If nothing is charged at authorization, say when billing starts.
3. Trial: line items show the trial amount (including $0), the regular amount after, and the date regular billing begins.
4. The total line shows what is billed now.
5. Show the sheet for a subscription change only when it adds cost. A same-price or cheaper change needs no authorization.
6. The billing agreement field is a short plain-language summary, not legal terms. No duplication. If unsure, leave it blank.
7. Donations: a line item such as "Donation $50.00". Offer preset amounts (for example $25, $50, $100) plus "Other Amount".

## 3. Apple Pay buttons

Always create buttons with the system API (iOS/macOS PassKit button, watchOS equivalent, web button). That gives approved captions, fonts, colors, proportional scaling, automatic localization, adjustable corner radius, and VoiceOver text. Never draw or copy a button design. Use the mark graphic wherever you list payment options.

### Types (pick the one whose wording fits the flow)
- Plain Apple Pay: no call to action, or when a smaller minimum width is wanted. Also the system fallback if your chosen type is unsupported or too long.
- Pay/Buy: product pages and carts.
- Pay bills: utility or service invoices.
- Check Out: carts where other buttons start with "Check Out".
- Continue: carts where other buttons start with "Continue".
- Book: flights, trips, experiences.
- Donate: charities.
- Subscribe: gym, meal kits and other subscriptions.
- Reload, Add Money, Top Up: adding value to a transit card, account or prepaid plan. Match the word your product uses.
- Order: meals, flowers.
- Rent: cars, scooters.
- Support, Contribute: giving to projects and causes.
- Tip: tipping.
- Set Up Apple Pay: for devices that support Apple Pay but have no card set up. Use on a preferences screen, a profile, or an interstitial. It is the only type that is not auto-replaced when the title does not fit.
Web API values (a workable mapping, check the live page): plain, buy, set-up, donate, check-out, book, subscribe, reload, add-money, top-up, order, rent, support, contribute, tip.

### Styles
- Automatic: follows the system appearance. Default when unsure.
- Black: on white or light backgrounds with enough contrast. Never on black or dark.
- White with outline: on white or light backgrounds where plain white would not stand out. Never on dark or saturated.
- White: on dark backgrounds with enough contrast.

### Size, position, margin
| Button | Min width | Min height | Min margin |
|---|---|---|---|
| Plain Apple Pay | 100 pt | 30 pt | 1/10 of button height |
| Book, Buy, Check Out, Donate, Set Up, Subscribe | 140 pt | 30 pt | 1/10 of button height |
- At 2x these are 200 and 280 px wide and 60 px high.
- Make it at least as large as other payment buttons. People must not scroll to see it.
- Side by side with Add to Cart: Apple Pay on the right. Stacked: Apple Pay above.
- Corner radius is adjustable: square, rounded (default), or capsule. Match your other buttons.
- A long localized title that does not fit makes the system fall back to the plain button.

### Mark
- Use only Apple artwork, change only height. Height at least as large as other payment marks in the flow.
- Do not change width, radius or aspect ratio. No trademark symbol, no removed border, no shadows or glows, no flipping, rotating or animating. Clear space: 1/10 of its height. Do not share a border with another graphic or button.

### Naming
- Write "Apple Pay": two words, capital A and P. Never plural or possessive. All caps only inside an all-caps style.
- Never use the Apple logo in place of the word. In the US, add the (R) mark on first mention in body text, not in a checkout option label.
- Use fonts and sizes of your own site. Do not imitate Apple type. Never translate the name.
- In a payment selection list, text-only is allowed only when every option is text-only. If any option has an icon or logo, use the mark.

## 4. In-app purchase

Four content types: consumable (depletes, rebuy), non-consumable (permanent), auto-renewable subscription (renews until canceled), non-renewing subscription (limited time, buy again to extend). For very large or frequently changing catalogs, or subscriptions with add-ons, the Advanced Commerce API lets you manage the catalog directly.

### Store basics
1. Let people try the app first. Limited free access (freemium, metered paywall, trial) helps conversion.
2. Make the store feel like your app, not a different one.
3. Use short product names and plain descriptions that do not wrap or truncate.
4. Show the total billing price for every item of every type.
5. Show the store only when payments are possible. If not (parental limits), hide it or explain why.
6. Use the default system confirmation sheet. Never change or imitate it.

### Family Sharing
- Up to five more family members can share subscriptions and non-consumables.
- Say so where people learn about the content ("Family", "Shareable" in names, mention on the sign-up screen).
- Explain how it works. Existing subscribers with sharing off (default) get an invitation notice from Apple.
- Word messages for both buyer and family member, such as "Your family subscription includes...".

### Refund help
1. Offer an in-app purchase-help screen shown before the refund request. It can fix missing purchases, answer FAQs, offer contact.
2. Refund button title: "Refund" or "Request a Refund". The system flow already says Apple handles it.
3. List recent purchases with an image, name, description and original purchase date so people find the right one.
4. Offer alternatives (re-deliver the item, a goodwill item) but always make clear a refund is still possible.
5. Do not bury the refund button: no scrolling or extra screen to reach it.
6. Do not describe or predict Apple's refund decisions. Link to Apple's refund help instead.

### Auto-renewable subscriptions
1. Show subscription value during onboarding, with a strong call to action and clear terms.
2. Offer a range of content, service levels and durations. Offer a free try. Prompt at relevant moments (near a free limit) and keep a subscribe route available at any time.
3. Prompt to subscribe only non-subscribers. If the same subscription is sold across apps or a website, give a sign-in option so people do not pay twice.
4. Names are short and distinct. State price and duration. For an intro price, show the intro price, its duration and the standard price afterward.
5. Ask only for what is necessary at sign-up. Ask for more after.
6. On tvOS, send a code to another device instead of typing on the TV.
7. The in-app sign-up screen must contain: subscription name, duration and what is provided each period; the localized billing amount; a way for existing subscribers to sign in or restore purchases; links to Terms of Service and Privacy Policy (also in store metadata).
8. Show the main price (monthly, biannual, annual) most prominently, with per-period breakdowns lower to compare value.
9. Free trial: state its length and the amount billed automatically when it ends.
10. Add a sign-up route on a preferences screen.

### Offer codes (iOS, iPadOS)
- One-time use code: unique, made in App Store Connect. Redeem by link, in app, or in the App Store. Good for small distribution or restricted access.
- Custom code (such as NEWYEAR): redeem by link or in app only, not on the App Store's own redeem screen. Good for mass campaigns. ASCII letters and digits only: no special characters, no Chinese or Arabic characters. Tell people where to redeem.
- Explain the offer plainly in marketing. If you support in-app redemption, the only UI you build is a button (for example "Redeem Code" on the paywall, onboarding or a preferences screen) that starts the system flow.
- Optional promotional image. Default is the app icon.
- After redemption, match the app to the new status: welcome new subscribers, tour new features. Be ready for people who subscribe before first launch (smooth account creation).

### Managing subscriptions
1. Summarize current subscriptions with the next renewal date near the manage option.
2. Prefer the system subscription-management UI so people can change or cancel in the app.
3. On cancel, you may remind them what they lose, suggest another plan or a discount, and later send a win-back offer.
4. Always make cancel easy to find. A hidden manage action reads as obstruction.

### watchOS
- The sign-up screen shows the same required info as other versions. Say how the watch app differs.
- Consider a modal sheet for the required information, with Close. Two layouts: one button per option (lock each button with its description), or a list of options plus one start button whose title follows the choice. Keep durations and discounts compact.

## 5. Sign in with Apple

### When to ask
1. Ask for sign-in only in exchange for value, and say what the value is (personalization, features, sync).
2. Delay sign-in as long as possible. Let people explore first (a streaming app can browse before streaming).
3. If an account is required, explain why first, then after setup offer Sign in with Apple beside other methods.
4. Let people link an existing account. If the shared email matches an account, suggest linking. Otherwise suggest it on the account screen.
5. In commerce, wait until after purchase. With Apple Pay, offer account creation on the confirmation page and skip fields already given.
6. Welcome the person right away and skip non-essential questions.
7. Show the sign-in method on the account screen ("Using Sign in with Apple").
8. Available in every version of an app or site, including non-Apple platforms. It includes Face ID or Touch ID and two-step verification.

### Collecting data
1. Minimize requests. Explain why each extra item is needed and show what you received.
2. Mark clearly what is required (legal terms, country, birth date) versus optional with its benefit. Do not block optional data refusals.
3. Do not ask them to set up a second way to sign in (unless the person stopped using Sign in with Apple for your app).
4. If a person shares a private relay address, do not ask for a personal one. Let them view the relay address in your app, point to the Apple Account page of the system app where people manage sign-in with Apple, or identify by order or phone number.
5. Wait to ask for optional data (phone for text updates, social info for games) until it helps them.
6. Be transparent: greet with the name or email they shared, which shows how you use it and where a relay address lives.

### System buttons
- Prominent, no smaller than other sign-in buttons, no scrolling needed.
- API gives approved look, proportions, localized title, VoiceOver label, adjustable corner radius (iOS, macOS, web).
- Titles for iOS, macOS, tvOS, web: "Sign in with Apple", "Sign up with Apple", "Continue with Apple". Pick one and keep it consistent. watchOS has one title: "Sign in".
- Styles: white (all platforms, dark backgrounds); white with outline (iOS, macOS, web; light backgrounds where plain white lacks contrast; not on dark or saturated); black (all platforms; light backgrounds; not on dark). The watchOS black button is dark gray so it contrasts with the pure black watch background.
- Corner radius adjustable: square, rounded, capsule.
- Minimum size on iOS, macOS, web: 140 pt wide, 30 pt high (280 x 60 px at 2x), margin 1/10 of height. Recommended iOS height: 44 pt.

### Custom buttons (App Review checks them)
1. People must recognize it instantly as Sign in with Apple.
2. Use the supplied logo artwork only (PNG, SVG, PDF; black and white; logo-only and logo-with-text). Never redraw the logo. Never use the logo alone as the button (position it inside the button).
3. Match logo file height to button height. Do not crop. Do not add vertical padding.
4. Fixed: titles (only the three above), shape (logo with text is rectangular; logo-only may be circle or rectangle), logo and title color (both black or both white).
5. Allowed: title font, weight and size; all caps; subtle texture or gradient (overall black or white); corner radius; bezel stroke and shadow.
6. Logo-with-text: PNG only at 44 pt height. Vector for any height. Small, medium, large logo sizes available.
7. Type proportions with system font: font size is 43% of button height, so height is about 233% of font size, rounded.
8. Keep default capitalization (first word and Apple capitalized) unless the UI is all caps.
9. Vertically center the title, then place the logo at full button height. Inset the logo if aligning with other login logos. Keep at least 8% of button width between the title and right edge.
10. Logo-only: 1:1 ratio, PNG only at 44x44 pt, no added horizontal padding. Use a mask for a circle or rounded shape, never crop. Margin at least 1/10 of height.

## 6. Wallet

### Adding passes
1. When an action creates a pass (ticket, loyalty sign-up) offer one-tap add with system UI. For frequent predictable actions (flight check-in), add in the background after one-time permission. Wallet notifies on every addition.
2. If a pass was made on your site or another device, suggest adding it the next time the app opens. If declined, never ask again.
3. Add related passes together (multi-leg flights). Bundle ticket sets offered on a website.
4. Show an "Add to Apple Wallet" button wherever pass info appears, for people who declined or removed it. A badge exists for email and web.
5. Link to the pass: "View in Wallet".
6. Set expiration date, relevant date and voided correctly so Wallet hides expired passes (people can reveal them).
7. Never delete passes without permission (an in-app switch or an alert).
8. Give time and place relevance so the pass appears on the Lock Screen when needed (gym card at the gym). Some passes, such as event tickets, can start a Live Activity.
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

## 7. Web equivalents and checklist
- Apple Pay on the web: the Apple Pay JS button element with type and style attributes and CSS corner radius, never a hand-made image. Add the mark (not as a button) in payment lists.
- Sign in with Apple on the web: the official JS button or the supplied logo in a custom button, same size and title rules.
- Checklist before shipping a checkout: button not smaller than rivals and above the fold; type word matches flow; no new windows; coupon on sheet; errors name the field; confirmation page; no account wall; privacy link; cancel path cancels the payment.
