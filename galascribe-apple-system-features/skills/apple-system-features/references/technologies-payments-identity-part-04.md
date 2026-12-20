# 4. In-app purchase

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

