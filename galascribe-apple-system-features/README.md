# Galascribe Apple System Features

One skill that makes a coding agent build the system-level parts of Apple apps: widgets, notifications, Live Activities, Control Center controls, App Clips, Apple Pay, Sign in with Apple, Wallet, system services, health, home and car features, and apps for Apple Watch, Apple TV and Apple Vision Pro. The skill has a short core the agent loads every time, and reference files it opens when the work calls for depth.

## The skills

| Skill | What the agent does with it |
| --- | --- |
| `apple-system-features` | Builds and reviews system-level features of Apple apps against Apple's conventions |

## Use

The agent picks the skill up when your request matches it. You can also call it by name: `/galascribe-apple-system-features:apple-system-features`.

It works with `apple-platform-ui` from the [Galascribe Native UI](../galascribe-native-ui/README.md) plugin, which holds the core screen rules: layout, type, colour, components and accessibility. This plugin is one of six in the Galascribe UI Skills set; see the [repository](https://github.com/rathnasgala2/galascribe-ui-skills).

## Where the ideas come from

The skill is written in our own words. It implements ideas and methods from this source and copies no text, figures or examples from it.

| Skill | Source |
| --- | --- |
| `apple-system-features` | Apple's Human Interface Guidelines (notifications, widgets, Live Activities, App Clips, Apple Pay, Sign in with Apple, Wallet, technologies, watchOS, tvOS, visionOS) |

The source goes far deeper than a skill can; read the guidelines themselves for the full detail.

This project is not affiliated with or endorsed by Apple.

## Privacy

This plugin is a set of instructions and reference files that Claude reads. It collects no personal data, sends nothing to any service, and stores nothing. It has no scripts, hooks or servers.

## Licence

MIT. See [LICENSE](LICENSE).
