# Changelog

[Ancient Wonders for FoundryVTT](https://foundryvtt.com/packages/ancient-wonders)

## [2.1.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-12-19)

* Add the `Add oracles to the character sheet` game setting, off by default: an `Ancient Wonders` folder at the end of the character sheet's Starforged oracle tree, laid out like the Ancient Wonders Rolltables compendium. The tables that copy rulebook oracles are left out.
* Add the `Add assets and moves to the character sheet` game setting, off by default: the Ancient Wonders assets and moves are listed in the character sheet's asset browser and move list, one category per compendium folder, without copying them into the Custom Assets and Custom Moves folders (which still work). Requires a version of the Ironsworn & Starforged system with compendium browser extensions.
* Removed the Datasworn ids the assets had copied from the Starforged Banshee and Ace assets.
* Added unit tests (Vitest) and a CI workflow that runs them and the build on every push and pull request.
* Removed the exporting user's id from the ownership and last-modified fields of every compendium entry. `npm run validate` now rejects them.
* Gave the move folders colors matching the rulebook move categories, so their move list categories have colored borders.

## [2.0.1](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-12-16)

* Add the "Add planets to Location dialog" game setting, off by default. The Ancient Wonders planet types, the extra oracles on the Starforged planet types and the Planetary Class random type roll are only added to the Location sheet while it is on.
* List the Ancient Wonders planet types under an "Ancient Wonders" heading in the Location sheet's planet type list, after the Starforged types. The type names are now in `lang/en.json`.

## [2.0.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-12-16)

* Remove deprecation warnings from macros.
* Remove v12 roll table format.

## [1.3.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-12-15)

* Updated typos in the Oracle tables.
  * Several tables had incorrect ranges.
  * Typos from the PDF have been communicated to the Ancient Wonders team.
* Add the Ancient Wonders planet types to the Location sheet's planet list: Anomalous, Chemical, Crystalline, Ecumenopolis, Karst, Kintsugi, Living, Metallic, Quarry and Tidally-Locked Worlds. Each shows its own oracles on the sheet.
* Add the extra Ancient Wonders oracles (Biome, Biome Diversity, Biome Feature, Planetary Heat and more) to the standard Starforged planet types on the Location sheet.
* The random planet type button rolls the Ancient Wonders Planetary Class table.
* Requires a version of the Ironsworn & Starforged Game System with location sheet extensions. Older versions are unaffected.
* Remove deprecation warnings from macros.
* Remove v12 roll table format.

## [1.2.2](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-08-09)

* Update Core oracles links.

## [1.2.1](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-08-07)

* Add "Roll twice" and "Roll three times" functionality to tables.

## [1.2.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-07-08)

* Create build process.
* Create compendiums from JSON.

## [1.1.6](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-02-26)

* Verified for Foundry v14.
* Fixed issue with broken scene thumbnail.

## [1.1.5](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-01-22)

* Fixed link typo in `Delver` Path asset. This caused a [Datasworn](https://github.com/tbsvttr/datasworn) import issue. Many thanks to sgreg and kat for spotting this.

## [1.1.4](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-01-16)

* Added `Scenes` compendium for `Simple Sector Map` scene per suggestion by [mkalus](https://github.com/mkalus).

## [1.1.3](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-01-16)

* Fix scene background asset directory.

## [1.1.2](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2026-01-15)

* Added scene background from [mkalus](https://github.com/mkalus).

## [1.1.1](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-11-29)

* Added icons from [game-icons.net](https://game-icons.net/) to Ancient Wonders assets.

## [1.1.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-11-21)

* Remediated errata from 16-OCT-2025 PDF update.
* Added missing Furnace World tables.

## [1.0.1](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-11-18)

* Requires v13.

## [1.0.0](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-20)

* Added Oracle Quest macros from the *Alien Megastructures* chapter.

## [0.0.8](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-12)

* Added Assets from the *Item Assets* chapter.

## [0.0.7](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-09)

* Added Assets from the *Special Companions Assets* chapter.

## [0.0.6](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-07)

* Added Moves and the *Delver* path asset from the *Additional Moves* chapter.

## [0.0.5](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-05)

* Rough draft of all oracles from the *Denizens and Phenomena* and *Item Assets* chapters.
* That should complete the rough draft of all of the oracles.
  * TODO: Update Oracles results to include links for cascading results

## [0.0.4](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-04)

* Rough draft of all oracles from the *Alien Megascities* chapter.

## [0.0.3](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-05-03)

* Rough draft of all oracles from the *Alien Megastructures* chapter.

## [0.0.2](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-04-23)

* Rough draft of all oracles from the *Introduction*, *Solar Systems* and *Planets Expanded* chapters.

## [0.0.1](https://github.com/jendave/ancient-wonders/blob/main/CHANGELOG.md) (2025-04-20)

* Alpha release.
