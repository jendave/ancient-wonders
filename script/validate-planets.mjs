#!/usr/bin/env node
/**
 * Check scripts/planets.js against the compendium sources and the location sheet hooks in scripts/ancient-wonders.js.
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
import { addPlanetOracles, addPlanetTypes, usePlanetaryClassTable } from "../scripts/ancient-wonders.js";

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

// The hooks, run the way the location sheet runs them.
const options = STANDARD.map((value) => ({ value, label: `${value} world` }));
addPlanetTypes({ subtype: "planet", options });
if (options.length !== STANDARD.length + PLANET_TYPES.length) errors.push("hook: planet types were not added");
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

if (errors.length) {
	console.error(`Planet data is invalid:\n  - ${errors.join("\n  - ")}`);
	process.exit(1);
}
console.log(`Planet data OK: ${PLANET_TYPES.length} planet types, extras for ${Object.keys(PLANET_EXTRAS).length} `
	+ "standard types");
