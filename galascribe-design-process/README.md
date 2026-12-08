# Galascribe Design process

Two skills for before and after the build: turn a feature request into a testable bet before any UI is made, and review a working demo bluntly with a clear verdict. Each skill has a short core the agent loads every time, and reference files it opens when the work calls for depth.

## The skills

| Skill | What the agent does with it |
| --- | --- |
| `validate-before-building` | Turns a feature request into a hypothesis and the cheapest test that could disprove it |
| `design-review` | Reviews a working demo bluntly and ends with a verdict: ship, fix these, or start over |

## Install

In Claude Code:

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install galascribe-design-process@galascribe-ui-skills
```

## Use

The agent picks a skill up when your request matches it. You can also call one by name: `/galascribe-design-process:validate-before-building`.

This plugin is one of five in the Galascribe UI Skills set. The others cover visual design, usability, native UI for Apple platforms, design process and showpiece effects; see the [repository](https://github.com/rathnasgala2/galascribe-ui-skills).

## Where the ideas come from

The skills are written in our own words. They implement ideas and methods from these sources and copy no text, figures or examples from them.

| Skill | Source |
| --- | --- |
| `validate-before-building` | *Lean UX*, Jeff Gothelf and Josh Seiden |
| `design-review` | Published accounts of Steve Jobs's demo reviews at Apple, chiefly Ken Kocienda's *Creative Selection* and Walter Isaacson's *Steve Jobs* |

The sources go far deeper than a skill can; if a skill helps you, buy the book.

This project is not affiliated with or endorsed by the authors, their publishers, Apple, or the estate of Steve Jobs.

## Privacy

This plugin is a set of instructions and reference files that Claude reads. It collects no personal data, sends nothing to any service, and stores nothing. It has no scripts, hooks or servers.

## Licence

MIT. See [LICENSE](LICENSE).
