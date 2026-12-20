# 2. Apple Pay: behavior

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

