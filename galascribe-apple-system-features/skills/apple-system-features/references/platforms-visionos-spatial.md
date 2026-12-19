# visionOS: platform traits, eyes, spatial layout, immersion

Contents:
1. Platform traits and comfort
2. Eyes and the hover effect
3. Custom hover effects
4. Spatial layout: field of view, depth, scale
5. Spatial layout: windows, gestures, space around controls
6. Immersive experiences: passthrough, styles, boundary
7. Immersion best practices and transitions
8. Virtual hands and custom environments
9. Digital Crown on Vision Pro
10. Ornaments

The short platform summary is in principles-platforms-layout.md (in the apple-platform-ui skill). This file holds the detail.

## 1. Platform traits and comfort

- Canvas is unlimited. Windows, volumes (3D content without a visible frame) and 3D objects live in it.
- By default an app launches in the Shared Space, side by side with other apps, and people can open, close and move windows. A Full Space shows only one app. In a Full Space the app can blend 3D content with surroundings, open a portal, or become a different world.
- Passthrough is live video of the surroundings. The Digital Crown controls how much of it shows.
- Spatial Audio models the room. With permission to read surroundings, an app can tune it.
- Input: look at an object, then make an indirect gesture such as a tap. Direct gestures (touching the object) also work.
- The system places content relative to the head, regardless of height or whether the person sits, stands or lies down. Content comes to the person, so they can stay at rest.
- All system components include accessibility support (VoiceOver, Switch Control, Dwell Control, Guided Access, Head Pointer and more). Give people more than one way to interact.
- Safety: not for use while operating a vehicle or heavy machinery, or moving around balconies, streets, stairs or other hazards. Intended for people 13 and older.

Comfort fundamentals:
1. Keep content in the field of view, positioned relative to the head. Do not make people turn their head or move to use it.
2. Avoid overwhelming, jarring or too-fast motion, and motion with no stationary reference.
3. Support indirect gestures so hands can rest in the lap or at the sides.
4. For direct gestures, keep targets close and do not require long use.
5. Do not push people to move much in a Full Space.

Use windows for contained, UI-centric tasks, with the standard window (a plane with familiar controls). For each key moment pick the minimum immersion that fits. Not every moment needs full immersion. Use SharePlay so spatial Personas of participants appear in the shared space.

## 2. Eyes and the hover effect

- Looking at an interactive element highlights it (hover effect). That shows an indirect gesture will act on it. Some components expand on gaze: a tab bar widens to show labels (the single tab highlights first so it can be chosen), and a button can reveal a tooltip.
- For privacy the system does not tell the app where the person looks before they tap. The app is told only when the tap lands on a system component.
- Focus effects (keyboard, game controller) are a separate system from hover.

Rules:
1. Offer several ways to interact, supporting accessibility features.
2. Visual comfort: avoid requiring many quick eye shifts over a large area or through several depth levels. The system places the first window or volume conveniently. A Full Space app can request head pose to place 3D content.
3. Place content at a comfortable distance. For reading or long use aim for at least one meter. Close content only for short viewing.
4. Prefer standard components. Custom visual cues are harder to learn.
5. Reduce visual noise and movement. Peripheral movement pulls the eyes. Revealing content next to a button the person is looking at makes them look at the new content instead.
6. Give each item room. Use at least 16 pt margin around its bounds, or place centers at least 60 pt apart. Eyes make small quick jumps, so crowded items cause jumps to a neighbor.
7. Do not fill the field of view with a repeating pattern or texture. Eyes lock onto different elements and the depth looks wrong. Use it in a smaller area.
8. Use subtle cues to attract gaze to the likely item: near the center, gentle motion, contrast, color or scale. Noticeable, not harsh.
9. Make interactive items rounded. Eyes are drawn to corners, so a rounder shape is easier to target at its center.
10. If a component has several parts (an image plus a label), define one containing shape so the whole region highlights when either part is looked at.

Web equivalent: any gaze, pointer or touch target benefits from rounded shapes, a single hit region for a composite control, and spacing between targets (see the 60 pt rule above).

## 3. Custom hover effects

A custom hover effect replaces or adds to the standard one, for system UI, custom UI and RealityKit entities.
- You define two appearances (with and without the effect). The system applies the effect outside your app process. You are not told when it shows, so it cannot run code or perform an action (it can show a favorite symbol but cannot favorite the photo).
- Use for special moments. Too many effects, or effects where standard ones suffice, dilute the design, distract and may cause discomfort.
- Delay: none (default; for subtle or inviting effects, like a slider knob appearing), short (quick interaction, such as tab bar expansion), long (extra information such as a tooltip).
- Keep at least one primary view unchanged in both states for visual stability. If everything moves, people lose track.
- Test on a real device.

## 4. Spatial layout: field of view, depth, scale

Field of view:
- It varies by person and by how the Light Seal is set. The system does not report it.
- Center important content. In immersive scenes keep attention content centered and avoid distracting motion or bright high-contrast objects in the periphery.
- Do not anchor content to the head. Fixed content in front of the face feels confining, hides passthrough and reduces the stability of surroundings. Anchor content in the world so people can look around.

Depth:
- The system adds color temperature, reflections and shadows to convey depth, and updates them as people or objects move.
- Add small amounts of depth throughout, even in standard windows (SwiftUI adds depth effects to 2D views). Use RealityKit for 3D objects, displayed anywhere or inside a volume.
- Visual depth cues must be accurate. Missing or conflicting cues cause discomfort.
- Use depth for hierarchy (a sheet appears and the window recedes on the z-axis).
- No depth on text. Text hovering above its background is hard to read and may cause discomfort.
- Depth must add value. It suits large important elements (tab bar, toolbar) and not small ones (a symbol raised off a button hurts legibility). Many depth changes make eyes refocus often and tire people.

Scale:
- Dynamic scale: a window scales up as it moves away and down as it comes closer, so it looks the same size at any distance. visionOS defines a point as an angle, not a pixel count, to support this.
- Fixed scale: an object keeps its real size and looks smaller when farther. Use sparingly, for non-interactive objects that must look life-size (a product).

## 5. Spatial layout: windows, gestures, space around controls

1. Do not show too many windows. They hide surroundings, feel constricting, and are cumbersome to move.
2. Prioritize indirect gestures. They work without raising the hand and on any object at any distance. Direct gestures tire people, especially at or above eye level. Reserve them for nearby objects that invite brief close handling.
3. The Digital Crown recenters content. The app needs no code for it.
4. Space around interactive items: regular buttons centered at least 60 pt apart, with at least 16 pt of space between them. No overlapping of interactive elements or views.
5. Let people use the app with minimal or no physical movement unless movement is essential.
6. Place large immersive content that rises from the floor using a flat horizontal plane aligned with the floor.

## 6. Immersive experiences: passthrough, styles, boundary

- Shared Space: runs next to other software, switching is like on a Mac. Full Space: runs alone. An app can move between them at any time.
- Digital Crown: press and hold recenters content, double-click briefly hides all content to show passthrough.
- Automatic comfort: in `mixed` immersion, content in front dims briefly if the wearer gets too close to a physical object. In `progressive` and `full`, the system sets a boundary about 1.5 m from the initial head position. Near it the experience fades and passthrough increases. Beyond it the visuals are replaced by the app icon until the wearer returns or recenters.

Styles (in a Full Space, or partly in the Shared Space):
| Style | Behavior |
|---|---|
| Dimmed or tinted passthrough | Dim or tint (black by default, custom color allowed) to bring attention to the app, even in the Shared Space. |
| `mixed` | Unbounded 3D content blended with passthrough. Can request nearby objects and room layout. No boundary. Nearby content turns semi-opaque as a person nears a physical object. |
| `progressive` | A custom environment partly replaces passthrough. Crown adjusts immersion over the default range of 120 to 360 degrees, or a custom range. Portrait or landscape is possible. About 1.5 m boundary. |
| `full` | A 360-degree custom environment fully replaces passthrough. About 1.5 m boundary. |

## 7. Immersion best practices and transitions

1. Offer multiple ways to use the app (accessibility).
2. Prefer launching in the Shared Space or with `mixed`, so people choose when to increase immersion and can reference other software.
3. Reserve immersion for meaningful content. Example: browse albums in a window, then enter a Full Space to examine one photo.
4. Draw attention with subtle cues (dimming, tint, motion, spatial audio). Strengthen only with good reason.
5. Tint passthrough subtly (visionOS 2 and later). It also makes hands look like they belong. Avoid bright or dramatic tints.
6. Comfort: place 3D content within the field of view, keep motion comfortable.
7. Pick a style that matches expected movement. The system may interrupt for excessive movement. If people may leave the 1.5 m area, avoid `progressive` and `full` or fall back to `mixed`.
8. Do not require movement in `progressive` or `full`. Let people bring an object closer.
9. In `mixed`, do not block too much passthrough. If objects would, use `progressive` or `full`.
10. Use ARKit to blend content with surroundings or use hand positions. These need permission.
11. Transitions: smooth and trackable, never sudden. People choose when to enter or exit immersion, with a clear control (Keynote Rehearsal has a prominent Exit button). Do not make people use system controls to reduce immersion. Label whether the exit returns to a less immersive context or quits. If exit quits the app, offer pause or save first.

## 8. Virtual hands and custom environments

Virtual hands (permission to hide real hands in a Full Space):
- Match the position and gestures of real hands. Keep them similar in size, since large hands block content and feel out of proportion near the face.
- On hand tracking loss, fade the virtual hands out and show the real ones. Never freeze. Fade back in on return.

Environments:
1. Minimize distracting content. For a primary task, avoid much movement and high-contrast detail. Guide attention with the best textures in the important area and lower quality and dimming elsewhere.
2. Make interactive objects distinguishable. Near objects invite touch, far ones do not.
3. Subtle animation only (drifting clouds). Little movement at the edges of view.
4. Make it expansive. Small spaces feel claustrophobic.
5. Use Spatial Audio for atmosphere. Avoid heavy repetition and looping. Lower or stop the soundscape if people play other audio.
6. Avoid a flat 360-degree image (no sense of scale). Use lit object meshes and shaders for subtle animation.
7. Always provide a ground plane mesh so people do not feel they float. Add one even to a flat 360 image.
8. Avoid reusing the same assets too often.

## 9. Digital Crown on Vision Pro

People use it to adjust volume, adjust the amount of immersion (portal, Environment, Full Space app), recenter content, open Accessibility settings, and exit to the Home View. Apps cannot repurpose it. See platforms-tv-watch-duo-games.md for the Apple Watch crown.

## 10. Ornaments (visionOS)

An ornament holds controls or information tied to a window without crowding its content. It floats in a plane parallel to its window, slightly in front along the z-axis, and moves with the window. Scrolling the window does not change the ornament. It can sit on any edge and can hold buttons, segmented controls and other views. The system builds toolbars, tab bars and video playback controls as ornaments, so use the system versions unless you need a custom component.
1. Use one for frequently needed controls in a fixed, findable place (Music keeps Now Playing controls in one).
2. Keep it visible. Hide it only while people dive into content such as a video or photo.
3. With several ornaments, protect the window's visual balance: cap the number, and move elements back into the window if you remove one.
4. Keep its width equal to or narrower than its window. A wider one collides with a tab bar or other vertical content at the window's side.
5. Prefer borderless buttons. The ornament background is glass, so a bare button needs no border, and looking at it applies the hover effect automatically.
6. Volumes can carry one extra ornament besides the toolbar and tab bar (see windows-pointer-drag-files.md section 1).
