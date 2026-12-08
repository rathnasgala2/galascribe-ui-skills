# Galascribe Usability

Three skills that make a coding agent build pages people can use at a glance, controls that explain themselves, and small interactions that are specified before they are coded. Each skill has a short core the agent loads every time, and reference files it opens when the work calls for depth.

## The skills

| Skill | What the agent does with it |
| --- | --- |
| `usability-review` | Makes pages usable at a glance, checks navigation, and plans and runs quick user tests |
| `intuitive-controls` | Makes controls explain themselves, gives feedback, and prevents and recovers from errors |
| `interaction-details` | Specifies one small interaction fully before coding it: trigger, rules, feedback, loops |

## Install

In Claude Code:

```
/plugin marketplace add rathnasgala2/galascribe-ui-skills
/plugin install galascribe-usability@galascribe-ui-skills
```

## Use

The agent picks a skill up when your request matches it. You can also call one by name: `/galascribe-usability:usability-review`.

This plugin is one of five in the Galascribe UI Skills set. The others cover visual design, usability, native UI for Apple platforms, design process and showpiece effects; see the [repository](https://github.com/rathnasgala2/galascribe-ui-skills).

## Where the ideas come from

The skills are written in our own words. They implement ideas and methods from these sources and copy no text, figures or examples from them.

| Skill | Source |
| --- | --- |
| `usability-review` | *Don't Make Me Think* and *Rocket Surgery Made Easy*, Steve Krug |
| `intuitive-controls` | *The Design of Everyday Things*, Don Norman |
| `interaction-details` | *Microinteractions*, Dan Saffer |

The sources go far deeper than a skill can; if a skill helps you, buy the book.

This project is not affiliated with or endorsed by the authors, their publishers, Apple, or the estate of Steve Jobs.

## Privacy

This plugin is a set of instructions and reference files that Claude reads. It collects no personal data, sends nothing to any service, and stores nothing. It has no scripts, hooks or servers.

## Licence

MIT. See [LICENSE](LICENSE).
