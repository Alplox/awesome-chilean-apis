import { APIS_DIR, WATCHLIST_DIR, readEntries } from '../../lib/api-utils.js';

/**
 * @typedef {Object} EndpointEntry
 * @property {string} id    Identificador único del endpoint dentro de su API.
 * @property {string} name  Nombre descriptivo del endpoint.
 * @property {string} url   URL del endpoint.
 */

/**
 * @typedef {Object} ApiEntry
 * @property {string}   id          Identificador único de la API.
 * @property {string}   name        Nombre oficial de la API.
 * @property {string}   url         URL principal (sitio o documentación).
 * @property {EndpointEntry[]} [endpoints] Endpoints asociados (opcional en watchlist).
 */

/**
 * @typedef {Object} SourceFile
 * @property {string}   file      Directorio relativo de las entradas JSON.
 * @property {ApiEntry[]} apis    Lista de APIs contenidas en el directorio.
 */

/**
 * @typedef {Object} Duplicate
 * @property {'id' | 'url' | 'endpoint-id' | 'endpoint-url'} type Tipo de duplicado detectado.
 * @property {string} message Descripción legible del problema.
 */

/**
 * @typedef {'all' | 'database' | 'watchlist'} ScanMode
 * Formas de seleccionar los archivos a revisar:
 * - `all`: revisa `data/apis` y `data/watchlist` (default).
 * - `database`: solo `data/apis`.
 * - `watchlist`: solo `data/watchlist`.
 */

/**
 * Tipos de duplicado que invalidan el chequeo.
 * Las URLs repetidas solo advierten salvo que se use `--strict`.
 */
const ERROR_TYPES = new Set(['id', 'endpoint-id']);

/**
 * Parsea los argumentos CLI del script.
 *
 * Modos (mutuamente excluyentes, por defecto `all`):
 * - `--db`: revisa solo `data/apis`.
 * - `--watchlist`: revisa solo `data/watchlist`.
 *
 * Extras:
 * - `--verbose`: muestra un resumen con el total de APIs y endpoints revisados.
 * - `--strict`: hace que las URLs repetidas también invaliden el chequeo.
 *
 * @param {string[]} args Argumentos crudos de `process.argv` (sin los 2 primeros).
 * @returns {{ mode: ScanMode, verbose: boolean, strict: boolean }} Opciones parseadas.
 */
function parseArgs(args) {
	/** @type {{ mode: ScanMode, verbose: boolean, strict: boolean }} */
	const options = { mode: 'all', verbose: false, strict: false };

	for (const arg of args) {
		if (arg === '--db' || arg === '--database') options.mode = 'database';
		else if (arg === '--watchlist') options.mode = 'watchlist';
		else if (arg === '--verbose' || arg === '-v') options.verbose = true;
		else if (arg === '--strict') options.strict = true;
	}

	return options;
}

/**
 * Normaliza una URL para comparación: minúsculas y sin barra final.
 *
 * @param {string} url URL a normalizar.
 * @returns {string} URL normalizada, o string vacío si es inválida.
 */
function normalizeUrl(url) {
	if (!url) return '';
	return url.replace(/\/$/, '').toLowerCase();
}

/**
 * Extrae la lista de APIs desde un directorio de entradas.
 *
 * @param {string} dir Directorio relativo (APIS_DIR o WATCHLIST_DIR).
 * @returns {SourceFile} Directorio leído con su lista de APIs.
 */
function loadSource(dir) {
	return { file: dir, apis: readEntries(dir) };
}

/**
 * Detecta IDs de API duplicados dentro de una lista.
 *
 * @param {SourceFile} source Archivo a revisar.
 * @returns {Duplicate[]} Duplicados encontrados (vacío si no hay).
 */
function findDuplicateIds(source) {
	/** @type {Duplicate[]} */
	const duplicates = [];
	/** @type {Map<string, string>} */
	const seen = new Map();

	for (const api of source.apis) {
		if (seen.has(api.id)) {
			duplicates.push({
				type: 'id',
				message: `❌ [${source.file}] Duplicate API ID "${api.id}" (first seen as "${seen.get(api.id)}")`,
			});
		} else {
			seen.set(api.id, api.id);
		}
	}

	return duplicates;
}

/**
 * Detecta URLs principales duplicadas (normalizadas) dentro de una lista.
 *
 * @param {SourceFile} source Archivo a revisar.
 * @returns {Duplicate[]} Duplicados encontrados (vacío si no hay).
 */
function findDuplicateUrls(source) {
	/** @type {Duplicate[]} */
	const duplicates = [];
	/** @type {Map<string, string>} */
	const urlToId = new Map();

	for (const api of source.apis) {
		const normalized = normalizeUrl(api.url);
		if (!normalized) continue;

		if (urlToId.has(normalized)) {
			duplicates.push({
				type: 'url',
				message: `⚠️  [${source.file}] Similar URLs: "${urlToId.get(normalized)}" and "${api.id}" both use ${api.url}`,
			});
		} else {
			urlToId.set(normalized, api.id);
		}
	}

	return duplicates;
}

/**
 * Detecta IDs de endpoint duplicados dentro de cada API.
 *
 * @param {SourceFile} source Archivo a revisar.
 * @returns {Duplicate[]} Duplicados encontrados (vacío si no hay).
 */
function findDuplicateEndpointIds(source) {
	/** @type {Duplicate[]} */
	const duplicates = [];

	for (const api of source.apis) {
		if (!Array.isArray(api.endpoints)) continue;

		/** @type {Set<string>} */
		const epIds = new Set();
		for (const ep of api.endpoints) {
			if (epIds.has(ep.id)) {
				duplicates.push({
					type: 'endpoint-id',
					message: `❌ [${source.file}] Duplicate endpoint ID "${ep.id}" in API "${api.id}"`,
				});
			} else {
				epIds.add(ep.id);
			}
		}
	}

	return duplicates;
}

/**
 * Detecta URLs de endpoint duplicadas dentro de una fuente
 * (repetidas entre APIs o entre endpoints de la misma API).
 *
 * @param {SourceFile} source Archivo a revisar.
 * @returns {Duplicate[]} Duplicados encontrados (vacío si no hay).
 */
function findDuplicateEndpointUrls(source) {
	/** @type {Duplicate[]} */
	const duplicates = [];
	/** @type {Map<string, string>} */
	const urlToOwner = new Map();

	for (const api of source.apis) {
		if (!Array.isArray(api.endpoints)) continue;
		for (const ep of api.endpoints) {
			const normalized = normalizeUrl(ep.url);
			if (!normalized) continue;
			const owner = `${api.id}/${ep.id}`;

			if (urlToOwner.has(normalized)) {
				duplicates.push({
					type: 'endpoint-url',
					message: `⚠️  [${source.file}] Duplicate endpoint URL: "${urlToOwner.get(normalized)}" and "${owner}" both use ${ep.url}`,
				});
			} else {
				urlToOwner.set(normalized, owner);
			}
		}
	}

	return duplicates;
}

/**
 * Compara dos archivos entre sí y reporta colisiones cruzadas:
 * IDs de API compartidos, URLs principales similares y URLs de endpoint repetidas.
 *
 * Solo tiene sentido cuando se escanean ambos archivos a la vez.
 *
 * @param {SourceFile} database Fuente `data/apis`.
 * @param {SourceFile} watchlist Fuente `data/watchlist`.
 * @returns {Duplicate[]} Colisiones cruzadas encontradas (vacío si no hay).
 */
function findCrossSourceDuplicates(database, watchlist) {
	/** @type {Duplicate[]} */
	const duplicates = [];

	/** @type {Map<string, string>} */
	const dbUrls = new Map();
	/** @type {Set<string>} */
	const dbIds = new Set();
	/** @type {Map<string, string>} */
	const dbEndpointUrls = new Map();
	for (const api of database.apis) {
		dbIds.add(api.id);
		const normalized = normalizeUrl(api.url);
		if (normalized) dbUrls.set(normalized, api.id);
		if (!Array.isArray(api.endpoints)) continue;
		for (const ep of api.endpoints) {
			const epNormalized = normalizeUrl(ep.url);
			if (epNormalized) dbEndpointUrls.set(epNormalized, `${api.id}/${ep.id}`);
		}
	}

	for (const api of watchlist.apis) {
		if (dbIds.has(api.id)) {
			duplicates.push({
				type: 'id',
				message: `❌ [cross] API ID "${api.id}" exists in both ${database.file} and ${watchlist.file}`,
			});
		}

		const normalized = normalizeUrl(api.url);
		if (normalized && dbUrls.has(normalized)) {
			duplicates.push({
				type: 'url',
				message: `⚠️  [cross] Similar URLs: "${api.id}" (${watchlist.file}) and "${dbUrls.get(normalized)}" (${database.file}) both use ${api.url}`,
			});
		}

		if (!Array.isArray(api.endpoints)) continue;
		for (const ep of api.endpoints) {
			const epNormalized = normalizeUrl(ep.url);
			if (!epNormalized || !dbEndpointUrls.has(epNormalized)) continue;
			duplicates.push({
				type: 'endpoint-url',
				message: `⚠️  [cross] Duplicate endpoint URL: "${dbEndpointUrls.get(epNormalized)}" (${database.file}) and "${api.id}/${ep.id}" (${watchlist.file}) both use ${ep.url}`,
			});
		}
	}

	return duplicates;
}

/**
 * Ejecuta todas las verificaciones sobre las fuentes seleccionadas
 * e imprime los resultados por consola.
 *
 * @param {ScanMode} mode Qué archivos revisar.
 * @param {boolean} verbose Si se imprime resumen con totales.
 * @param {boolean} [strict=false] Si las advertencias de URL también invalidan el chequeo.
 * @returns {boolean} `true` si hay duplicados que invalidan el chequeo.
 */
function run(mode, verbose, strict = false) {
	const sources = [];

	if (mode === 'all' || mode === 'database') sources.push(loadSource(APIS_DIR));
	if (mode === 'all' || mode === 'watchlist') sources.push(loadSource(WATCHLIST_DIR));

	/** @type {Duplicate[]} */
	const allDuplicates = [];

	for (const source of sources) {
		allDuplicates.push(...findDuplicateIds(source));
		allDuplicates.push(...findDuplicateUrls(source));
		allDuplicates.push(...findDuplicateEndpointIds(source));
		allDuplicates.push(...findDuplicateEndpointUrls(source));
	}

	if (sources.length === 2) {
		allDuplicates.push(...findCrossSourceDuplicates(sources[0], sources[1]));
	}

	for (const dup of allDuplicates) {
		console.log(dup.message);
	}

	const errors = allDuplicates.filter((d) => ERROR_TYPES.has(d.type));
	const warnings = allDuplicates.filter((d) => !ERROR_TYPES.has(d.type));

	if (allDuplicates.length === 0) {
		console.log(`✅ No duplicates found (${sources.map((s) => s.file).join(' + ')}).`);
	} else if (errors.length === 0 && warnings.length > 0) {
		console.log(`\n⚠️  ${warnings.length} warning(s) de URLs repetidas; no invalidan el chequeo (usa --strict para que fallen).`);
	}

	if (verbose) {
		console.log('\n📊 Summary:');
		let totalEndpoints = 0;
		for (const source of sources) {
			const eps = source.apis.reduce((sum, api) => sum + (Array.isArray(api.endpoints) ? api.endpoints.length : 0), 0);
			totalEndpoints += eps;
			console.log(`   ${source.file}: ${source.apis.length} APIs, ${eps} endpoints`);
		}
		console.log(`   Total: ${totalEndpoints} endpoints`);
	}

	return strict ? allDuplicates.length > 0 : errors.length > 0;
}

// --- Entry point ---

const { mode, verbose, strict } = parseArgs(process.argv.slice(2));
const found = run(mode, verbose, strict);

process.exit(found ? 1 : 0);
