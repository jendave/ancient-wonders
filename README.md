# Ancient Wonders Compendiums for Ironsworn: Starforged

![GitHub all releases](https://img.shields.io/github/downloads/jendave/ancient-wonders/total)
[![Latest Version](https://img.shields.io/github/v/release/jendave/ancient-wonders?display_name=tag&sort=semver&label=Latest%20Version)](https://github.com/jendave/ancient-wonders/releases/latest)
![Foundry Version](https://img.shields.io/endpoint?url=https://foundryshields.com/version?url=https%3A%2F%2Fraw.githubusercontent.com%2Fjendave%2Fancient-wonders%2Fmain%2Fmodule.json)

## About

FoundryVTT compendiums for [Ancient Wonders](https://www.drivethrurpg.com/en/product/505365/ancient-wonders) by [Ludic Pen](https://www.ludicpen.com/).

*Ancient Wonders* is a third-party expansion for Starforged with great system-agnostic compatibility.

*Ancient Wonders* can be found at the following links:

* [Drive Thru RPG](https://www.drivethrurpg.com/en/product/505365/ancient-wonders)
* [Itch.io](https://ludicpen.itch.io/)

Please consider joining their [Patreon](https://www.patreon.com/ludicpen/) and [Discord](https://discord.gg/v5j54wsJC6) server for much more RPG content.

## Features and Notes

### The Wondrous Side of the Galaxy Awaits

* *Ancient Wonders* is the biggest third-party expansion for Starforged to date with great system-agnostic compatibility. It provides you with all you need to explore the galaxy in a way that has never been done before, with generators for solar systems, planets, alien megastructures, megacities, and hazardous, otherworldly encounters; all with new mechanics to deepen and twist your adventuring endeavors.
* *Ancient Wonders* is modular: each chapter is independent of each other. You can take whichever you like from the supplement as a standalone expansion. Most are system-agnostic.
* The FoundryVTT module includes roll tables, items, moves and macros in the expansion.

## Module Installation

To install the module, click on `Install Module` and search for `ancient wonders` in the `Add-On Modules` tab of the Foundry VTT game setup screen. Then click on `Install`.

Or use this URL and click on `Install`:

```bash
https://github.com/jendave/ancient-wonders/releases/latest/download/module.json
```

### Install Rolltables

Open the `Ancient Wonders Oracles` compendium and copy the folders to the `Rollable Tables` tab.

### Install Macros

Macros for the expansion can be found in the `Ancient Wonders Macros` compendium. Drag and drop any you need into the macro toolbar. Macros use the current `Roll Mode` when executed.

### Ancient Wonders Oracles, Assets and Moves on the Character Sheet

Two game settings, both off by default, put Ancient Wonders on the Ironsworn & Starforged character sheet without copying anything:

* `Add oracles to the character sheet`: an `Ancient Wonders` folder at the end of the Starforged oracle tree, laid out like the `Ancient Wonders Oracles` compendium: Introduction, Solar Systems, Planets Expanded, Alien Megastructures, Alien Megacities, Denizens and Phenomena and Item Assets. The tables that copy rulebook oracles (such as Action, Theme and the Oracle Quest tables) are left out, since the tree already has them. The Starforged ruleset must be enabled.
* `Add assets and moves to the character sheet`: the Ancient Wonders assets in the asset browser and the moves in the move list, in their Starforged sections, one category per compendium folder, such as `Ancient Wonders: Special Companion` or `Ancient Wonders: Making Camp`. Requires a version of the Ironsworn & Starforged system with compendium browser extensions.

The Custom Oracles, Custom Assets and Custom Moves folders below still work, whether the settings are on or off; leave a setting off if you already copy those items there, or they will be listed twice.

### Ironsworn/Starforged Tip - Use Custom Folders to add Oracles, Assets and Moves to the Character Sheet

* Use the following method to integrate the `Ancient Wonders Rolltables` into the character sheet.
  * If it does not already exist, create a `Custom Oracles` folder in `Rollable Tables` tab called:
    * `Custom Oracles` - EN
    * `Oráculos personalizados` - ES
    * `Oracles personnalisés` - FR
    * `Własne Wyrocznie` - PL
    * `Свои оракулы` - RU
  * Open the `Ancient Wonders Rolltables` compendium and copy the folders into the `Rollable Tables` `Custom Oracles` folder.
  * ![Rollable Tables - Ancient Wonders Oracles](https://github.com/jendave/ancient-wonders/blob/main/docs/ancient-wonders-oracles-rollable-tables.jpg?raw=true)
  * The Oracles will be available in the Character sheet under `Custom Oracles`.
  * ![Character Sheet - Ancient Wonders Oracles](https://github.com/jendave/ancient-wonders/blob/main/docs/ancient-wonders-oracles-character-sheet.jpg?raw=true)
* Use the following method to integrate the `Ancient Wonders Assets` into the character sheet.
  * Create a `Custom Assets` folder in the `Items` tab called:
    * `Custom Assets` - EN
    * `Recursos Personalizados` - ES
    * `Ressources personnalisées` - FR
    * `Własne Aspekty` - PL
  * Open the `Ancient Wonders Assets` compendium and copy the Items into the `Items` `Custom Assets` folder.
  * The Assets will be available in the Character sheet under `Custom Assets`.
* Use the following method to integrate the `Ancient Wonders Moves` into the character sheet.
  * Create a `Custom Moves` folder in the `Items` tab called:
    * `Custom Moves` - EN
    * `Movimientos personalizados` - ES
    * `Actions personnalisées` - FR
    * `Własne Ruchy` - PL
  * Open the `Ancient Wonders Moves` compendium and copy the Items into the `Items` `Custom Moves` folder.
  * The Moves will be available in the Character sheet under `Custom Moves`.

### Ancient Wonders Planets on the Location Sheet

Turn this on with the `Add planets to Location dialog` game setting (Game Settings → Configure Settings → Ancient Wonders). It is off by default, so the compendiums can be used without changing the system's planet list. Changing it reloads the world. While it is off, none of the changes below are made.

With the setting on, when you create a Location actor and set its type to `Planet`, the planet type list includes the Ancient Wonders worlds, listed under an `Ancient Wonders` heading after the Starforged types:

* Anomalous, Chemical, Crystalline, Karst, Living, Metallic and Tidally-Locked Worlds
* Ecumenopolis, Kintsugi World and Quarry World (megastructure worlds)

Choosing one of these types shows its Ancient Wonders oracles as buttons on the sheet, for example Atmosphere, Settlements, Life, Surface Feature and Crystal Type for a Crystalline World. The Settlements button rolls the table for the region selected on the sheet. `First Look` rolls the oracles marked for it, and the dice button next to the name rolls a name when the type has a name table.

The standard Starforged planet types get the extra Ancient Wonders oracles too, such as Biome, Biome Diversity and Biome Feature for Desert, Ice, Jungle, Ocean and Rocky Worlds.

The random planet type button (and `First Look` on a planet without a type) rolls the Ancient Wonders `Planetary Class` table, so it can pick the new world types.

New planet types use the closest Starforged planet token.

Requires a version of the [Ironsworn & Starforged Game System](https://foundryvtt.com/packages/foundry-ironsworn) that supports location sheet extensions. With an older version, the compendiums work as before and the location sheet is unchanged.

### Planetary Sector Scene

The `Scenes` compendium contains a sample scene for a `Simple Sector Map`. If manually configuring the scene is preferred, following the instructions below.

The /assets/scenes folder contains a scene background for a planetary system. It contains orbits and a marker of the sun's location.

![Scene background](https://github.com/jendave/ancient-wonders/blob/main/assets/scenes/planetary_system.webp?raw=true)

In the scene configuration dialog, set the grid to the following settings:

![Scene Grid Settings - Ancient Wonders](https://github.com/jendave/ancient-wonders/blob/main/docs/ancient-wonders-scene-grid-settings.jpg?raw=true)

* Grid Type: Hexagonal Rows - Odd
* Grid Size: 140
* Grid Color: #ffffff
* Grid Opacity: 0.35

## Development

* `npm test` runs the unit tests (Vitest).
* `npm run validate` checks the planet data in `scripts/planets.js` against the oracle compendium, the module's settings and hooks, that no compendium source carries a user id, and that `scripts/oracle-tree-data.js` matches the oracle compendium.
* `npm run oracle-tree` regenerates `scripts/oracle-tree-data.js` (the character sheet's Ancient Wonders oracle folder) from `json-packs/ancient-wonders-oracles`. Run it after adding, moving or renaming oracles.
* `npm run build` validates, then assembles the module under `dist/` and compiles `json-packs/` into `dist/packs/`. Close Foundry first if it has the packs open.
* `npm run check` runs the tests and the build, as CI does.

## Contact

* [Ironsworn/Starforged Discord Server - FoundryVTT Channel](https://discord.com/channels/437120373436186625/867434336201605160) (jendave)
* [FoundryVTT Discord Server - Module Discussion Channel](https://discord.com/channels/170995199584108546/513918036919713802) (jendave)
* [VOID Affiliate Network Discord Server - Game Hacks Channel](https://discord.com/channels/1222986351272787990/1222986351792619687) (jendave)
* [Ludic Pen - General Channel](https://discord.gg/DE6VfxPz) (jendave)
* [GitHub Repository](https://github.com/jendave/ancient-wonders)
* [Itch.io](https://jendave.itch.io/)

## Credits

[Ancient Wonders](https://www.drivethrurpg.com/en/product/505365/ancient-wonders) content by [Ludic Pen](https://www.ludicpen.com/) is used with permission from the author.

Module macro code by David Hudson and licensed for use under the [CC BY-NC-SA 4.0]( https://creativecommons.org/licenses/by-nc-sa/4.0/).

## Acknowledgements

Created for the incredible [Ironsworn and Ironsworn: Starforged](https://tomkinpress.com/) family of games.

[Moves from *Learning From Your Failures in Starforged*](https://tomkinpress.com/blogs/news/learn-from-your-failures-in-starforged) by [Shawn Tomkin](https://tomkinpress.com/) is licensed for use under the [Creative Commons Attribution 4.0 International License (CC-BY)](https://creativecommons.org/licenses/by/4.0/).

[game-icons.net](https://game-icons.net/) are licensed under the [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/).

### Modules

The following modules were used in the development process

* [DF Manual Rolls](https://foundryvtt.com/packages/df-manual-rolls)

### Utilities

* Interested in more [Ancient Wonders](https://www.drivethrurpg.com/en/product/505365/ancient-wonders) generation tools? Check out [robogeek78](https://github.com/robogeek78)'s [Ancient Wonders System Generator](https://github.com/robogeek78/awGenerator).

## FoundryVTT Modules and Other Resources

Please check out my other modules and resources for Ironsworn, Ironsworn: Starforged and other systems.

### [FoundryVTT](https://foundryvtt.com/community/david-hudson/packages) Modules

* [Starforged Custom Compendiums](https://foundryvtt.com/packages/starforged-custom-oracles)
* [Starsmith Compendiums for Ironsworn: Starforged](https://foundryvtt.com/packages/starsmith-expanded-oracles)
* [Ironsmith Expanded Oracles for Ironsworn](https://foundryvtt.com/packages/ironsmith-expanded-oracles)
* [Augmented Reality Cyberpunk City Kit](https://foundryvtt.com/packages/augmented-reality-foundry)
* [Token Note Hover](https://github.com/jendave/token-note-hover)
* [Token Action HUD Ironsworn](https://foundryvtt.com/packages/token-action-hud-ironsworn)
* [VOID 1680 AM for FoundryVTT](https://foundryvtt.com/packages/void-1680-am)
* [Ancient Wonders](https://foundryvtt.com/packages/ancient-wonders)
* [Starforged Adventures](https://foundryvtt.com/packages/rise-and-shining-star)
* [Roll Table Importer](https://foundryvtt.com/packages/roll-table-importer)
* [Ironsworn Impacts](https://foundryvtt.com/packages/ironsworn-impacts)

### [Itch.io](https://jendave.itch.io/) Resources

* [The City on the Breeze - Cyberpunk-inspired Oracle arrays](https://jendave.itch.io/the-city-on-the-breeze)
* [I'll Be Home for Life Day! - Star Wars Life Day Oracle](https://jendave.itch.io/ill-be-home-for-life-day)
* [Critical Success Oracles](https://jendave.itch.io/critical-success-oracles)
* [I Owe My Soul to the Company Planet Oracles](https://jendave.itch.io/i-owe-my-soul-to-the-company-planet)
* [Creature Rank Generator](https://jendave.itch.io/creature-rank-generator)
