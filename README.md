# Galascribe UI Skills

Five Claude Code plugins, nine skills in all, that make a coding agent design, build and review interfaces to a professional standard. Install the ones you need.

| Plugin | Skills | What it is |
| --- | --- | --- |
| `galascribe-visual-design` | `visual-polish`, `web-typography` | Two skills that make a coding agent set hierarchy, spacing, colour and type so a screen looks designed. Includes a library of 40 original, contrast-checked colour palettes. |
| `galascribe-usability` | `usability-review`, `intuitive-controls`, `interaction-details` | Three skills that make a coding agent build pages people can use at a glance, controls that explain themselves, and small interactions that are specified before they are coded. |
| `galascribe-native-ui` | `apple-platform-ui` | One skill that makes a coding agent build apps and web apps that follow the conventions of iOS, iPadOS and macOS, in SwiftUI or HTML and CSS. |
| `galascribe-design-process` | `validate-before-building`, `design-review` | Two skills for before and after the build: turn a feature request into a testable bet before any UI is made, and review a working demo bluntly with a clear verdict. |
| `galascribe-showpiece-effects` | `showpiece-effects` | One skill that picks and builds a fitting scroll, cursor, type or 3D effect for a marketing page, from a catalogue of 154 effects with browser-tested recipes, and refuses on product screens. |

## Install

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install galascribe-visual-design@galascribe-ui-skills
/plugin install galascribe-usability@galascribe-ui-skills
/plugin install galascribe-native-ui@galascribe-ui-skills
/plugin install galascribe-design-process@galascribe-ui-skills
/plugin install galascribe-showpiece-effects@galascribe-ui-skills
```

## Where things are

- Each `galascribe-*` folder is one plugin. It holds only Markdown, JSON and one PNG. Its README lists its skills and the sources of the ideas.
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

One job per skill. Write in your own words, give concrete values, do not quote more than a short phrase, and do not invent quotations or statistics. Keep SKILL.md short and put depth in `references/`. A plugin holds at most 500 KiB of text.

## Licence

MIT. See [LICENSE](LICENSE).
