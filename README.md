# Galascribe UI Skills

Ten Claude Code plugins, one skill each, that make a coding agent design, build and review interfaces to a professional standard. Install the ones you need.

| Plugin | Skill | What it is |
| --- | --- | --- |
| `galascribe-visual-design` | `visual-polish` | One skill that makes a coding agent set hierarchy, spacing, colour, depth and finishing touches so a screen looks designed. Includes a library of 40 original, contrast-checked colour palettes. |
| `galascribe-web-typography` | `web-typography` | One skill that makes a coding agent choose and pair typefaces, set scale, measure and rhythm, and load web fonts well, above all for pages meant for reading. |
| `galascribe-usability` | `usability-review` | One skill that makes a coding agent build pages people can use at a glance, check navigation, and plan and run cheap usability tests. |
| `galascribe-intuitive-controls` | `intuitive-controls` | One skill that makes a coding agent build forms, settings, confirmations and error messages so people can tell what to do, see what happened, and recover from mistakes. |
| `galascribe-interaction-details` | `interaction-details` | One skill that makes a coding agent specify one small interaction fully before coding it: trigger, rules, feedback, loops and modes. |
| `galascribe-native-ui` | `apple-platform-ui` | One skill that makes a coding agent build apps and web apps that follow the conventions of iOS, iPadOS and macOS, in SwiftUI or HTML and CSS. |
| `galascribe-apple-system-features` | `apple-system-features` | System features on Apple platforms: widgets, Live Activities, notifications, App Clips, Apple Pay, Sign in with Apple, HealthKit, CarPlay, visionOS, watchOS and tvOS. |
| `galascribe-design-process` | `design-review` | One skill that reviews a working product, screen or flow bluntly and ends in one verdict: ship, fix named things, or start over. |
| `galascribe-product-validation` | `validate-before-building` | One skill that turns a feature request into a testable bet, with the cheapest experiment that could disprove it, before any UI is made. |
| `galascribe-showpiece-effects` | `showpiece-effects` | One skill that picks and builds a fitting scroll, cursor, type or 3D effect for a marketing page, from a catalogue of 154 effects with browser-tested recipes, and refuses on product screens. |

## Install

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install galascribe-visual-design@galascribe-ui-skills
/plugin install galascribe-web-typography@galascribe-ui-skills
/plugin install galascribe-usability@galascribe-ui-skills
/plugin install galascribe-intuitive-controls@galascribe-ui-skills
/plugin install galascribe-interaction-details@galascribe-ui-skills
/plugin install galascribe-native-ui@galascribe-ui-skills
/plugin install galascribe-apple-system-features@galascribe-ui-skills
/plugin install galascribe-design-process@galascribe-ui-skills
/plugin install galascribe-product-validation@galascribe-ui-skills
/plugin install galascribe-showpiece-effects@galascribe-ui-skills
```

## Where things are

- Each `galascribe-*` folder is one plugin. It holds only Markdown and JSON. Its README lists its skills and the sources of the ideas.
- `tools/` holds maintainer scripts that rebuild and check the palette and effect data. They are not part of any plugin.
- `tests/` holds the tests for the tools and the data, and a browser gate for the effect recipes.
- `.claude-plugin/marketplace.json` lists the plugins for `/plugin marketplace add`.

## Maintaining

```
python3 tools/build_palettes.py
python3 tools/pick_palette.py --write-index
python3 tools/find_effect.py --write-index
python3 tools/check_palette_design.py
python3 -m unittest discover -s tests -p 'test_*.py'
```

## Contributing

One job per skill. Write in your own words, give concrete values, do not quote more than a short phrase, and do not invent quotations or statistics. Keep SKILL.md short and put depth in `references/`. A plugin holds one skill and at most 255,000 bytes of text.

## Licence

MIT. See [LICENSE](LICENSE).
