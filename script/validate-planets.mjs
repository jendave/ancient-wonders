#!/usr/bin/env node
/**
 * Check scripts/planets.js against the compendium sources and the location sheet hooks in scripts/ancient-wonders.js,
 * that no compendium source carries a user id from the world it was exported from, and that the generated oracle tree
 * (scripts/oracle-tree-data.js) matches the oracle pack.
 * Run by `npm run build`, and on its own with `npm run validate`.
 *
 *   - every table id exists in json-packs/ancient-wonders-oracles
 *   - every planet type has a unique value that is not a standard Starforged type, and a known token image
 *   - every settlements button has a table for all three regions
 *   - the extras are for standard Starforged types
 *   - the hooks add the types, build the oracle rows and switch the random type table as expected
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PLANET_EXTRAS, PLANET_TYPES, PLANETARY_CLASS_TABLE } from "../scripts/planets.js";
import {
	addPlanetOracles,
	addPlanetTypes,
	LOCATION_PLANETS_SETTING,
	usePlanetaryClassTable
} from "../scripts/ancient-wonders.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packDir = path.join(root, "json-packs", "ancient-wonders-oracles");
const STANDARD = ["desert", "furnace", "grave", "ice", "jovian", "jungle", "ocean", "rocky", "shattered", "tainted",
	"vital"];
const IMAGES = new Set(STANDARD.map((t) => t.charAt(0).toUpperCase() + t.slice(1)));
const REGIONS = ["terminus", "outlands", "expanse"];

const tables = new Map();
for (const file of readdirSync(packDir).filter((f) => f.endsWith(".json"))) {
	const doc = JSON.parse(readFileSync(path.join(packDir, file), "utf8"));
	if (doc._key?.startsWith("!tables!")) tables.set(doc._id, doc.name);
}

const errors = [];
const checkTable = (id, where) => {
	if (!tables.has(id)) errors.push(`${where}: table "${id}" is not in ancient-wonders-oracles`);
};
const checkRows = (rows, where) => {
	for (const button of rows.flat()) {
		const label = `${where} "${button.title}"`;
		if (button.regions) {
			for (const region of REGIONS) {
				if (!button.regions[region]) errors.push(`${label}: no table for ${region}`);
				else checkTable(button.regions[region], label);
			}
		} else checkTable(button.table, label);
	}
};

checkTable(PLANETARY_CLASS_TABLE, "PLANETARY_CLASS_TABLE");
const values = new Set();
for (const type of PLANET_TYPES) {
	if (values.has(type.value)) errors.push(`${type.value}: duplicate planet type`);
	values.add(type.value);
	if (STANDARD.includes(type.value)) errors.push(`${type.value}: is a standard Starforged type`);
	if (!IMAGES.has(type.image)) errors.push(`${type.value}: unknown token image "${type.image}"`);
	if (type.names) checkTable(type.names, `${type.value} names`);
	if (!type.oracles.some((row) => row.some((b) => b.firstLook))) errors.push(`${type.value}: no First Look oracle`);
	checkRows(type.oracles, type.value);
}
for (const [klass, rows] of Object.entries(PLANET_EXTRAS)) {
	if (!STANDARD.includes(klass)) errors.push(`PLANET_EXTRAS.${klass}: not a standard Starforged type`);
	checkRows(rows, `${klass} extras`);
}

// The class table's results must mention every new type, so "random planet type" can select it.
const classTable = JSON.parse(readFileSync(path.join(packDir, readdirSync(packDir)
	.find((f) => f.endsWith(`_${PLANETARY_CLASS_TABLE}.json`))), "utf8"));
const classText = classTable.results.map((r) => String(r.description ?? r.text ?? "").toLowerCase()).join(" ");
for (const type of PLANET_TYPES) {
	if (!classText.includes(type.value) && !["ecumenopolis", "kintsugi", "quarry"].includes(type.value)) {
		errors.push(`${type.value}: not in the Planetary Class table, so it can't be rolled as a random type`);
	}
}

// No pack source may carry a user id from the world it was exported from.
const personalIds = (node, where) => {
	if (Array.isArray(node)) return node.forEach((child) => personalIds(child, where));
	if (!node || typeof node !== "object") return;
	const users = Object.keys(node.ownership ?? {}).filter((key) => key !== "default");
	if (users.length) errors.push(`${where}: ownership names user ${users.join(", ")}; keep only "default"`);
	if (node._stats?.lastModifiedBy) errors.push(`${where}: _stats.lastModifiedBy is ${node._stats.lastModifiedBy}`);
	Object.values(node).forEach((value) => personalIds(value, where));
};
for (const dir of readdirSync(path.join(root, "json-packs"))) {
	const packPath = path.join(root, "json-packs", dir);
	for (const file of readdirSync(packPath, { recursive: true }).filter((f) => String(f).endsWith(".json"))) {
		personalIds(JSON.parse(readFileSync(path.join(packPath, file), "utf8")), `json-packs/${dir}/${file}`);
	}
}

// The labels and the group heading are lang/en.json keys, localized when the sheet asks for its types.
const lang = JSON.parse(readFileSync(path.join(root, "lang", "en.json"), "utf8"));
const translate = (key) => key.split(".").reduce((node, part) => node?.[part], lang);
for (const type of PLANET_TYPES) {
	if (typeof translate(type.label) !== "string") {
		errors.push(`${type.value}: label ${type.label} is not in lang/en.json`);
	}
}
if (typeof translate("ANCIENT_WONDERS.LOCATION.Group") !== "string") {
	errors.push("lang/en.json: ANCIENT_WONDERS.LOCATION.Group is missing");
}
globalThis.game = { i18n: { localize: (key) => translate(key) ?? key } };

// The hooks, run the way the location sheet runs them.
const options = STANDARD.map((value) => ({ value, label: `${value} world` }));
addPlanetTypes({ subtype: "planet", options });
if (options.length !== STANDARD.length + PLANET_TYPES.length) errors.push("hook: planet types were not added");
if (options.slice(0, STANDARD.length).some((option, i) => option.value !== STANDARD[i])) {
	errors.push("hook: the system's planet types were reordered");
}
const added = options.slice(STANDARD.length);
if (added.some((option) => option.group !== "Ancient Wonders" || option.label.startsWith("ANCIENT_WONDERS."))) {
	errors.push("hook: an added type has no \"Ancient Wonders\" group or an unlocalized label");
}
if (added.some((option, i) => i && added[i - 1].label.localeCompare(option.label) > 0)) {
	errors.push("hook: the added types are not sorted by name");
}
addPlanetTypes({ subtype: "planet", options });
if (options.length !== STANDARD.length + PLANET_TYPES.length) errors.push("hook: planet types were added twice");

const systemRows = () => [
	[{ title: "Atmosphere", dsid: "a", requiresKlass: true }],
	[{ title: "Peril (life)", dsid: "p" }]
];
const crystalline = systemRows();
addPlanetOracles({ subtype: "planet", klass: "crystalline", region: "outlands", oracles: crystalline });
if (crystalline.flat().some((o) => o.dsid === "a")) errors.push("hook: standard type rows were not replaced");
if (crystalline.at(-1)[0].dsid !== "p") errors.push("hook: peril and opportunity rows were not kept");
if (crystalline.flat().some((o) => o.uuid && !o.uuid.startsWith("Compendium.ancient-wonders."))) {
	errors.push("hook: oracle uuids are not compendium uuids");
}
const desert = systemRows();
addPlanetOracles({ subtype: "planet", klass: "desert", region: "terminus", oracles: desert });
if (desert[0][0].dsid !== "a" || desert.at(-1)[0].dsid !== "p" || desert.length <= 2) {
	errors.push("hook: extras were not inserted between the standard rows and peril/opportunity");
}
const random = { subtype: "planet", table: "oracle_rollable:starforged/planet/class" };
usePlanetaryClassTable(random);
if (!random.table.endsWith(PLANETARY_CLASS_TABLE)) errors.push("hook: random planet type table was not replaced");
const settlement = { subtype: "settlement", table: "x" };
usePlanetaryClassTable(settlement);
if (settlement.table !== "x") errors.push("hook: changed the table for a non-planet location");

// The "Add planets to Location dialog" setting: off by default, localized, and the only way the hooks get added.
const manifest = JSON.parse(readFileSync(path.join(root, "module.json"), "utf8"));
if (!manifest.languages?.some((l) => l.lang === "en" && l.path === "lang/en.json")) {
	errors.push("module.json: lang/en.json is not listed under languages");
}
for (const key of ["Name", "Hint"]) {
	if (!lang.ANCIENT_WONDERS?.SETTINGS?.LocationPlanets?.[key]) {
		errors.push(`lang/en.json: ANCIENT_WONDERS.SETTINGS.LocationPlanets.${key} is missing`);
	}
}

/** Load the script under a system with the setting as given, and list what it registered. */
async function registration(systemId, enabled) {
	const registered = [];
	const settings = [];
	let init;
	globalThis.Hooks = {
		once: (name, fn) => {
			registered.push(`once:${name}`);
			init = fn;
		},
		on: (name) => registered.push(`on:${name}`)
	};
	globalThis.game = {
		system: { id: systemId },
		settings: {
			register: (namespace, key, config) => settings.push({ namespace, key, ...config }),
			get: (namespace, key) => namespace === "ancient-wonders" && key === LOCATION_PLANETS_SETTING && enabled
		}
	};
	await import(`../scripts/ancient-wonders.js?${systemId}-${enabled}`);
	init();
	delete globalThis.Hooks;
	delete globalThis.game;
	return { registered, settings };
}

const off = await registration("foundry-ironsworn", false);
// The location planets, oracle tree and browser settings, each a world Boolean that is off by default.
const SETTINGS = [LOCATION_PLANETS_SETTING, "oracleTree", "browserCompendiums"];
if (off.settings.map((s) => s.key).join() !== SETTINGS.join()) {
	errors.push(`settings: registered ${off.settings.map((s) => s.key).join()}, expected ${SETTINGS.join()}`);
}
for (const setting of off.settings) {
	if (setting.default !== false || setting.type !== Boolean || setting.scope !== "world" || !setting.config) {
		errors.push(`setting ${setting.key}: not registered as a world Boolean that is off by default`);
	}
	for (const key of ["name", "hint"]) {
		const label = setting[key] ?? "";
		const value = label.split(".").reduce((node, part) => node?.[part], lang);
		if (typeof value !== "string") errors.push(`setting ${setting.key}: ${key} ${label} is not in lang/en.json`);
	}
}
if (off.registered.join() !== "once:init") errors.push("setting off: the location hooks were registered");
const on = await registration("foundry-ironsworn", true);
const expected = ["ironswornLocationKlassOptions", "ironswornLocationOracles", "ironswornLocationKlassTable"];
if (on.registered.join() !== ["once:init", ...expected.map((name) => `on:${name}`)].join()) {
	errors.push("setting on: the location hooks were not all registered");
}
const other = await registration("sfrpg", true);
if (other.registered.join() !== "once:init" || other.settings.length) {
	errors.push("another system: a setting or hook was registered");
}

// The oracle tree data is generated from the oracle pack, so it has to match the pack as it is now.
const { buildOracleTree, renderOracleTree, OUTPUT } = await import("./build-oracle-tree.mjs");
if (readFileSync(path.join(root, OUTPUT), "utf8") !== renderOracleTree(buildOracleTree(root))) {
	errors.push(`${OUTPUT} is out of date with the oracle pack; run npm run oracle-tree`);
}

if (errors.length) {
	console.error(`Planet data is invalid:\n  - ${errors.join("\n  - ")}`);
	process.exit(1);
}
console.log(`Planet data OK: ${PLANET_TYPES.length} planet types, extras for ${Object.keys(PLANET_EXTRAS).length} `
	+ "standard types");
