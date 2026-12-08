# Galascribe Visual design

Two skills that make a coding agent set hierarchy, spacing, colour and type so a screen looks designed. Includes a library of 40 original, contrast-checked colour palettes. Each skill has a short core the agent loads every time, and reference files it opens when the work calls for depth.

## The skills

| Skill | What the agent does with it |
| --- | --- |
| `visual-polish` | Sets hierarchy, spacing, colour, depth and finishing touches so a screen looks designed |
| `web-typography` | Chooses and pairs typefaces, sets scale, measure and rhythm, and loads web fonts well |

## Install

In Claude Code:

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install galascribe-visual-design@galascribe-ui-skills
```

## Use

The agent picks a skill up when your request matches it. You can also call one by name: `/galascribe-visual-design:visual-polish`.

This plugin is one of five in the Galascribe UI Skills set. The others cover visual design, usability, native UI for Apple platforms, design process and showpiece effects; see the [repository](https://github.com/rathnasgala2/galascribe-ui-skills).

## Where the ideas come from

The skills are written in our own words. They implement ideas and methods from these sources and copy no text, figures or examples from them.

| Skill | Source |
| --- | --- |
| `visual-polish` | *Refactoring UI*, Adam Wathan and Steve Schoger |
| `web-typography` | *On Web Typography*, Jason Santa Maria |

The 40 palettes in `visual-polish` are original to this project.

The sources go far deeper than a skill can; if a skill helps you, buy the book.

This project is not affiliated with or endorsed by the authors, their publishers, Apple, or the estate of Steve Jobs.

## Privacy

This plugin is a set of instructions and reference files that Claude reads. It collects no personal data, sends nothing to any service, and stores nothing. It has no scripts, hooks or servers.

## Licence

MIT. See [LICENSE](LICENSE).
