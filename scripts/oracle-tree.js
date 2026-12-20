/**
 * Adds an "Ancient Wonders" branch to the end of the character sheet's Starforged oracle tree, laid out like the
 * Ancient Wonders Oracles compendium (see oracle-tree-data.js).
 *
 * The branch is added while the "Add oracles to the character sheet" setting and the system's Starforged ruleset are
 * both on. The system rebuilds its trees whenever its rulesets change, so the branch follows each rebuild.
 */

import { ORACLE_TREE } from "./oracle-tree-data.js";

const MODULE_ID = "ancient-wonders";
const SYSTEM_ID = "foundry-ironsworn";
const ORACLE_PACK = `Compendium.${MODULE_ID}.ancientwondersoracles.RollTable`;

/** The world setting that adds the Ancient Wonders oracles to the character sheet's oracle tree. */
export const ORACLE_TREE_SETTING = "oracleTree";

/** The dsIdentifier of the branch's root, also the first part of every node's Datasworn-style id. */
export const ROOT_KEY = "ancient_wonders";

/**
 * A key for a node name: lowercase words joined by underscores.
 * @param {string} name
 * @returns {string}
 */
export function slug(name) {
	return name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

/**
 * Turn a folder of the tree data into the system's tree node, with a leaf for each table.
 * @param {{name: string, tables: [string, string][], children: object[]}} folder
 * @param {string} path   The node's id path, such as `ancient_wonders/planets_expanded`.
 * @returns {object}      `{ dsIdentifier, displayName, dataswornNode, tables, children }`
 */
export function toTreeNode(folder, path) {
	const key = path.split("/").at(-1);
	return {
		dsIdentifier: key,
		displayName: folder.name,
		dataswornNode: { _id: `oracle_collection:starforged/${path}` },
		tables: [],
		children: [
			...folder.children.map((child) => toTreeNode(child, `${path}/${slug(child.name)}`)),
			...folder.tables.map(([id, name]) => ({
				dsIdentifier: `${slug(name)}_${id}`,
				displayName: name,
				dataswornNode: { _id: `oracle_rollable:starforged/${path}/${slug(name)}_${id}` },
				tables: [`${ORACLE_PACK}.${id}`],
				children: []
			}))
		]
	};
}

/**
 * The whole Ancient Wonders branch.
 * @param {string} title   The branch's name.
 * @returns {object}
 */
export function ancientWondersBranch(title) {
	return toTreeNode({ name: title, tables: [], children: ORACLE_TREE }, ROOT_KEY);
}

/** Add the branch to the end of the Starforged tree, replacing one left by an earlier build of the tree. */
export function addAncientWondersOracles() {
	if (!game.settings.get(MODULE_ID, ORACLE_TREE_SETTING)) return;
	if (!game.settings.get(SYSTEM_ID, "ruleset-starforged")) return;
	const tree = CONFIG.IRONSWORN.getOracleTree("starforged");
	const children = tree.children.filter((node) => node.dsIdentifier !== ROOT_KEY);
	children.push(ancientWondersBranch(game.i18n.localize("ANCIENT_WONDERS.ORACLES.Title")));
	tree.children = children;
	CONFIG.IRONSWORN.registerOracleTree("starforged", tree);
}

/** Register the setting, and the hook while it is on. Called from "init" under the system. */
export function initOracleTree() {
	game.settings.register(MODULE_ID, ORACLE_TREE_SETTING, {
		name: "ANCIENT_WONDERS.SETTINGS.OracleTree.Name",
		hint: "ANCIENT_WONDERS.SETTINGS.OracleTree.Hint",
		scope: "world",
		config: true,
		type: Boolean,
		default: false,
		requiresReload: true
	});
	if (game.settings.get(MODULE_ID, ORACLE_TREE_SETTING)) {
		Hooks.on("ironswornOracleTreesReady", addAncientWondersOracles);
	}
}
