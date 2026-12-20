# 5. Sign in with Apple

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

