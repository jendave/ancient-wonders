/**
 * Adds the Ancient Wonders planet types and oracles to the foundry-ironsworn location sheet.
 *
 * Uses three hooks the Ironsworn system calls while it builds the sheet:
 *   - ironswornLocationKlassOptions: the planet type list
 *   - ironswornLocationOracles:      the oracle buttons for the selected type
 *   - ironswornLocationKlassTable:   the table rolled by "random planet type" and First Look
 * With a system version that doesn't call these hooks, nothing happens.
 */
import { PLANET_EXTRAS, PLANET_TYPES, PLANETARY_CLASS_TABLE } from "./planets.js";

const ORACLE_PACK = "Compendium.ancient-wonders.ancientwondersoracles.RollTable";

/**
 * The UUID of a table in the Ancient Wonders Oracles compendium
 * @param {string} id The table id
 * @returns {string}
 */
export function tableUuid(id) {
	return `${ORACLE_PACK}.${id}`;
}

/**
 * The Starforged planet token for an image name
 * @param {string} image The image name, e.g. "Ice"
 * @returns {string}
 */
export function planetImage(image) {
	return `systems/foundry-ironsworn/assets/planets/Starforged-Planet-Token-${image}-01.webp`;
}

/**
 * Convert a button from planets.js into the system's oracle button
 * @param {object} button   The button ({ title, table | regions, firstLook?, qty? })
 * @param {string} region   The sheet's region (terminus, outlands, expanse)
 * @returns {object}        { title, dsid, uuid, qty?, fl, requiresKlass }
 */
export function toOracleSpec(button, region) {
	const id = button.regions ? button.regions[region] ?? button.regions.terminus : button.table;
	const uuid = tableUuid(id);
	return {
		title: button.title,
		// The sheet uses dsid as the button's key; the uuid is what gets rolled.
		dsid: uuid,
		uuid,
		...(button.qty ? { qty: button.qty } : {}),
		fl: Boolean(button.firstLook),
		requiresKlass: true
	};
}

/**
 * Add the Ancient Wonders planet types to the planet type list, sorted by name
 * @param {object} data
 * @param {string} data.subtype     The location subtype
 * @param {object[]} data.options   The type options; changed in place
 */
export function addPlanetTypes({ subtype, options }) {
	if (subtype !== "planet") return;
	for (const type of PLANET_TYPES) {
		if (options.some((o) => o.value === type.value)) continue;
		options.push({
			value: type.value,
			label: type.label,
			img: planetImage(type.image),
			...(type.names ? { nameTable: tableUuid(type.names) } : {})
		});
	}
	options.sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Show the oracles of an Ancient Wonders planet type, or add the extra Ancient Wonders oracles to a standard type
 * The system's rows that don't depend on the planet type (peril and opportunity) are kept.
 * @param {object} data
 * @param {string} data.subtype       The location subtype
 * @param {string|null} data.klass    The planet type
 * @param {string} data.region        The sheet's region
 * @param {object[][]} data.oracles   Rows of oracle buttons; changed in place
 */
export function addPlanetOracles({ subtype, klass, region, oracles }) {
	if (subtype !== "planet") return;
	const toRows = (rows) => rows.map((row) => row.map((button) => toOracleSpec(button, region)));
	const typeSpecific = (row) => row.some((oracle) => oracle.requiresKlass);

	const type = PLANET_TYPES.find((t) => t.value === klass);
	if (type) {
		const generic = oracles.filter((row) => !typeSpecific(row));
		oracles.splice(0, oracles.length, ...toRows(type.oracles), ...generic);
		return;
	}

	const extras = PLANET_EXTRAS[klass];
	if (!extras) return;
	const firstGeneric = oracles.findIndex((row) => !typeSpecific(row));
	oracles.splice(firstGeneric < 0 ? oracles.length : firstGeneric, 0, ...toRows(extras));
}

/**
 * Roll the Ancient Wonders Planetary Class table, which includes the new types, for random planet types
 * @param {object} data
 * @param {string} data.subtype The location subtype
 * @param {string} data.table   The table to roll; changed in place
 */
export function usePlanetaryClassTable(data) {
	if (data.subtype === "planet") data.table = tableUuid(PLANETARY_CLASS_TABLE);
}

// The game (and its system) only exist once Foundry starts, after module scripts are loaded, so check in "init".
// On other systems nothing is registered; on older Ironsworn versions the hooks are never called. Either way the
// module stays silent.
if (globalThis.Hooks) {
	Hooks.once("init", () => {
		if (game.system?.id !== "foundry-ironsworn") return;
		Hooks.on("ironswornLocationKlassOptions", addPlanetTypes);
		Hooks.on("ironswornLocationOracles", addPlanetOracles);
		Hooks.on("ironswornLocationKlassTable", usePlanetaryClassTable);
	});
}
