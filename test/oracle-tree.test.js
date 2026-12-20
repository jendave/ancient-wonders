import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import { buildOracleTree } from "../script/build-oracle-tree.mjs";
import { ORACLE_TREE } from "../scripts/oracle-tree-data.js";
import {
	addAncientWondersOracles,
	ancientWondersBranch,
	initOracleTree,
	ROOT_KEY,
	slug,
	toTreeNode
} from "../scripts/oracle-tree.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const PACK = "Compendium.ancient-wonders.ancientwondersoracles.RollTable";
const LANG = JSON.parse(fs.readFileSync(path.join(ROOT, "lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);

/** Every table in a branch of tree data. */
const tablesOf = (nodes) => nodes.flatMap((n) => [...n.tables, ...tablesOf(n.children)]);

describe("buildOracleTree", () => {
	const dir = path.join(ROOT, "json-packs/ancient-wonders-oracles");
	const docs = fs.readdirSync(dir).map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
	const tables = docs.filter((doc) => doc.results);

	it("lists every oracle table once, except the copies of rulebook oracles", () => {
		const ids = tablesOf(buildOracleTree()).map(([id]) => id);
		expect(new Set(ids).size).toBe(ids.length);
		const copies = tables.filter((t) => t.flags?.["foundry-ironsworn"]?.dsid).map((t) => t._id);
		expect(copies.length).toBeGreaterThan(0);
		expect(ids.sort()).toEqual(tables.map((t) => t._id).filter((id) => !copies.includes(id)).sort());
	});

	it("matches the generated scripts/oracle-tree-data.js", () => {
		expect(ORACLE_TREE).toEqual(buildOracleTree());
	});

	it("follows the compendium's order and has no empty folders", () => {
		const top = ORACLE_TREE.map((n) => n.name).slice(0, 3);
		expect(top).toEqual(["Introduction", "Solar Systems", "Planets Expanded"]);
		const empty = (nodes) => nodes.some((n) => (!n.tables.length && !n.children.length) || empty(n.children));
		expect(empty(ORACLE_TREE)).toBe(false);
	});
});

describe("toTreeNode", () => {
	it("makes a collection node per folder and an oracle node per table", () => {
		const folder = { name: "Megacities", tables: [["abc", "Megacity Name"]], children: [] };
		expect(toTreeNode(folder, "ancient_wonders/megacities")).toEqual({
			dsIdentifier: "megacities",
			displayName: "Megacities",
			dataswornNode: { _id: "oracle_collection:starforged/ancient_wonders/megacities" },
			tables: [],
			children: [
				{
					dsIdentifier: "megacity_name_abc",
					displayName: "Megacity Name",
					dataswornNode: { _id: "oracle_rollable:starforged/ancient_wonders/megacities/megacity_name_abc" },
					tables: [`${PACK}.abc`],
					children: []
				}
			]
		});
	});

	it("gives every node of the whole branch a unique id", () => {
		const ids = [];
		const walk = (node) => {
			ids.push(node.dataswornNode._id);
			node.children.forEach(walk);
		};
		walk(ancientWondersBranch("Ancient Wonders"));
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("slugs names for ids", () => {
		expect(slug("Asteroid Clusters and Space Sightings")).toBe("asteroid_clusters_and_space_sightings");
		expect(slug("Tidally-Locked World")).toBe("tidally_locked_world");
	});
});

/** Stub the game with the given settings and a Starforged tree. */
function stub(settings) {
	const tree = { children: [{ dsIdentifier: "core", children: [] }] };
	vi.stubGlobal("game", {
		settings: { get: (_ns, key) => settings[key] ?? false, register: vi.fn() },
		i18n: { localize: (key) => translate(key) ?? key }
	});
	vi.stubGlobal("CONFIG", { IRONSWORN: { getOracleTree: vi.fn(() => tree), registerOracleTree: vi.fn() } });
	return tree;
}

describe("addAncientWondersOracles", () => {
	it("adds the branch to the end of the Starforged tree, once however often the tree is rebuilt", () => {
		const tree = stub({ oracleTree: true, "ruleset-starforged": true });
		addAncientWondersOracles();
		addAncientWondersOracles();
		expect(tree.children.map((n) => n.dsIdentifier)).toEqual(["core", ROOT_KEY]);
		expect(tree.children[1].displayName).toBe("Ancient Wonders");
		expect(CONFIG.IRONSWORN.registerOracleTree).toHaveBeenCalledWith("starforged", tree);
	});

	it.each([{ oracleTree: false, "ruleset-starforged": true }, { oracleTree: true, "ruleset-starforged": false }])(
		"leaves the tree alone with %o",
		(settings) => {
			stub(settings);
			addAncientWondersOracles();
			expect(CONFIG.IRONSWORN.registerOracleTree).not.toHaveBeenCalled();
		}
	);
});

describe("initOracleTree", () => {
	it("registers the setting, off by default, and the hook only while it is on", () => {
		const on = vi.fn();
		vi.stubGlobal("Hooks", { on });
		stub({});
		initOracleTree();
		expect(game.settings.register).toHaveBeenCalledWith(
			"ancient-wonders",
			"oracleTree",
			expect.objectContaining({ default: false, type: Boolean, scope: "world", requiresReload: true })
		);
		expect(on).not.toHaveBeenCalled();
		stub({ oracleTree: true });
		initOracleTree();
		expect(on).toHaveBeenCalledWith("ironswornOracleTreesReady", addAncientWondersOracles);
	});
});
