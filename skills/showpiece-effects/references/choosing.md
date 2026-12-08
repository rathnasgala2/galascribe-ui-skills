# Choosing an effect

Use this file to go from a page and a message to one effect, or to no effect. Run it in order. Stop at the first step that says to stop.

Look up candidates with the finder. It never prints the whole catalogue. The script is in the `scripts` folder next to `SKILL.md`, one folder up from this file. Run it with the full path, not the current directory. `SKILL.md` ("Using the finder") shows the setup and the fallback when Python is missing.

```
SKILL_DIR="/absolute/path/to/this/skill"
python3 "$SKILL_DIR/scripts/find_effect.py" --fit saas-marketing --max-cost js --touch-safe --count 5
python3 "$SKILL_DIR/scripts/find_effect.py" --query "text reveal" --role signature
python3 "$SKILL_DIR/scripts/find_effect.py" --id scrollytelling-pin-swap
```

## Step 1. Is this page the right place

Say yes only if all of these hold.

| Question | Needed answer |
| --- | --- |
| Do visitors arrive once or rarely, to decide something (buy, hire, attend, sign up)? | Yes |
| Is the page about a story, a product, a person or an event, not a task? | Yes |
| Does it need to be remembered, not only understood? | Yes |
| Can a visitor leave the page with the same facts if the effect is removed? | Yes |

If any answer is no, stop. Tell the user the page does not need an effect. Daily-use screens (dashboards, forms, settings, checkout, docs, editors, inboxes) always get no.

## Step 2. State what the effect shows

Write one sentence: "This effect shows that the product ___." Examples of sentences that work:

- "...is built from layers that work together" (exploded-view).
- "...changes the result you see" (before-after-slider).
- "...feels physical and precise" (a weighted press or a turntable).
- "...is calm and unhurried" (slow parallax, grain, atmosphere).

If the sentence is "...looks modern", "...is creative" or "...has animation", cut the effect. Those are not messages.

## Step 3. Choose by goal

| Goal of the page | Favour (group or effect id) | Avoid |
| --- | --- | --- |
| Explain how a product works | scrollytelling-pin-swap, exploded-view, wireframe-xray, timeline-spine | Shader backdrops behind explanation text |
| Show a before and after result | before-after-slider, duotone-grade | Anything that moves the compared images |
| Make a product feel physical | turntable-viewer, image-sequence-scrub, foil-sheen, floating-device-mockup | Particle fields |
| Prove capability (agency, portfolio) | One signature from scroll, cursor-hover or shader-3d | Several signatures |
| Create atmosphere (hospitality, editorial) | parallax-layers, atmospheric-motes, film-grain, video-scrub | Fast kinetic type |
| Drive an event or launch date | split-flap-board, count-odometer, infinite-marquee | Effects that slow the date and register button |
| Tell a long story | svg-path-draw, parallax-image-window, scroll-scaling-headline, animated-drop-cap | Pinned runs longer than three screens |
| Get a click (sign-up or buy) | magnetic-button, button-press-feedback, border-glow | Anything that moves the button away from the cursor |

## Step 4. Choose by page type

Candidates are starting points. Check each one with `--id` before use.

| Page type | Signature candidates | Supporting candidates |
| --- | --- | --- |
| Portfolio | pinned-horizontal-track, scroll-scale-hero, text-mask-reveal, liquid-distortion | cursor-label, magnetic-button, duotone-grade, infinite-marquee |
| Agency or studio | scroll-scaling-headline, liquid-distortion, blob-cursor, pointer-particle-field | magnetic-button, stagger-entrance, film-grain |
| Product launch | exploded-view, scrollytelling-pin-swap, image-sequence-scrub, dolly-zoom | floating-device-mockup, count-up-ring, button-press-feedback |
| SaaS marketing | scrollytelling-pin-swap, before-after-slider, tile-expand | border-glow, pointer-tilt-card, count-up-ring, stagger-entrance |
| Ecommerce (landing or product story) | turntable-viewer, video-scrub, before-after-slider | magnifier-loupe, product-color-morph, hotspot-callouts, duotone-grade |
| Editorial or long read | scrollytelling-pin-swap, svg-path-draw, text-mask-reveal | animated-drop-cap, timeline-spine, parallax-image-window, marker-highlight |
| Event | split-flap-board, warp-tunnel, scroll-scaling-headline | count-odometer, infinite-marquee, text-scramble |
| Game or entertainment | warp-tunnel, glitch-text-flash, shader-orb | crt-scanlines, text-scramble, parallax-starfield |
| Hospitality | video-scrub, parallax-layers, caustic-floor | atmospheric-motes, duotone-grade, film-grain |
| Brand campaign | ink-bleed-reveal, scroll-scaling-headline, shader-orb, blob-cursor | film-grain, text-mask-reveal, foil-sheen |

## Step 5. Choose by audience and device mix

Find the real split first. If you cannot measure it, assume the audience is mostly on phones and write the touch behaviour first.

| Situation | Rule |
| --- | --- |
| Phones are more than half the traffic | Pick effects whose touch value starts with `works`. Run `--touch-safe`. Cursor effects become nothing, not a clone. |
| Desktop-heavy, design-literate audience (portfolio, agency) | A signature with a cursor effect is acceptable. Still write the touch state. |
| Older devices or slow networks likely | Maximum cost tier is `css`. No canvas or WebGL. Still images are fine. |
| Audience includes people sensitive to motion | Prefer opacity and colour changes. Avoid risks `motion-sickness` and `seizure`. Provide a visible control to stop motion on anything that loops. |
| Corporate or regulated buyer | Quiet effects only: reveal, count-up, before-after. No glitch, no fast flash, no looping noise. |
| Slow viewers (reading, studying) | No moving text in the body. Motion only around the text. |

## Step 6. Choose by budget

Use the lowest cost tier that makes the sentence in step 2 true. The tiers are `css`, `js`, `canvas`, `webgl`. Weight runs from 1 (trivial) to 5 (heavy).

| Budget | Max cost tier | Max total weight of all effects on the page (a workable default) |
| --- | --- | --- |
| Tight (marketing site on shared hosting, large mobile share) | css | 3 |
| Standard | js | 6 |
| Generous, desktop-led | canvas | 8 |
| Showpiece page, owner accepts the load | webgl | 9, and only one effect over weight 3 |

Time budget matters too. A custom WebGL scene is days of work to make safe. A CSS scroll-driven effect takes hours. If the schedule is short, drop a tier.

Example finder calls for each budget:

```
SKILL_DIR="/absolute/path/to/this/skill"
python3 "$SKILL_DIR/scripts/find_effect.py" --max-cost css --max-weight 2 --fit saas-marketing
python3 "$SKILL_DIR/scripts/find_effect.py" --max-cost js --role signature --touch-safe --fit portfolio
python3 "$SKILL_DIR/scripts/find_effect.py" --max-cost webgl --role signature --exclude-risk motion-sickness --fit brand-campaign
```

## Step 7. How many effects

This is the hard limit. It does not bend.

- At most one signature effect per page.
- At most two supporting effects per page.
- A supporting effect never competes with the signature. Different sections, different inputs.
- Count everything that moves because of scroll or pointer, including hover states and marquees. Plain page-load fades and button hover colours do not count.

Starting from zero is allowed and often right. A strong page with no effect beats a busy page.

## Step 8. Pairing rules

| Pair | Verdict |
| --- | --- |
| Scroll signature plus a cursor supporting effect | Good. Different inputs. |
| Scroll signature plus type reveal on a different section | Good. |
| Two scroll-driven effects in view at the same time | No. Pick one. |
| Shader or 3D signature plus film grain or particles | No. Both fill the same layer. |
| Cursor signature plus magnetic buttons | Only if the buttons are the same system (the same easing and range). Otherwise pick one. |
| Kinetic type plus a moving background | No. The text becomes harder to read. |
| Marquee plus any other motion in the same viewport | No. Marquees compete with everything. |
| Pinned section plus smooth-scroll libraries | No. Leave native scroll alone. |
| Grain or noise plus video | Test contrast. Prefer no. |
| Two effects with the same risk, for example both `motion-sickness` | No. Cut one. |

## Step 9. When to say no

Say no, and say why, in these cases. Offer the alternative.

| Request | Say no because | Offer instead |
| --- | --- | --- |
| Effect on a product screen, form, dashboard, settings or checkout | People use these to get work done; motion slows them and hides state | `interaction-details` for small functional feedback |
| Effects on every section | The page loses focus and cost multiplies | One signature in the section that carries the message |
| Custom smooth scroll or scroll hijack | Breaks keyboard, trackpad and assistive scrolling | Native scroll with a scroll-driven effect on top |
| An effect with no message | It does not serve the page | Better type, image or copy; `visual-polish` |
| Heavy 3D on a slow-network audience | The page will not load for the people you want | A rendered still or an image sequence at low weight |
| Looping motion beside body text | Hurts reading | Move it away or stop it |
| An effect to hide weak content | It will not fix it | `usability-review` for what is not working |
| Flashing, strobing or fast-cycling colour | Seizure risk | A slow fade |
| "Make it feel alive" with no page goal | There is no target | Ask for one sentence from step 2 |

## Step 10. Record the decision

Write down, before building:

1. The one-sentence message from step 2.
2. The chosen signature (and up to two supporting) by id, with weight and cost tier.
3. The touch behaviour, in words.
4. The reduced-motion state, in words.
5. The risks listed on the entry, and what you will do about each.
6. What is cut, and why.

Then go to the build recipes. The build files are `build-scroll.md`, `build-cursor-and-type.md`, `build-media-and-transitions.md` and `build-shader-3d-and-ambient.md`. The checks in `guardrails.md` come after.
