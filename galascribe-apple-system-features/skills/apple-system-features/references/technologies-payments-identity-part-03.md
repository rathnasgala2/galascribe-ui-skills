# 3. Apple Pay buttons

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

