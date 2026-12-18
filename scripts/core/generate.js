import { writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ALLOWED_STATUSES,
  ALLOWED_METHODS,
  ALLOWED_AUTH,
  ALLOWED_FORMATS,
  ALLOWED_PRICING,
  ALLOWED_TYPES,
  APIS_DIR,
  WATCHLIST_DIR,
  META_PATH,
  readJson,
  readEntries,
} from '../../lib/api-utils.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');

/**
 * Escribe un archivo de texto relativo a la raíz del proyecto.
 *
 * @param {string} path Ruta relativa.
 * @param {string} content Contenido completo del archivo.
 */
function writeFile(path, content) {
  writeFileSync(join(ROOT, path), content, 'utf-8');
}

/**
 * Formatea una lista de valores permitidos como código inline.
 *
 * @param {string[]} values Valores permitidos de un campo.
 * @returns {string} Lista tipo `` `GET`, `POST`, ... ``.
 */
function formatAllowed(values) {
  return values.map((v) => `\`${v}\``).join(', ');
}

/**
 * Calcula estadísticas agregadas del directorio para el snapshot.
 *
 * @param {{ apis: any[] }} database Base de datos completa.
 * @returns {{ totalApis: number, typeCounts: { api: number, dataset: number, portal: number }, totalEndpoints: number, activeEndpoints: number, brokenEndpoints: number, offlineEndpoints: number, byCategory: Map<string, { apis: number, others: number, endpoints: number, active: number }> }}
 *   Totales globales y desglose por categoría.
 */
function computeStats(database) {
  /** @type {Map<string, { apis: number, others: number, endpoints: number, active: number }>} */
  const byCategory = new Map();
  const typeCounts = { api: 0, dataset: 0, portal: 0 };
  let activeEndpoints = 0;
  let brokenEndpoints = 0;
  let offlineEndpoints = 0;

  for (const api of database.apis) {
    const type = normalizeType(api);
    typeCounts[type]++;
    const entry = byCategory.get(api.category) || { apis: 0, others: 0, endpoints: 0, active: 0 };
    if (type === 'api') entry.apis++;
    else entry.others++;
    for (const ep of api.endpoints) {
      entry.endpoints++;
      if (ep.status === 'active') {
        entry.active++;
        activeEndpoints++;
      } else if (ep.status === 'broken') {
        brokenEndpoints++;
      } else if (ep.status === 'offline') {
        offlineEndpoints++;
      }
    }
    byCategory.set(api.category, entry);
  }

  return {
    totalApis: typeCounts.api,
    typeCounts,
    totalEndpoints: database.apis.reduce((s, a) => s + a.endpoints.length, 0),
    activeEndpoints,
    brokenEndpoints,
    offlineEndpoints,
    byCategory,
  };
}

/**
 * Formatea un resumen legible de entradas por tipo, omitiendo los tipos vacíos.
 *
 * @param {{ api: number, dataset: number, portal: number }} typeCounts Conteo por tipo.
 * @returns {string} Resumen tipo ``24 APIs · 2 datasets · 5 portales``.
 */
function formatTypeSummary(typeCounts) {
  const parts = [`${typeCounts.api} ${typeCounts.api === 1 ? 'API' : 'APIs'}`];
  if (typeCounts.dataset) parts.push(`${typeCounts.dataset} ${typeCounts.dataset === 1 ? 'dataset' : 'datasets'}`);
  if (typeCounts.portal) parts.push(`${typeCounts.portal} ${typeCounts.portal === 1 ? 'portal' : 'portales'}`);
  return parts.join(' · ');
}

/** Descripción semántica de cada estado posible de un endpoint. */
const STATUS_DESCRIPTIONS = {
  active: 'Responde correctamente (2xx; también 401/403/redirect: el servicio existe y exige credenciales o redirige)',
  stale: 'Sin verificación hace más de 90 días (STALE_THRESHOLD_DAYS)',
  broken: 'Responde con error (404/410/5xx)',
  offline: 'Host inaccesible: DNS no resuelve o conexión rechazada',
  endpoint_empty: 'Responde 2xx pero sin contenido',
};

/**
 * Metadatos de presentación por forma de acceso (`type`).
 * Separa el eje "cómo se accede" del eje temático (`category`).
 */
const ENTRY_TYPES = {
  api: {
    label: 'APIs pendientes de endpoint',
    short: 'APIs',
    emoji: '🔌',
    order: 1,
    color: 'lightgrey',
    description: 'APIs reales o anunciadas sin endpoint público verificable: requieren credenciales o convenio, o su host está caído.',
  },
  dataset: {
    label: 'Datasets descargables',
    short: 'datasets',
    emoji: '📦',
    order: 2,
    color: 'teal',
    description: 'Sitios que publican datos como archivos descargables (CSV, XLSX, ZIP) sin una API REST documentada.',
  },
  portal: {
    label: 'Portales de datos',
    short: 'portales',
    emoji: '🗂️',
    order: 3,
    color: 'purple',
    description: 'Catálogos o portales HTML con información y datos, pero sin un endpoint de API verificable.',
  },
};

/**
 * Normaliza el `type` de una entrada, usando `api` como valor por defecto.
 *
 * @param {any} entry Entrada de la base de datos o del watchlist.
 * @returns {'api'|'dataset'|'portal'} Tipo normalizado.
 */
function normalizeType(entry) {
  return entry && ENTRY_TYPES[entry.type] ? entry.type : 'api';
}

/**
 * Regenera AGENTS.md con la estructura actual del repositorio,
 * el flujo de datos, los scripts disponibles, el formato de entrada
 * (base de datos y watchlist), valores permitidos, significado de estados,
 * categorías inline y snapshot de estadísticas.
 *
 * @param {string} tree Árbol de directorios pre-renderizado (ver {@link buildTree}).
 * @param {{ apis: any[] }} database Base de datos completa.
 * @param {Record<string, { label: string, description: string, order: number }>} categories Categorías definidas.
 */
function updateAgentsMd(tree, database, categories) {
  const stats = computeStats(database);

  const categoriesOrdered = Object.entries(categories).sort((a, b) => a[1].order - b[1].order);

  const lines = [
    '# AGENTS.md — awesome-chilean-apis',
    '',
    '> **Auto-evolutivo**: Este archivo se actualiza automáticamente al ejecutar `pnpm generate`. Si agregas/quitas archivos o cambias la estructura, vuelve a generar.',
    '',
    '## 📋 Descripción del proyecto',
    '',
    'Directorio curado de APIs chilenas públicas y privadas, con endpoints verificados, health checks automáticos y documentación centralizada.',
    '',
    `**Snapshot actual:** ${formatTypeSummary(stats.typeCounts)} · ${stats.totalEndpoints} endpoints · ${stats.activeEndpoints} activos ✅ · ${stats.brokenEndpoints} rotos ❌ · ${stats.offlineEndpoints} offline 📡`,
    '',
    '## 📁 Estructura del repositorio',
    '',
    '```',
    tree,
    '```',
    '',
    '## 🔄 Flujo de datos',
    '',
    '```',
    'humano/PR edita data/apis/<id>.json o data/watchlist/<id>.json',
    '        │',
    '        ▼',
    'pnpm validate:json ──► valida estructura de todos los JSON',
    '        │',
    '        ▼',
    'pnpm validate ───────► health checks HTTP; actualiza status/last_checked en data/apis/',
    '        │',
    '        ▼',
    'pnpm generate ───────► regenera README.md, listados, watchlist.md y este archivo (AGENTS.md)',
    '```',
    '',
    '- El CI (`.github/workflows/validate.yml`) ejecuta `validate:json` + `generate` y falla si hay cambios sin regenerar.',
    '- Los estados de endpoints solo los escribe `scripts/core/validate_apis.js`; no editarlos a mano.',
    '',
    '## 🚀 Scripts disponibles',
    '',
    '| Comando | Descripción |',
    '|---------|-------------|',
    '| `pnpm generate` | Regenera README.md, los listados por categoría en `dist/readme/categories/`, el listado del watchlist en `dist/readme/watchlist.md` y AGENTS.md desde `data/apis/` + `data/watchlist/` + `config/categories.json` |',
    '| `pnpm validate` | Health checks de los endpoints; con `--update` persiste resultados en la DB |',
    '| `pnpm validate:json` | Valida estructura de database + watchlist + categorías + regiones. Exit 1 si hay errores |',
    '| `pnpm find:duplicates` | Detecta IDs/URLs duplicados en database y watchlist (y cruces entre ambos). Exit 1 si encuentra |',
    '| `pnpm lint` | ESLint |',
    '| `pnpm check` | `validate:json` + `find:duplicates` + `generate` (los documentos generados se commitean en main) |',
    '',
    '### Flags de `pnpm validate`',
    '',
    '```',
    '--id=<id>         valida una sola API por su ID',
    '--url=<u>         valida una URL suelta (no toca la base de datos)',
    '--status=<s>      filtra por estado del endpoint (active, broken, ...)',
    '--type=<t>        filtra por tipo de entrada (api, dataset, portal)',
    '--limit=<n>       valida solo las primeras N APIs',
    '--missing-date    solo endpoints sin last_checked',
    '--update          escribe los resultados en data/apis/',
    '```',
    '',
    '## 📝 Cómo agregar una entrada (data/apis)',
    '',
    '1. Crea `data/apis/<id>.json` con una sola entrada (el nombre del archivo debe coincidir con su `id`)',
    '2. Ejecuta `pnpm validate:json` para verificar la estructura',
    '3. Ejecuta `pnpm generate` para regenerar README',
    '',
    'Usa esta vía cuando la entrada tenga **algo consumible verificado**: una API con al menos un endpoint que responda o exija credenciales, o un dataset/portal con sitio público (aunque no tenga endpoint de API).',
    'Si no hay nada comprobable, usa el watchlist (ver sección siguiente).',
    '',
    '### Formato de entrada en data/apis/<id>.json',
    '',
    '```json',
    JSON.stringify({
      id: 'nombre-api',
      name: 'Nombre Oficial',
      url: 'https://sitio.oficial.cl',
      openapi: 'https://ejemplo.cl/api/openapi.yaml',
      category: 'government',
      pricing: 'free',
      pricing_url: 'https://ejemplo.cl/pricing',
      description: 'Descripción objetiva de la API',
      endpoints: [
        {
          id: 'nombre-api-endpoint',
          name: 'Nombre del Endpoint',
          url: 'https://api.ejemplo.cl/v1/recurso',
          method: 'GET',
          auth: 'none',
          format: 'JSON',
          description: 'Descripción del endpoint',
          status: 'active',
        },
      ],
    }, null, 2),
    '```',
    '',
    '**Valores permitidos por campo:**',
    '',
    '| Campo | Valores válidos |',
    '|-------|-----------------|',
    `| \`method\` | ${formatAllowed(ALLOWED_METHODS)} |`,
    `| \`auth\` | ${formatAllowed(ALLOWED_AUTH)} |`,
    `| \`format\` | ${formatAllowed(ALLOWED_FORMATS)} |`,
    `| \`pricing\` | ${formatAllowed(ALLOWED_PRICING)} |`,
    `| \`status\` | ${formatAllowed(ALLOWED_STATUSES)} |`,
    `| \`type\` | ${formatAllowed(ALLOWED_TYPES)} (opcional, default \`api\`) |`,
    '',
    '**Significado de cada estado (`status`):**',
    '',
    '| Estado | Significado |',
    '|--------|-------------|',
    ...Object.entries(STATUS_DESCRIPTIONS).map(([k, v]) => `| \`${k}\` | ${v} |`),
    '',
    '> Los IDs (`id` de API y de endpoint) deben ser únicos y en kebab-case.',
    '',
    '## 🗂️ Cómo proponer una entrada (watchlist)',
    '',
    'Usa `data/watchlist/` cuando el recurso **no tenga nada consumible verificado**: endpoints caídos,',
    'acceso solo por registro/correo/convenio, documentación sin servicio, etc. Los datasets y portales',
    'con sitio público viven en `data/apis/` con su `type`, aunque no tengan endpoint de API.',
    'El watchlist se publica en `dist/readme/watchlist.md` agrupado por `type`.',
    '',
    '### Formato de entrada en data/watchlist/<id>.json',
    '',
    '```json',
    JSON.stringify({
      id: 'nombre-candidato',
      name: 'Nombre Oficial',
      url: 'https://sitio.oficial.cl/documentacion',
      category: 'government',
      description: 'Qué datos ofrecería la API',
      reason: 'Por qué aún no está en la base de datos (sin endpoint verificado, caído, etc.)',
      endpoints: [],
    }, null, 2),
    '```',
    '',
    '- El campo `reason` es **obligatorio** y debe explicar qué falta para promocionarla.',
    '- El campo opcional `type` distingue la forma de acceso: `api` (default), `dataset` (archivos descargables) o `portal` (catálogo HTML). No reemplaza a `category`, que sigue siendo el eje temático.',
    '- Cuando exista un endpoint verificado, mueve el archivo con `git mv data/watchlist/<id>.json data/apis/<id>.json`.',
    '- `pnpm find:duplicates` detecta entradas presentes en ambos directorios a la vez.',
    '',
    '## 🏷️ Categorías disponibles',
    '',
    '| Categoría | Clave (`category`) | APIs |',
    '|-----------|--------------------|------|',
    ...categoriesOrdered.map(([key, cat]) => {
      const count = stats.byCategory.get(key)?.apis || 0;
      return `| ${cat.label} | \`${key}\` | ${count} |`;
    }),
    '',
    '## 🌐 Regiones disponibles',
    '',
    '`config/regions.json` contiene el mapa de regiones de Chile (datos de referencia para futuras funciones de filtrado geográfico; actualmente ningún script lo consume).',
    '',
  ];
  writeFile('AGENTS.md', lines.join('\n'));
}

/** Nombres de archivo/directorio que no deben aparecer en el árbol de AGENTS.md. */
const HIDDEN_ENTRIES = new Set(['node_modules', 'pnpm-lock.yaml', '.git', '.gitattributes', '.gitignore', '.markdownlint.jsonc']);

/** Directorios cuyos contenidos se resumen (una entrada por archivo sería un árbol enorme). */
const COLLAPSED_DIRS = new Set([join(ROOT, APIS_DIR), join(ROOT, WATCHLIST_DIR)]);

/**
 * Construye recursivamente el árbol de directorios del repo
 * en formato ASCII (estilo `tree`), excluyendo artefactos locales.
 *
 * @param {string} dir Directorio a recorrer.
 * @param {string} [prefix=''] Prefijo de indentación para llamadas recursivas.
 * @returns {string} Árbol renderizado como texto multilínea.
 */
function buildTree(dir, prefix = '') {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    return a.name.localeCompare(b.name);
  });

  let result = '';
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const isLast = i === entries.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const fullPath = join(dir, entry.name);

    if (HIDDEN_ENTRIES.has(entry.name)) {
      continue;
    }

    if (entry.isDirectory() && COLLAPSED_DIRS.has(fullPath)) {
      const count = readdirSync(fullPath).filter((n) => n.endsWith('.json')).length;
      result += `${prefix}${connector}${entry.name}  ← ${count} entradas (una por archivo)\n`;
      continue;
    }

    const description = getDescription(entry.name);

    result += prefix + connector + entry.name + description + '\n';

    if (entry.isDirectory()) {
      const extPrefix = prefix + (isLast ? '    ' : '│   ');
      result += buildTree(fullPath, extPrefix);
    }
  }
  return result;
}

/**
 * Devuelve la anotación descriptiva de un archivo conocido,
 * o string vacío para archivos sin descripción.
 *
 * @param {string} name Nombre del archivo o directorio.
 * @returns {string} Descripción con prefijo `'  ← ...'`, o vacío.
 */
function getDescription(name) {
  const descs = {
    data: '  ← Fuente de datos (una entrada por archivo)',
    'meta.json': '  ← Metadatos globales (last_updated)',
    'categories.json': '  ← Definición de categorías con slugs',
    'regions.json': '  ← Regiones de Chile',
    config: '  ← Configuración y datos de referencia',
    'cities.json': '  ← Ciudades por región',
    'AGENTS.md': '  ← Este archivo (auto-generado)',
    'README.md': '  ← Generado por scripts/core/generate.js',
    dist: '  ← Artefactos generados (no editar a mano)',
    readme: '  ← Documentación extendida del README',
    categories: '  ← Listados completos por categoría',
    'CONTRIBUTING.md': '  ← Guía de contribución',
    'CODE_OF_CONDUCT.md': '  ← Código de conducta',
    'generate.js': '  ← Genera README, listados y watchlist; actualiza AGENTS.md',
    'watchlist.md': '  ← Entradas sin endpoint verificado (generado)',
    'validate_apis.js': '  ← Health checks de endpoints',
    'validate-json.js': '  ← Valida estructura JSON (CI)',
    'find-duplicates.js': '  ← Detecta IDs/URLs duplicados',
    'package.json': '  ← Dependencias y scripts',
    'eslint.config.js': '  ← Configuración ESLint',
    'validate.yml': '  ← CI: valida JSON + health checks',
    'scripts-readme.md': '  ← Documentación de los scripts',
    'api-validator.js': '  ← Validación de endpoints REST',
    'network-utils.js': '  ← Utilidades de red',
    'cli-args.js': '  ← Parseo de args CLI',
    'rate-limiter.js': '  ← Control de concurrencia',
    'api-utils.js': '  ← Utilidades compartidas',
    'prompter.js': '  ← Prompts interactivos',
  };

  return descs[name] || '';
}

/** Umbral de advertencia por documento Markdown (GitHub trunca archivos muy grandes). */
const WARN_DOC_BYTES = 250 * 1024;
/** Límite duro conservador por documento Markdown, por debajo del corte de GitHub. */
const MAX_DOC_BYTES = 500 * 1024;

/**
 * Escribe un documento Markdown verificando su tamaño para no superar
 * el límite con que GitHub trunca el renderizado de READMEs.
 *
 * @param {string} path Ruta relativa a la raíz del proyecto.
 * @param {string} content Contenido completo del documento.
 * @returns {number} Tamaño escrito en bytes.
 */
function writeDoc(path, content) {
  const bytes = Buffer.byteLength(content, 'utf-8');
  if (bytes > MAX_DOC_BYTES) {
    throw new Error(
      `${path} pesa ${(bytes / 1024).toFixed(1)} KB y supera el límite seguro de ${MAX_DOC_BYTES / 1024} KB; GitHub puede truncar su renderizado. Divídelo en archivos más pequeños.`
    );
  }
  if (bytes > WARN_DOC_BYTES) {
    console.warn(`⚠️  ${path} pesa ${(bytes / 1024).toFixed(1)} KB; se acerca al límite de renderizado de GitHub`);
  }
  writeFile(path, content);
  return bytes;
}

/**
 * Renderiza las líneas Markdown de un listado de endpoints con su estado.
 *
 * @param {any[]} endpoints Endpoints a renderizar.
 * @param {string} [indent='    '] Sangría inicial de cada línea.
 * @returns {string[]} Líneas Markdown.
 */
function renderEndpointLines(endpoints, indent = '    ') {
  const lines = [];
  for (const ep of endpoints) {
    const statusIcon = ep.status === 'active' ? '✅' : ep.status === 'stale' ? '⚠️' : '❌';
    const authTag = ep.auth && ep.auth !== 'none' ? ' 🔑' : '';
    const codeTag = ep.last_status_code !== null && ep.last_status_code !== undefined ? ` \`${ep.last_status_code}\`` : '';
    const formatTag = ep.last_response_format && ep.last_response_format !== 'null' ? ` \`${ep.last_response_format}\`` : '';
    const epDesc = ep.description ? ` — ${ep.description}` : '';
    lines.push(`${indent}- ${statusIcon}${authTag}${codeTag}${formatTag} \`${ep.method}\` [\`${ep.url}\`](${ep.url})${epDesc}`);
  }
  return lines;
}

/**
 * Renderiza el bloque Markdown de una API (badges, enlaces, descripción y endpoints).
 *
 * @param {any} api Entrada de API de la base de datos.
 * @returns {string[]} Líneas Markdown de la API.
 */
function renderApiEntry(api) {
  const lines = [];
  const apiActiveEndpoints = api.endpoints.filter((e) => e.status === 'active').length;
  const badges = [];

  if (apiActiveEndpoints > 0) {
    badges.push(`![Active](${`https://img.shields.io/badge/${apiActiveEndpoints}_endpoints-active-brightgreen`})`);
  }

  const type = normalizeType(api);
  if (type !== 'api') {
    const meta = ENTRY_TYPES[type];
    badges.push(`![${type}](https://img.shields.io/badge/${type}-${meta.color})`);
  }

  if (api.pricing && api.pricing !== 'free') {
    const pricingColors = { paid: 'red', freemium: 'orange' };
    const color = pricingColors[api.pricing] || 'lightgrey';
    const pricingBadge = `![${api.pricing}](${`https://img.shields.io/badge/${api.pricing}-${color}`})`;
    if (api.pricing_url) {
      badges.push(`[${pricingBadge}](${api.pricing_url})`);
    } else {
      badges.push(pricingBadge);
    }
  }

  lines.push(`- **${api.name}** ${badges.join(' ')}`.trimEnd());
  lines.push(`  - 🌐 [${api.url}](${api.url})`);
  if (api.openapi) {
    lines.push(`  - 📜 [OpenAPI Spec](${api.openapi})`);
  }
  lines.push(`  - 📝 ${api.description}`);

  if (api.endpoints.length === 0) {
    if (type === 'dataset') lines.push('  - 📥 Datos descargables desde el sitio (sin endpoint de API)');
    else if (type === 'portal') lines.push('  - 🗂️ Catálogo web con datos (sin endpoint de API)');
  } else {
    lines.push('  - **Endpoints:**');
    lines.push(...renderEndpointLines(api.endpoints));
  }

  return lines;
}

/**
 * Renderiza el documento Markdown del watchlist (entradas sin endpoint verificado),
 * agrupadas por forma de acceso (`type`) para no confundir APIs caídas con datasets
 * o portales que sí ofrecen datos.
 *
 * @param {any[]} watchlist Entradas del watchlist.
 * @param {Record<string, { label: string }>} categories Categorías definidas.
 * @returns {string} Documento Markdown terminado en salto de línea.
 */
function renderWatchlistDoc(watchlist, categories) {
  /** @type {Map<string, any[]>} */
  const grouped = new Map();
  for (const entry of watchlist) {
    const type = normalizeType(entry);
    if (!grouped.has(type)) grouped.set(type, []);
    grouped.get(type).push(entry);
  }

  const typesOrdered = Object.entries(ENTRY_TYPES).sort((a, b) => a[1].order - b[1].order);
  const lines = [];

  lines.push('<a id="watchlist"></a>');
  lines.push('');
  lines.push(`# 🗂️ Sin endpoint verificado (${watchlist.length} entradas)`);
  lines.push('');
  lines.push('[⬅ Volver al índice](../../../README.md)');
  lines.push('');
  lines.push('Sitios y servicios **útiles** que todavía no cumplen el estándar de la base de datos: no tienen un endpoint de API público y verificable. Se listan para no perderlos de vista; cuando aparezca uno se promueven a `data/apis/`.');
  lines.push('');
  lines.push(typesOrdered
    .filter(([type]) => grouped.has(type))
    .map(([type, meta]) => `${meta.emoji} ${grouped.get(type).length} ${meta.short}`)
    .join(' · '));
  lines.push('');

  for (const [type, meta] of typesOrdered) {
    const entries = grouped.get(type);
    if (!entries || entries.length === 0) continue;
    lines.push(`## ${meta.emoji} ${meta.label} (${entries.length})`);
    lines.push('');
    lines.push(meta.description);
    lines.push('');
    for (const entry of entries) {
      const cat = categories[entry.category];
      lines.push(`- **${entry.name}**${cat ? ` · ${cat.label}` : ''}`);
      lines.push(`  - 🌐 [${entry.url}](${entry.url})`);
      lines.push(`  - 📝 ${entry.description}`);
      lines.push(`  - ⏳ ${entry.reason}`);
      if (Array.isArray(entry.endpoints) && entry.endpoints.length > 0) {
        lines.push('  - **Endpoints conocidos:**');
        lines.push(...renderEndpointLines(entry.endpoints));
      }
    }
    lines.push('');
  }

  lines.push('[⬆ Volver al índice](../../../README.md)');
  return lines.join('\n') + '\n';
}

/**
 * Renderiza el documento Markdown completo de una categoría.
 *
 * @param {string} key Clave de la categoría.
 * @param {{ label: string, description: string }} cat Metadatos de la categoría.
 * @param {any[]} apiList APIs de la categoría.
 * @returns {string} Documento Markdown terminado en salto de línea.
 */
function renderCategoryDoc(key, cat, apiList) {
  const endpointCount = apiList.reduce((sum, api) => sum + api.endpoints.length, 0);
  const typeCounts = { api: 0, dataset: 0, portal: 0 };
  for (const api of apiList) typeCounts[normalizeType(api)]++;
  const ordered = [
    ...apiList.filter((api) => normalizeType(api) === 'api'),
    ...apiList.filter((api) => normalizeType(api) !== 'api'),
  ];
  const lines = [];

  lines.push(`<a id="cat-${key}"></a>`);
  lines.push('');
  lines.push(`# ${cat.label} (${formatTypeSummary(typeCounts)} · ${endpointCount} ${endpointCount === 1 ? 'endpoint' : 'endpoints'})`);
  lines.push('');
  lines.push('[⬅ Volver al índice](../../../README.md)');
  lines.push('');
  lines.push(`**${cat.description}**`);
  lines.push('');

  for (const api of ordered) {
    lines.push(...renderApiEntry(api));
    lines.push('');
  }

  lines.push('[⬆ Volver al índice](../../../README.md)');
  return lines.join('\n') + '\n';
}

/**
 * Renderiza el README.md principal de forma compacta: portada, índice que
 * enlaza a los listados por categoría y sección de contribución/licencia.
 * Los listados completos se escriben en `dist/readme/categories/` para evitar
 * que GitHub trunque el renderizado del README por tamaño.
 *
 * @param {{ apis: any[], total_endpoints?: number, last_updated?: string }} database Base de datos completa.
 * @param {Record<string, { label: string, description: string, order: number }>} categories Mapa de categorías definidas.
 * @param {any[]} watchlist Entradas del watchlist (sin endpoint verificado).
 * @returns {void} Escribe `README.md`, los documentos por categoría y el listado del watchlist en disco.
 */
function generateReadme(database, categories, watchlist = []) {
  database.total_endpoints = database.apis.reduce((s, a) => s + a.endpoints.length, 0);
  const { apis, total_endpoints, last_updated } = database;
  const stats = computeStats(database);
  const sinEndpoint = stats.typeCounts.dataset + stats.typeCounts.portal;

  /** @type {[string, { label: string, description: string, order: number }][]} */
  const categoriesOrdered = Object.entries(categories).sort((a, b) => a[1].order - b[1].order);

  /** @type {Record<string, any[]>} */
  const apisByCategory = {};
  for (const api of apis) {
    if (!apisByCategory[api.category]) apisByCategory[api.category] = [];
    apisByCategory[api.category].push(api);
  }

  const lines = [];

  lines.push('<a id="top"></a>');
  lines.push('# 🇨🇱 Awesome Chilean APIs');
  lines.push('');
  lines.push(`[![Awesome](https://awesome.re/badge.svg)](https://github.com/alplox/awesome-chilean-apis)`);
  lines.push(`![APIs](https://img.shields.io/badge/apis-${stats.typeCounts.api}-brightgreen)`);
  lines.push(`![Endpoints](https://img.shields.io/badge/endpoints-${total_endpoints}-blue)`);
  if (stats.typeCounts.dataset) lines.push(`![Datasets](https://img.shields.io/badge/datasets-${stats.typeCounts.dataset}-teal)`);
  if (stats.typeCounts.portal) lines.push(`![Portales](https://img.shields.io/badge/portales-${stats.typeCounts.portal}-purple)`);
  lines.push('');
  lines.push(`> Directorio curado de APIs chilenas públicas y privadas con endpoints verificados. **${stats.typeCounts.api} APIs** y **${total_endpoints} endpoints**${sinEndpoint ? `, más **${sinEndpoint} datasets/portales** sin endpoint de API` : ''}, organizados por categoría y mantenidos activamente.`);
  lines.push('');
  lines.push('## 📑 Índice');
  lines.push('');
  lines.push('Los listados completos están divididos por categoría en [`dist/readme/categories/`](dist/readme/categories/) para evitar el límite de renderizado de GitHub en el README principal.');
  lines.push('');

  const categoryDocs = [];

  for (const [key, cat] of categoriesOrdered) {
    const apiList = apisByCategory[key] || [];
    if (apiList.length === 0) continue;
    const endpointCount = apiList.reduce((sum, api) => sum + api.endpoints.length, 0);
    const typeCounts = { api: 0, dataset: 0, portal: 0 };
    for (const api of apiList) typeCounts[normalizeType(api)]++;
    lines.push(`- <a id="cat-${key}"></a>[${cat.label}](dist/readme/categories/${key}.md) — ${formatTypeSummary(typeCounts)} · ${endpointCount} ${endpointCount === 1 ? 'endpoint' : 'endpoints'}`);
    categoryDocs.push({ key, content: renderCategoryDoc(key, cat, apiList) });
  }

  if (watchlist.length > 0) {
    const typeCounts = Object.entries(ENTRY_TYPES)
      .map(([type, meta]) => [meta, watchlist.filter((entry) => normalizeType(entry) === type).length])
      .filter(([, count]) => count > 0)
      .map(([meta, count]) => `${count} ${meta.short}`);
    lines.push(`- 🗂️ [Sin endpoint verificado (watchlist)](dist/readme/watchlist.md) — ${watchlist.length} entradas: ${typeCounts.join(' · ')}`);
  }

  lines.push('');
  lines.push(`> Última actualización: ${new Date(last_updated).toLocaleDateString('es-CL', { timeZone: 'America/Santiago', year: 'numeric', month: 'long', day: 'numeric' })}`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## 🤝 Contribuir');
  lines.push('');
  lines.push('Ver [CONTRIBUTING.md](CONTRIBUTING.md) para instrucciones detalladas.');
  lines.push('');
  lines.push('## 📜 Licencia');
  lines.push('');
  lines.push('CC0-1.0 — Ver [LICENSE](LICENSE).');

  mkdirSync(join(ROOT, 'dist', 'readme', 'categories'), { recursive: true });

  const sizes = categoryDocs.map(({ key, content }) => ({
    key,
    bytes: writeDoc(join('dist', 'readme', 'categories', `${key}.md`), content),
  }));
  const largest = sizes.reduce((a, b) => (a.bytes >= b.bytes ? a : b), { key: '-', bytes: 0 });

  const readmeBytes = writeDoc('README.md', lines.join('\n') + '\n');

  console.log(`✅ README.md generado: ${formatTypeSummary(stats.typeCounts)}, ${total_endpoints} endpoints (${(readmeBytes / 1024).toFixed(1)} KB)`);
  console.log(`✅ ${sizes.length} listados por categoría en dist/readme/categories/ (mayor: ${largest.key}.md, ${(largest.bytes / 1024).toFixed(1)} KB)`);

  if (watchlist.length > 0) {
    const watchlistBytes = writeDoc(join('dist', 'readme', 'watchlist.md'), renderWatchlistDoc(watchlist, categories));
    console.log(`✅ dist/readme/watchlist.md generado: ${watchlist.length} entradas (${(watchlistBytes / 1024).toFixed(1)} KB)`);
  }
}

/** Punto de entrada: regenera README.md y AGENTS.md. */
function main() {
  const meta = readJson(META_PATH);
  const database = { last_updated: meta.last_updated, apis: readEntries(APIS_DIR) };
  const categories = readJson('config/categories.json');
  const watchlist = readEntries(WATCHLIST_DIR);
  readJson('config/regions.json'); // Validado por validate-json.js; se lee aquí para fallar temprano si falta.

  generateReadme(database, categories, watchlist);
  updateAgentsMd('/\n' + buildTree(ROOT), database, categories);

  console.log('✅ AGENTS.md actualizado con estructura del proyecto');
}

main();
