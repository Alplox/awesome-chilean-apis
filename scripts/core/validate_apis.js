import { checkEndpoint } from '../../lib/api-validator.js';
import { readEntries, writeEntry, writeJson, formatError, ALLOWED_TYPES, ALLOWED_STATUSES, APIS_DIR, META_PATH } from '../../lib/api-utils.js';
import { globalRateLimiter } from '../../lib/rate-limiter.js';
import { parseArgs } from '../../lib/cli-args.js';
import { clearSiteCache } from '../../lib/network-utils.js';

/** Imprime el banner inicial del validador. */
function printBanner() {
  console.log('\n========================================');
  console.log('  🔍 awesome-chilean-apis — Validator');
  console.log('========================================\n');
}

/**
 * Valida una URL suelta (modo `--url`) sin tocar la base de datos.
 *
 * @param {string} url URL a verificar.
 */
async function validateSingleUrl(url) {
  printBanner();
  console.log(`Validating single URL: ${url}\n`);
  const startTime = Date.now();
  const result = await checkEndpoint(url);
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  const icon = result.status === 'active' ? '✅' : result.status === 'stale' ? '⚠️' : '❌';
  const codeStr = result.last_status_code ? ` ${result.last_status_code}` : '';
  const fmtStr = result.last_response_format ? ` ${result.last_response_format}` : '';
  const errStr = result.error ? ` — ${result.error}` : '';
  console.log(`  ${icon}  ${url} →${codeStr}${fmtStr} (${elapsed}s)${errStr}`);
}

/**
 * Ejecuta health checks sobre los endpoints de la base de datos,
 * respetando filtros CLI (`--id`, `--status`, `--missing-date`, `--limit`)
 * y el rate limiter global por dominio.
 *
 * Si se pasan `--update` o `--automatic`, persiste los resultados
 * (estado, código HTTP, formato y fecha de verificación) en la base de datos.
 *
 * @param {{ id?: string, status?: string, type?: string, missingDate?: boolean, limit?: number, update?: boolean, automatic?: boolean }} args Opciones parseadas por {@link parseArgs}.
 */
async function validateAll(args) {
  printBanner();
  clearSiteCache();

  const apis = readEntries(APIS_DIR);

  /** @type {typeof apis} */
  let apisToValidate = apis;

  if (args.limit !== undefined && (!Number.isInteger(args.limit) || args.limit < 1)) {
    console.error(`❌ Invalid limit "${args.limit}". Must be a positive integer.`);
    process.exit(1);
  }

  if (args.status && !ALLOWED_STATUSES.includes(args.status)) {
    console.error(`❌ Invalid status "${args.status}". Allowed: ${ALLOWED_STATUSES.join(', ')}`);
    process.exit(1);
  }

  if (args.type) {
    if (!ALLOWED_TYPES.includes(args.type)) {
      console.error(`❌ Invalid type "${args.type}". Allowed: ${ALLOWED_TYPES.join(', ')}`);
      process.exit(1);
    }
    apisToValidate = apisToValidate.filter((a) => (a.type || 'api') === args.type);
    if (apisToValidate.length === 0) {
      console.error(`❌ No entries found with type "${args.type}"`);
      process.exit(1);
    }
  }

  if (args.id) {
    apisToValidate = apisToValidate.filter((a) => a.id === args.id);
    if (apisToValidate.length === 0) {
      console.error(`❌ No API found with id "${args.id}"`);
      process.exit(1);
    }
  }

  if (args.limit) {
    apisToValidate = apisToValidate.slice(0, args.limit);
  }

  console.log(`Validating ${apisToValidate.length} entries / ${apisToValidate.reduce((s, a) => s + a.endpoints.length, 0)} endpoints...`);

  let totalChecked = 0;
  let totalChanged = 0;
  let active = 0;
  let broken = 0;
  let offline = 0;
  let stale = 0;
  let empty = 0;
  let noEndpoint = 0;

  let endpointTotal = 0;
  for (const api of apisToValidate) {
    endpointTotal += api.endpoints.length;
  }
  let endpointCount = 0;
  /** @type {Set<any>} APIs con endpoints procesados en esta corrida (para persistirlas). */
  const touched = new Set();

  for (const api of apisToValidate) {
    for (const endpoint of api.endpoints) {
      if (args.missingDate && endpoint.last_checked) continue;
      if (args.status && endpoint.status !== args.status) continue;

      endpointCount++;
      const pad = String(endpointTotal).length;
      const label = `[${String(endpointCount).padStart(pad)}/${endpointTotal}]`;
      const authTag = endpoint.auth === 'api-key' ? ' 🔑' : '';

      const waitTime = globalRateLimiter.getWaitTime(endpoint.url);
      if (waitTime > 0) {
        process.stdout.write(`  ${label} ⏳ ${api.id}/${endpoint.id}... rate limit ${(waitTime / 1000).toFixed(1)}s`);
      } else {
        process.stdout.write(`  ${label} 🔍 ${api.id}/${endpoint.id}...`);
      }

      await globalRateLimiter.acquire(endpoint.url);

      const startTime = Date.now();

      try {
        const result = await checkEndpoint(endpoint.url, endpoint.method, endpoint.auth);
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        const previousStatus = endpoint.status;

        endpoint.status = result.status;
        endpoint.last_status_code = result.last_status_code;
        endpoint.last_response_format = result.last_response_format;
        endpoint.last_checked = new Date().toISOString();

        if (result.format && result.format !== endpoint.format) {
          endpoint.format = result.format;
        }

        if (result.error) {
          endpoint.last_error = result.error;
        } else {
          delete endpoint.last_error;
        }

        totalChecked++;
        touched.add(api);

        const changed = endpoint.status !== previousStatus;
        if (changed) totalChanged++;

        const icon = endpoint.status === 'active' ? '✅' : endpoint.status === 'stale' ? '⚠️' : '❌';
        const codeStr = endpoint.last_status_code !== null && endpoint.last_status_code !== undefined ? ` ${endpoint.last_status_code}` : '';
        const fmtStr = endpoint.last_response_format ? ` ${endpoint.last_response_format}` : '';
        const errStr = endpoint.last_error ? ` — ${endpoint.last_error}` : '';
        const changeStr = changed ? ` (was ${previousStatus})` : '';
        process.stdout.write(`\r  ${label} ${icon}${authTag} ${api.id}/${endpoint.id} →${codeStr}${fmtStr}${errStr} (${elapsed}s)${changeStr}\n`);

        switch (endpoint.status) {
          case 'active': active++; break;
          case 'broken': broken++; break;
          case 'offline': offline++; break;
          case 'stale': stale++; break;
          case 'endpoint_empty': empty++; break;
          case 'no_endpoint': noEndpoint++; break;
        }
      } catch (err) {
        process.stdout.write(`\r  ${label} ❌ ${api.id}/${endpoint.id} → error (${formatError(err)})\n`);
        console.error(`  Error checking ${endpoint.url}: ${formatError(err)}`);
      } finally {
        globalRateLimiter.release();
      }
    }
  }

  const total = apis.reduce((s, a) => s + a.endpoints.length, 0);

  const typeOf = (entry) => (ALLOWED_TYPES.includes(entry.type) ? entry.type : 'api');
  const typeCounts = { api: 0, dataset: 0, portal: 0 };
  for (const api of apis) typeCounts[typeOf(api)]++;

  console.log('\n========================================');
  console.log('  📊 Results');
  console.log('========================================');
  console.log(`  Total entries:       ${apis.length}`);
  console.log(`  Total endpoints:     ${total}`);
  console.log(`  Entries by type:     ${typeCounts.api} APIs · ${typeCounts.dataset} datasets · ${typeCounts.portal} portales`);
  console.log(`  Without endpoints:   ${apis.filter((a) => a.endpoints.length === 0).length}`);
  console.log(`  Checked:             ${totalChecked}`);
  console.log(`  Changed:             ${totalChanged}`);
  console.log(`  ✅ Active:           ${active}`);
  console.log(`  ❌ Broken:           ${broken}`);
  console.log(`  📡 Offline:          ${offline}`);
  console.log(`  ⚠️  Stale:           ${stale}`);
  console.log(`  📭 Empty:            ${empty}`);
  console.log(`  🚫 No endpoint:      ${noEndpoint}`);

  if (!args.automatic && totalChanged > 0) {
    console.log('\nChanges detected. Updating database...');
  }

  if ((args.update || args.automatic) && !args.dryRun) {
    for (const api of touched) writeEntry(APIS_DIR, api);
    writeJson(META_PATH, { last_updated: new Date().toISOString() });
    console.log(`\n✅ Database updated (${touched.size} entries).`);
  }

  globalRateLimiter.dispose();
}

/**
 * Punto de entrada del validador.
 * Prioriza el modo `--url` (verificación puntual); si no,
 * ejecuta la validación completa/filtrada de la base de datos.
 */
async function main() {
  const args = parseArgs();

  if (args.help) {
    console.log(`
Usage: node scripts/core/validate_apis.js [options] [api-id]

Options:
  --id=<id>         Validate a single API by ID
  --url=<u>         Validate a single URL (does not touch the database)
  --status=<s>      Only validate endpoints with the given status
  --type=<t>        Only validate entries with the given type (api, dataset, portal)
  --limit=<n>       Only validate the first N APIs
  --missing-date    Only validate endpoints without last_checked
  --update          Write results to the database
  --automatic       Same as --update but silent about changes
  --dry-run         Run without writing changes
  --help            Show this help
`);
    return;
  }

  if (args.url) {
    await validateSingleUrl(args.url);
    globalRateLimiter.dispose();
    return;
  }

  await validateAll(args);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  globalRateLimiter.dispose();
  process.exit(1);
});
