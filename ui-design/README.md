# Galascribe UI Skills

Nine skills that make a coding agent design, build and review interfaces to a professional standard. `visual-polish` includes a library of 40 checked colour palettes with an index of one line per palette, and `showpiece-effects` a catalogue of 154 effects with an index of one line per effect. Each skill has a short core the agent loads every time, and reference files it opens when the work calls for depth: rules with reasons, decision tables, concrete values, templates and worked examples.

## The skills

| Skill | What the agent does with it |
| --- | --- |
| `visual-polish` | Sets hierarchy, spacing, colour, depth and finishing touches so a screen looks designed |
| `web-typography` | Chooses and pairs typefaces, sets scale, measure and rhythm, and loads web fonts well |
| `usability-review` | Makes pages usable at a glance, checks navigation, and plans and runs quick user tests |
| `intuitive-controls` | Makes controls explain themselves, gives feedback, and prevents and recovers from errors |
| `apple-platform-ui` | Builds apps and web apps that follow Apple platform conventions |
| `interaction-details` | Specifies one small interaction fully before coding it: trigger, rules, feedback, loops |
| `validate-before-building` | Turns a feature request into a hypothesis and the cheapest test that could disprove it |
| `design-review` | Reviews a working demo bluntly and ends with a verdict: ship, fix these, or start over |
| `showpiece-effects` | Picks and builds one fitting scroll, cursor, type or 3D effect for a marketing page, and refuses on product screens |

## Install

In Claude Code:

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install ui-design@galascribe-ui-skills
```

To try it from a local copy, give the folder path to `/plugin marketplace add` instead.

## Use

The agent picks a skill up when your request matches it, for example "review this signup page for usability" or "pick a type scale for the blog". You can also call one by name: `/ui-design:usability-review`.

## Where the ideas come from

The skills are written in our own words. They implement ideas and methods from these sources and copy no text, figures or examples from them.

| Skill | Source |
| --- | --- |
| `visual-polish` | *Refactoring UI*, Adam Wathan and Steve Schoger |
| `web-typography` | *On Web Typography*, Jason Santa Maria |
| `usability-review` | *Don't Make Me Think* and *Rocket Surgery Made Easy*, Steve Krug |
| `intuitive-controls` | *The Design of Everyday Things*, Don Norman |
| `apple-platform-ui` | Apple's Human Interface Guidelines |
| `interaction-details` | *Microinteractions*, Dan Saffer |
| `validate-before-building` | *Lean UX*, Jeff Gothelf and Josh Seiden |
| `design-review` | Published accounts of Steve Jobs's demo reviews at Apple, chiefly Ken Kocienda's *Creative Selection* and Walter Isaacson's *Steve Jobs* |

`showpiece-effects` is our own curation and has no single source. The 40 palettes in `visual-polish` are original to this project.

The books go far deeper than a skill can; if a skill helps you, buy the book.

This project is not affiliated with or endorsed by the authors, their publishers, Apple, or the estate of Steve Jobs.

## Maintainer tools

The scripts that build and check the palette and effect data live in `tools/` at the repository root, outside this plugin. They are not shipped with it.

## Contributing

One job per skill. Write in your own words, give concrete values, do not quote more than a short phrase, and do not invent quotations or statistics. Keep SKILL.md short and put depth in `references/`.

## Licence

MIT. See [LICENSE](LICENSE).
