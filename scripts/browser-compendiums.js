/**
 * Adds the Ancient Wonders assets and moves to the Ironsworn & Starforged character sheet's asset browser and move
 * list, in the Starforged section, one category per compendium folder ("Ancient Wonders: Special Companion").
 *
 * With the "Add assets and moves to the character sheet" setting off (the default), they can still be added by copying
 * them into the system's Custom Assets and Custom Moves folders. Uses the system's `ironswornCompendiums` hook; a
 * system version without it shows nothing new.
 */

const MODULE_ID = "ancient-wonders";

/** The world setting that adds the Ancient Wonders assets and moves to the character sheet's browsers. */
export const BROWSER_COMPENDIUMS_SETTING = "browserCompendiums";

/** The compendiums each browser offers, by ruleset. */
export const BROWSER_COMPENDIUMS = {
	starforged: {
		asset: ["ancientwondersassets"],
		move: ["ancientwondersmoves"]
	}
};

/**
 * Shorten a folder path for a browser category's title: "Special Companion Assets" becomes "Special Companion" and
 * "Making Camp Moves" becomes "Making Camp". The compendium keeps the full folder names.
 * @param {string} path   Folder names, outermost first, joined by " / ".
 * @returns {string}
 */
export function shortFolderLabel(path) {
	return path
		.split(" / ")
		.map((part) => part.replace(/ (Assets|Moves)$/, ""))
		.join(" / ");
}

/**
 * Add the Ancient Wonders compendiums of a browser's kind to the ruleset section being built.
 * @param {object} data
 * @param {string} data.kind          `asset`, `foe` or `move`.
 * @param {string} data.rulesetKey    The ruleset section, such as `starforged`.
 * @param {object[]} data.packs       The compendiums to add; changed in place.
 */
export function addAncientWondersCompendiums({ kind, rulesetKey, packs }) {
	const title = game.i18n.localize("ANCIENT_WONDERS.BROWSER.Title");
	for (const name of BROWSER_COMPENDIUMS[rulesetKey]?.[kind] ?? []) {
		packs.push({ pack: `${MODULE_ID}.${name}`, title, folderLabel: shortFolderLabel });
	}
}

/** Register the setting, and the hook while it is on. Called from "init" under the system. */
export function initBrowserCompendiums() {
	game.settings.register(MODULE_ID, BROWSER_COMPENDIUMS_SETTING, {
		name: "ANCIENT_WONDERS.SETTINGS.BrowserCompendiums.Name",
		hint: "ANCIENT_WONDERS.SETTINGS.BrowserCompendiums.Hint",
		scope: "world",
		config: true,
		type: Boolean,
		default: false,
		requiresReload: true
	});
	if (game.settings.get(MODULE_ID, BROWSER_COMPENDIUMS_SETTING)) {
		Hooks.on("ironswornCompendiums", addAncientWondersCompendiums);
	}
}
