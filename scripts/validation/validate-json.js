import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ALLOWED_STATUSES,
  ALLOWED_METHODS,
  ALLOWED_AUTH,
  ALLOWED_FORMATS,
  ALLOWED_RESPONSE_FORMATS,
  ALLOWED_PRICING,
  ALLOWED_TYPES,
  APIS_DIR,
  WATCHLIST_DIR,
  META_PATH,
  readJson,
} from '../../lib/api-utils.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');

/** Categorías válidas: las claves de config/categories.json. Si el JSON no se puede leer, validateCategories reporta el error. */
let CATEGORY_KEYS = [];
try {
  CATEGORY_KEYS = Object.keys(readJson('config/categories.json'));
} catch {
  // config/categories.json se valida aparte
}

/** Contadores globales de problemas detectados en toda la ejecución. */
let errors = 0;
let warnings = 0;

/**
 * Registra un error (invalida el exit code).
 *
 * @param {string} path Ruta del campo dentro del JSON (ej. `apis[3].url`).
 * @param {string} msg Descripción del problema.
 */
function error(path, msg) {
  console.error(`  ❌ ${path}: ${msg}`);
  errors++;
}

/**
 * Registra una advertencia (no invalida el exit code).
 *
 * @param {string} path Ruta del campo dentro del JSON.
 * @param {string} msg Descripción del problema.
 */
function warn(path, msg) {
  console.warn(`  ⚠️  ${path}: ${msg}`);
  warnings++;
}

/**
 * Valida que un ID sea un string no vacío en kebab-case.
 *
 * @param {unknown} id Valor a validar.
 * @param {string} path Ruta del campo dentro del JSON.
 * @returns {boolean} `true` si el ID es válido.
 */
function validateId(id, path) {
  if (!id || typeof id !== 'string') {
    error(path, 'ID must be a non-empty string');
    return false;
  }
  if (!/^[a-z0-9-]+$/.test(id)) {
    error(path, 'ID must only contain lowercase letters, numbers, and hyphens');
    return false;
  }
  return true;
}

/**
 * Valida que un valor sea una URL http/https bien formada.
 *
 * @param {unknown} url Valor a validar.
 * @param {string} path Ruta del campo dentro del JSON.
 * @returns {boolean} `true` si la URL es válida.
 */
function validateUrl(url, path) {
  if (!url || typeof url !== 'string') {
    error(path, 'URL must be a non-empty string');
    return false;
  }
  try {
    const u = new URL(url);
    if (!['http:', 'https:'].includes(u.protocol)) {
      error(path, 'URL must use http or https protocol');
      return false;
    }
    return true;
  } catch {
    error(path, `Invalid URL: ${url}`);
    return false;
  }
}

/**
 * Valida un endpoint de la base de datos (estructura completa con status).
 *
 * @param {any} ep Objeto endpoint a validar.
 * @param {string} epPath Ruta del endpoint dentro del JSON.
 */
function validateEndpoint(ep, epPath) {
  if (!ep || typeof ep !== 'object') {
    error(epPath, 'Must be an object');
    return;
  }

  if (!validateId(ep.id, `${epPath}.id`)) return;

  if (!ep.name || typeof ep.name !== 'string') {
    error(`${epPath}.name`, 'Must be a non-empty string');
  }

  validateUrl(ep.url, `${epPath}.url`);

  if (!ALLOWED_METHODS.includes(ep.method)) {
    warn(`${epPath}.method`, `Unknown method "${ep.method}"`);
  }

  if (!ALLOWED_AUTH.includes(ep.auth)) {
    warn(`${epPath}.auth`, `Unknown auth type "${ep.auth}"`);
  }

  if (!ALLOWED_FORMATS.includes(ep.format)) {
    warn(`${epPath}.format`, `Unknown format "${ep.format}"`);
  }

  if (!ALLOWED_STATUSES.includes(ep.status)) {
    error(`${epPath}.status`, `Invalid status "${ep.status}"`);
  }

  if (ep.last_status_code !== undefined && ep.last_status_code !== null && typeof ep.last_status_code !== 'number') {
    error(`${epPath}.last_status_code`, 'Must be a number or null');
  }

  if (ep.last_response_format !== undefined && ep.last_response_format !== null) {
    if (!ALLOWED_RESPONSE_FORMATS.includes(ep.last_response_format)) {
      error(`${epPath}.last_response_format`, `Invalid response format "${ep.last_response_format}"`);
    }
  }

  if (ep.last_checked !== undefined && (typeof ep.last_checked !== 'string' || Number.isNaN(Date.parse(ep.last_checked)))) {
    error(`${epPath}.last_checked`, 'Must be an ISO date string');
  }

  if (ep.verified !== undefined) {
    warn(`${epPath}.verified`, 'Field "verified" is deprecated. Use last_status_code + last_response_format instead');
  }
}

/**
 * Valida los campos comunes de una API (usado por base de datos y watchlist).
 *
 * @param {any} api Objeto API a validar.
 * @param {string} apiPath Ruta de la API dentro del JSON.
 * @returns {boolean} `false` solo si el objeto es inválido como para seguir validando endpoints.
 */
function validateApiCommon(api, apiPath) {
  if (!api || typeof api !== 'object') {
    error(apiPath, 'Must be an object');
    return false;
  }

  if (!validateId(api.id, `${apiPath}.id`)) return false;

  if (!api.name || typeof api.name !== 'string') {
    error(`${apiPath}.name`, 'Must be a non-empty string');
  }

  validateUrl(api.url, `${apiPath}.url`);

  if (!CATEGORY_KEYS.includes(api.category)) {
    warn(`${apiPath}.category`, `Unknown category "${api.category}"`);
  }

  if (!api.description || typeof api.description !== 'string') {
    error(`${apiPath}.description`, 'Must be a non-empty string');
  }

  if (api.type !== undefined && !ALLOWED_TYPES.includes(api.type)) {
    error(`${apiPath}.type`, `Unknown type "${api.type}". Allowed: ${ALLOWED_TYPES.join(', ')}`);
  }

  return true;
}

/**
 * Carga las entradas de un directorio (una por archivo JSON), reportando
 * archivos ilegibles sin detener el resto de la validación.
 *
 * @param {string} dir Directorio relativo a la raíz.
 * @returns {{ filePath: string, entry: any }[]} Entradas con su ruta.
 */
function loadEntryFiles(dir) {
  const fullPath = join(ROOT, dir);
  if (!existsSync(fullPath)) {
    error(dir, 'Directory not found');
    return [];
  }

  const entries = [];
  for (const name of readdirSync(fullPath).filter((n) => n.endsWith('.json')).sort()) {
    const filePath = `${dir}/${name}`;
    try {
      entries.push({ filePath, entry: JSON.parse(readFileSync(join(fullPath, name), 'utf-8')) });
    } catch (e) {
      error(filePath, `Cannot parse: ${/** @type {Error} */(e).message}`);
    }
  }
  return entries;
}

/**
 * Valida la estructura de cada entrada en `data/apis/`:
 * campos comunes, endpoints y metadatos por endpoint.
 */
function validateDatabase() {
  console.log('\n📦 Validating data/apis/...\n');

  const files = loadEntryFiles(APIS_DIR);
  const ids = new Set();

  for (const { filePath, entry: api } of files) {
    const apiPath = filePath;

    if (!validateApiCommon(api, apiPath)) continue;

    if (basename(filePath, '.json') !== api.id) {
      error(filePath, `File name must match the entry ID "${api.id}"`);
    }

    if (ids.has(api.id)) error(`${apiPath}.id`, `Duplicate ID: ${api.id}`);
    ids.add(api.id);

    if (api.pricing !== undefined && !ALLOWED_PRICING.includes(api.pricing)) {
      warn(`${apiPath}.pricing`, `Unknown pricing type "${api.pricing}". Allowed: ${ALLOWED_PRICING.join(', ')}`);
    }

    if (api.pricing_url !== undefined) {
      validateUrl(api.pricing_url, `${apiPath}.pricing_url`);
    }

    if (!Array.isArray(api.endpoints)) {
      error(`${apiPath}.endpoints`, 'Must be an array');
      continue;
    }

    const epIds = new Set();

    for (let j = 0; j < api.endpoints.length; j++) {
      const ep = api.endpoints[j];
      const epPath = `${apiPath}.endpoints[${j}]`;

      if (ep && typeof ep === 'object' && typeof ep.id === 'string' && epIds.has(ep.id)) {
        error(`${epPath}.id`, `Duplicate endpoint ID within same API: ${ep.id}`);
      } else if (typeof ep?.id === 'string') {
        epIds.add(ep.id);
      }

      if (ep && typeof ep === 'object' && typeof ep.url === 'string') {
        if (api.openapi && ep.url === api.openapi) {
          error(`${epPath}.url`, 'Duplicates the API "openapi" field: an OpenAPI spec is documentation, not an endpoint');
        } else if (ep.url === api.url) {
          warn(`${epPath}.url`, 'Same URL as the API entry: list a specific data endpoint instead of the site page');
        }
      }

      validateEndpoint(ep, epPath);
    }

    if ((api.type || 'api') === 'api' && api.endpoints.length === 0) {
      warn(`${apiPath}.endpoints`, 'API entry without endpoints; consider moving it to data/watchlist/');
    }
  }
}

/**
 * Valida `data/watchlist/`: mismo esquema base que la base de datos pero
 * más permisivo (sin endpoints verificados, sin pricing ni status obligatorios,
 * y con campo `reason` requerido).
 */
function validateWatchlist() {
  console.log('\n📦 Validating data/watchlist/...\n');

  const files = loadEntryFiles(WATCHLIST_DIR);
  const ids = new Set();

  for (const { filePath, entry: api } of files) {
    const apiPath = filePath;

    if (!validateApiCommon(api, apiPath)) continue;

    if (basename(filePath, '.json') !== api.id) {
      error(filePath, `File name must match the entry ID "${api.id}"`);
    }

    if (ids.has(api.id)) error(`${apiPath}.id`, `Duplicate ID: ${api.id}`);
    ids.add(api.id);

    if (!api.reason || typeof api.reason !== 'string') {
      error(`${apiPath}.reason`, 'Watchlist entries must explain why they are not verified yet');
    }

    if (api.endpoints === undefined) continue;
    if (!Array.isArray(api.endpoints)) {
      error(`${apiPath}.endpoints`, 'Must be an array');
      continue;
    }

    for (let j = 0; j < api.endpoints.length; j++) {
      validateEndpoint(api.endpoints[j], `${apiPath}.endpoints[${j}]`);
    }
  }
}

/** Valida `data/meta.json` (metadatos globales de la base de datos). */
function validateMeta() {
  console.log('📦 Validating data/meta.json...\n');
  let data;
  try {
    data = JSON.parse(readFileSync(join(ROOT, META_PATH), 'utf-8'));
  } catch (e) {
    error(META_PATH, `Cannot parse: ${/** @type {Error} */(e).message}`);
    return;
  }

  if (!data.last_updated || typeof data.last_updated !== 'string') {
    error(`${META_PATH}.last_updated`, 'Must be a non-empty ISO date string');
  } else if (Number.isNaN(Date.parse(data.last_updated))) {
    error(`${META_PATH}.last_updated`, `Invalid date: ${data.last_updated}`);
  }
}

/**
 * Valida la estructura mínima de `config/categories.json`
 * (label, slugs y order por categoría).
 */
function validateCategories() {
  console.log('📦 Validating config/categories.json...\n');
  let data;
  try {
    data = JSON.parse(readFileSync(join(ROOT, 'config', 'categories.json'), 'utf-8'));
  } catch (e) {
    error('config/categories.json', `Cannot parse: ${/** @type {Error} */(e).message}`);
    return;
  }

  for (const [key, cat] of Object.entries(data)) {
    if (!cat.label) error(`categories.${key}.label`, 'Missing label');
    if (!Array.isArray(cat.slugs)) error(`categories.${key}.slugs`, 'Must be an array');
    if (typeof cat.order !== 'number') error(`categories.${key}.order`, 'Must be a number');
  }
}

/** Verifica que `config/regions.json` sea JSON parseable. */
function validateRegions() {
  console.log('📦 Validating config/regions.json...\n');
  try {
    JSON.parse(readFileSync(join(ROOT, 'config', 'regions.json'), 'utf-8'));
  } catch (e) {
    error('config/regions.json', `Cannot parse: ${/** @type {Error} */(e).message}`);
  }
}

// --- Entry point ---

validateMeta();
validateDatabase();
validateWatchlist();
validateCategories();
validateRegions();

console.log(`\n${errors > 0 ? `❌ ${errors} errors` : '✅ No errors'}${warnings > 0 ? `, ${warnings} warnings` : ''}\n`);
process.exit(errors > 0 ? 1 : 0);
