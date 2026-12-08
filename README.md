# Galascribe UI Skills

A Claude Code plugin of nine UI design skills that make a coding agent design, build and review interfaces to a professional standard.

## Install

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install ui-design@galascribe-ui-skills
```

## Where things are

- `ui-design/` is the plugin. It holds only Markdown, JSON and one PNG. Its README lists the skills and the sources of the ideas.
- `tools/` holds maintainer scripts that rebuild and check the palette and effect data. They are not part of the plugin.
- `tests/` holds the tests for the tools and the data, and a browser gate for the effect recipes.
- `.claude-plugin/marketplace.json` lists the plugin for `/plugin marketplace add`.

## Maintaining

```
python3 tools/build_palettes.py
python3 tools/pick_palette.py --write-index
python3 tools/find_effect.py --write-index
python3 tools/check_palette_design.py
python3 -m unittest discover -s tests -p 'test_*.py'
```

## Licence

MIT. See [LICENSE](LICENSE).
