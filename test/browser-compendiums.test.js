import fs from "node:fs";
import path from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
	addAncientWondersCompendiums,
	BROWSER_COMPENDIUMS,
	initBrowserCompendiums,
	shortFolderLabel
} from "../scripts/browser-compendiums.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const LANG = JSON.parse(fs.readFileSync(path.join(ROOT, "lang/en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], LANG);
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));
const TYPES = { asset: "asset", foe: "foe", move: "sfmove" };

describe("BROWSER_COMPENDIUMS", () => {
	const listed = Object.values(BROWSER_COMPENDIUMS).flatMap((kinds) =>
		Object.entries(kinds).flatMap(([kind, names]) => names.map((name) => ({ kind, name })))
	);

	it.each(listed)("$name is a manifest pack of $kind entries", ({ kind, name }) => {
		const entry = MANIFEST.packs.find((p) => p.name === name);
		expect(entry, name).toBeDefined();
		const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
		const types = fs
			.readdirSync(dir)
			.map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")))
			.filter((doc) => !doc._key.startsWith("!folders!"))
			.map((doc) => doc.type);
		expect(new Set(types)).toEqual(new Set([TYPES[kind]]));
	});
});

describe("addAncientWondersCompendiums", () => {
	it("adds the Starforged section's compendiums of the browser's kind, and nothing to other rulesets", () => {
		vi.stubGlobal("game", { i18n: { localize: (key) => translate(key) ?? key } });
		const packs = [];
		addAncientWondersCompendiums({ kind: "asset", rulesetKey: "starforged", packs });
		addAncientWondersCompendiums({ kind: "move", rulesetKey: "classic", packs });
		addAncientWondersCompendiums({ kind: "foe", rulesetKey: "starforged", packs });
		expect(packs).toEqual([
			{ pack: "ancient-wonders.ancientwondersassets", title: "Ancient Wonders", folderLabel: shortFolderLabel }
		]);
	});
});

describe("shortFolderLabel", () => {
	it.each([
		["Special Companion Assets", "Special Companion"],
		["Making Camp Moves", "Making Camp"],
		["Failing Forward", "Failing Forward"]
	])("%s becomes %s", (folder, label) => {
		expect(shortFolderLabel(folder)).toBe(label);
	});
});

describe("initBrowserCompendiums", () => {
	it("registers the setting, off by default and localized, and the hook only while it is on", () => {
		const on = vi.fn();
		vi.stubGlobal("Hooks", { on });
		for (const value of [false, true]) {
			const registered = [];
			vi.stubGlobal("game", {
				settings: { register: (_ns, key, config) => registered.push({ key, ...config }), get: () => value }
			});
			initBrowserCompendiums();
			expect(registered[0]).toMatchObject({ key: "browserCompendiums", default: false, requiresReload: true });
			expect(typeof translate(registered[0].name)).toBe("string");
			expect(typeof translate(registered[0].hint)).toBe("string");
		}
		expect(on).toHaveBeenCalledTimes(1);
		expect(on).toHaveBeenCalledWith("ironswornCompendiums", addAncientWondersCompendiums);
	});
});

describe("move categories", () => {
	it("gives every move a colored border: its folder has a color, or the compendium does", () => {
		const moves = Object.values(BROWSER_COMPENDIUMS)
			.flatMap((kinds) => kinds.move ?? [])
			.map((entry) => (typeof entry === "string" ? { name: entry } : entry));
		for (const { name, color } of moves) {
			const entry = MANIFEST.packs.find((p) => p.name === name);
			const dir = path.join(ROOT, "json-packs", path.basename(entry.path));
			const docs = fs
				.readdirSync(dir)
				.map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
			const folderDocs = docs.filter((doc) => doc._key.startsWith("!folders!"));
			const folders = new Map(folderDocs.map((doc) => [doc._id, doc]));
			for (const move of docs.filter((doc) => doc.type === "sfmove")) {
				const folderColor = folders.get(move.folder)?.color;
				expect(folderColor ?? color, `${name}: ${move.name}`).toMatch(/^#[0-9a-f]{6}$/i);
			}
		}
	});
});
