# Design principles, platform character, layout and adaptivity

Contents
1. The eight design principles, as working tests
2. Platform character: iOS, iPadOS, macOS
3. Short sections: watchOS, visionOS, tvOS
4. Layout: hierarchy, alignment, grouping, disclosure
5. Size classes and adaptivity
6. Safe areas, margins and guides
7. Target sizes and spacing by platform
8. Web translation of layout rules
9. Trade-offs and edge cases

Values here were read from Apple's Human Interface Guidelines pages in December 2026. Where a value is a workable default of this skill and not an Apple number, it is labelled so. Re-check live values at https://developer.apple.com/design/human-interface-guidelines/layout and the platform pages if a new OS release has shipped.

## 1. Design principles, as working tests

The guidelines reintroduced a set of design principles in June 2026. They are weighing tools, not rules. When two conflict, say which one wins and why in your design notes.

| Principle | What it asks | Test you can run |
|---|---|---|
| Purpose | Make something meaningful. Name what the product is for and cut what does not serve it. | Write one sentence for the screen's job. Remove any element that does not support it. |
| Agency | Stay out of the way, let people explore, make recovery easy. | Can the person skip every guided flow? Can they undo the last action? Is there a back path from every screen? |
| Responsibility | Be transparent about what you do and why. Collect only what you need. | Does each permission prompt say why, in plain words? Is any collected field unused? |
| Familiarity | Use concepts people know. Keep visuals and interactions consistent. Give clear feedback. | Does each control look and act like its system counterpart? Does every action show a result? |
| Flexibility | Design for everyone, preserve context across configurations, support many inputs, treat each platform with care. | Run the screen at largest text, in dark mode, with keyboard only, in landscape or a narrow window. |
| Simplicity | Include only what is necessary. Be concise. Establish hierarchy. Simple is not minimal. | Can a new user name the primary action in three seconds? Are labels one or two words? |
| Craft | Quality sets the tone. Prototype, test in real conditions, keep refining after release. | Test on a device, with real data, with slow network. Check wording as carefully as pixels. |
| Delight | Pick the emotion you want. Create defining moments. Do not mistake delight for decoration. | Does each flourish survive being removed on the tenth use of the screen? |

Detail under each principle:
- Purpose: orient every stage around what the product is for. Focus on the features that match how people want to use it and make those great. Investigate existing solutions and avoid recreating them. Define what sets the product apart.
- Agency: go straight to the task or content. Do not lock people into flows or modes, and make guided flows easy to skip or escape. Build in forgiveness so recovery costs no time or work.
- Responsibility: state intentions from the first interaction. Give a reason for each permission request. Collect only what the product needs. Foresee misuse and add protection against abuse and unintended harm.
- Familiarity: lean on real-world and software concepts people know. Once an element has a behaviour or look, keep it everywhere. Show when controls are available and when content changes, with system patterns for alerts and choices.
- Flexibility: treat accessibility as a priority from the start. Keep content and controls in predictable places across platforms, with natural transition animation. Support voice, touch, keyboard and more. Give each platform equal care.
- Simplicity: simple is not minimal. Choose exactly the words needed. Make controls recognisable and structure consistent so people know where they are and what comes next.
- Craft: care about visuals, animation, wording and audio. Prototype early, discard what fails, test in real conditions. Keep updating for new platform capabilities after shipping.
- Delight: pick the emotion (energise, calm, thrill). Every moment, down to an error message, can carry character. Delight is not decoration: it must not get in the way of the core task. It is the sum of freedom to act, safety to explore, familiar metaphors and smooth movement between contexts.

How to apply them in a review: for each finding, name the principle it breaks. A finding that breaks none is usually taste, not a defect.

## 2. Platform character: iOS, iPadOS, macOS

Design from the device first, then the component.

### iOS (iPhone)
- Display: medium size, high resolution. Viewing distance is a foot or two.
- Held in one or both hands, portrait and landscape. Reach matters: controls in the middle or bottom of the screen are easier to hit. Let people swipe to go back and swipe on list rows to act.
- Inputs: Multi-Touch, virtual keyboard, voice. Also sensors, if the person allows.
- Sessions range from a minute (check, track, message) to an hour or more (browse, play, watch). People keep many apps open and switch often. Restore state when they return.
- System features to integrate: widgets, Home Screen quick actions, Spotlight, Shortcuts, activity (share) views.
- Do: limit onscreen controls; make secondary actions discoverable with one extra step; adapt to orientation, Dark Mode and Dynamic Type; use permissioned platform data (payments, biometrics, location) instead of asking people to type.

### iPadOS
- Large display. Viewed at up to about three feet. Held, on a stand, or on a surface.
- Inputs: touch, keyboard, trackpad or mouse, Apple Pencil, voice. People combine them.
- People use many apps side by side (multitasking) and drag content between them.
- System features: multitasking, widgets, drag and drop.
- Do: use the large display to raise the content people care about; avoid modal interruptions and full-screen transitions when a split view or popover will do; place controls where they are reachable but not in the way; size and density follow viewing distance and input mode; make the app work when resized and when run on a Mac.
- Windows are fluid. Design the narrow, compact and intermediate widths, not only full screen.

### macOS
- Large display, often more than one. Stationary, on a desk. Touch displays exist but are secondary.
- Inputs: keyboard and pointer first. Trackpad gestures, voice, game controllers also.
- Sessions run from minutes to hours of deep work. People expect smooth transitions between active and inactive windows.
- System features: menu bar, file management, full screen, Dock menus.
- Do: show more content in fewer nested levels and use less modality; let people resize, hide, show and move windows; put every command in the menu bar; support keyboard shortcuts; support precise selection; allow personalisation (customisable toolbars, colours, fonts); keep control size and density the same when touch is added, enlarge hit areas instead.
- Avoid controls or critical info at the bottom edge of a window, because people drag windows partly below the screen. Avoid content behind a camera housing at the top edge.

## 3. Short sections

### watchOS (what differs)
- Tiny display, worn, glanced at. Interactions last under a minute. Related experiences (complications, notifications, Siri) are used more than the app.
- Inputs: Digital Crown for vertical scroll and value change, tap, swipe, drag, Action button, double tap (watchOS 11 and later).
- Do: single-screen, glanceable tasks; shallow hierarchy; Crown for vertical navigation; complications and notifications as first-class surfaces; the app must work independently.
- Layout limits: no more than three glyph buttons or two text buttons side by side. Primary actions as full-width buttons. Minimise text entry. Avoid indeterminate loading spinners: reassure and notify instead.
- Type sizes: default 16 pt, minimum 12 pt. Enlarge by at least 140 percent for accessibility.

### visionOS (what differs)
- Unlimited canvas. Windows, volumes, immersive spaces. Apps start in the Shared Space (side by side) and can go to a Full Space (alone).
- Input: eyes to target, pinch to select (indirect); touching objects (direct). Keyboard and pointer can attach.
- Comfort is the first constraint: keep content inside the field of view, avoid fast or peripheral motion, give a stationary frame of reference, do not anchor content to the head or hands.
- Use windows for UI tasks, keep the glass material, prefer translucency over opaque fills, prefer 2D text, keep control centres at least 60 pt apart, minimum hit area 60 x 60 pt.
- Find the minimum immersion that fits each moment. Not every moment needs full immersion.
- No haptics: use standard controls for their audible feedback.

### tvOS (what differs)
- Very large display seen from eight feet or more, driven by a remote, game controller or voice. Sessions are long and shared.
- Focus drives everything. The focused item gets bigger, highlights and moves with parallax. Never rely on colour alone to show focus.
- Inset primary content 60 pt from top and bottom and 80 pt from the sides.
- Add spacing so enlarged focused items do not overlap their neighbours. Keep partially hidden offscreen content symmetrical.
- Minimise typing: use suggestions, pickers, or sign-in on another device.
- Type: default 29 pt, minimum 23 pt. Control default 66 x 66 pt, minimum 56 x 56 pt.

## 4. Layout: hierarchy, alignment, grouping, disclosure

1. Order by importance. Reading order is top to bottom and leading to trailing. Put the key item at the top and leading side. Use system components so right-to-left mirrors for free.
2. Align to make scanning easy. People assume aligned items are related and indented items are subordinate. Use alignment and indentation on purpose.
3. Group related items with space, container shapes or separator lines. Space first, lines last.
4. Disclose progressively. Hide secondary content behind disclosure triangles, menus, nested views, or scrollable sections. Media apps use scrolling sections for more content.
5. Separate controls from content. Controls sit on a Liquid Glass layer above content. Do not put a solid or semi-opaque colour behind controls. Use a scroll edge effect to lift them. Extend full-screen background content under sidebars, toolbars and tab bars.
6. If a sidebar or inspector hides an important part of a full-window background image, mirror and blur the image underneath (a background extension effect) instead of shrinking the image.

Decision table: grouping
| Situation | Use |
|---|---|
| Two controls act on the same object | Same container, small gap |
| Two sections of a form | Larger gap or grouped list section, no rules |
| A list of homogeneous rows | Row separators from the list style |
| A destructive action next to safe ones | Separate group, last position |

## 5. Size classes and adaptivity

Every iOS or iPadOS view has a horizontal and a vertical size class: compact or regular. They describe space, not device or orientation.

Rules (all from the layout page):
- Decide layout from size classes, not device type or orientation. A resized iPad window or iPhone Mirroring on a Mac can be any combination.
- Consider all four combinations. Landscape-only thinking wastes iPad height; portrait-only thinking wastes a widened window.
- Keep functionality the same as size classes change. Change how much is visible, for example swap a tab bar for a sidebar, or expose actions that were in an overflow menu.
- Keep the layout recognisable for the device idiom even when resized.
- Things to handle: size classes, screen sizes, orientation and aspect ratio, the Dynamic Island, external displays and Display Zoom, resizable windows, text size, locale (direction, formats, string length).
- Even a landscape-only game must resize well.
- Scale background artwork to fill. Never change its aspect ratio to fit.
- Test the largest and smallest layouts first, then the middle.

SwiftUI:
```swift
struct Home: View {
    @Environment(\EnvironmentValues.horizontalSizeClass) private var hSize
    @Environment(\EnvironmentValues.dynamicTypeSize) private var typeSize

    var body: some View {
        if hSize == .compact || typeSize.isAccessibilitySize {
            VStack(alignment: .leading, spacing: 12) { content }   // stack when tight
        } else {
            HStack(alignment: .firstTextBaseline, spacing: 16) { content }
        }
    }
    @ViewBuilder private var content: some View {
        Label("Orders", systemImage: "shippingbox")
        Text("12 open").foregroundStyle(.secondary)
    }
}
```
`ViewThatFits` is a cheaper alternative: it picks the first child that fits.

## 6. Safe areas, margins and guides

- A safe area is the part of a window not covered by hardware (Dynamic Island, rounded corners, home indicator) or by bars. Respect it for controls and text.
- Backgrounds and media may run under the bars and the safe area edge; content and controls may not.
- Layout guides give standard margins and a readable text width. Use them instead of hard-coded insets.
- Apple's pages give no single margin number for iOS in the layout page; do not hard-code one. Use the system guides in native code.
- tvOS: 60 pt top and bottom, 80 pt sides. macOS: nothing critical at the bottom edge or behind the camera housing. visionOS: keep very large layouts centred horizontally; set min and max window sizes only to prevent overlap, not to forbid resizing.
- tvOS grids: leave room so an enlarged focused item never covers neighbours. Give titled rows extra vertical space (between the previous unfocused row and the title centre, and between the title and its items). Keep spacing uniform or the grid stops reading as a grid. Partly visible offscreen items should be equal width on both sides. UIKit collection view flow layout works out column count from width and spacing.
- visionOS: support resizing, with minimum and maximum sizes on windows, volumes and ornaments only to stop overlap or unwieldy layouts (Safari's navigation ornament has a fixed maximum). Use inline 3D sparingly, inset in the window, and use a volume or immersive space for larger models. Supplemental content goes in an adjacent window, not an ornament (ornaments are for toolbars and playback controls). Space controls so centres are at least 60 pt apart, so the hover effect does not cover neighbours.
- watchOS: at most three glyph buttons or two text buttons per row. Text buttons usually span the full width. Support autorotation where people show a screen to others (an image or QR code).
- Layout in an app locked to one orientation must still resize. Scale background art to fill instead of changing its ratio, and expect wide, short or narrow, tall windows. Check clipping on simulated devices, including iPad resizing and iPhone Mirroring on Mac.

## 7. Target sizes and spacing by platform

| Platform | Default control | Minimum control |
|---|---|---|
| iOS, iPadOS | 44 x 44 pt | 28 x 28 pt |
| macOS | 28 x 28 pt | 20 x 20 pt |
| tvOS | 66 x 66 pt | 56 x 56 pt |
| visionOS | 60 x 60 pt | 28 x 28 pt |
| watchOS | 44 x 44 pt | 28 x 28 pt |

Spacing: about 12 pt of padding around controls that have a bezel, about 24 pt around controls without a bezel. Spacing matters as much as size. The button page states a hit region of at least 44 x 44 pt (60 x 60 in visionOS) as a general rule: build to the default, treat the minimum as a floor for dense toolbars only.

## 8. Web translation of layout rules

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```
```css
:root { color-scheme: light dark; }
body { margin: 0; background: Canvas; color: CanvasText; }
.page {
  /* 16px is a workable default gutter, not an Apple value */
  padding-inline: max(16px, env(safe-area-inset-left), env(safe-area-inset-right));
  padding-bottom: max(16px, env(safe-area-inset-bottom));
}
.tabbar { position: fixed; inset-inline: 0; bottom: 0; padding-bottom: env(safe-area-inset-bottom); }
.hit { min-block-size: 44px; min-inline-size: 44px; display: inline-grid; place-items: center; }
.row + .row { margin-block-start: 12px; }              /* bezeled neighbours */
.text-link + .text-link { margin-inline-start: 24px; } /* unbordered neighbours */
.measure { max-inline-size: 70ch; }                    /* readable width, workable default */
```
Use `@container` or `@media (width < 700px)` for the compact class and `(width >= 700px)` for regular. 700px is a workable default breakpoint, not an Apple number. Use logical properties (`inline`, `block`) so right-to-left works.

## 9. Trade-offs and edge cases

- Principle conflicts: Simplicity versus Flexibility. Resolve by putting the common path on the first screen and the rest one step away (progressive disclosure), never by deleting capability.
- Consistency versus platform fit: share information architecture and naming across platforms, adapt presentation. A tab bar on iPhone can be a sidebar on iPad and a sidebar plus toolbar on Mac.
- Dense Mac layouts versus touch: keep control size, enlarge hit regions (a transparent padding), and show a temporary larger variant on touch if the control is tiny.
- Apple Watch and TV: fewer things on screen is a requirement, not a style.
- A web page cannot read the device idiom reliably. Use viewport width and pointer media queries: `@media (pointer: coarse)` for touch sizes, `(hover: hover)` for hover effects.
