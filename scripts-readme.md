# Scripts — awesome-chilean-apis

## pnpm scripts

| Comando                 | Script                                | Descripción                                                                   |
| ----------------------- | ------------------------------------- | ----------------------------------------------------------------------------- |
| `pnpm generate`      | `scripts/core/generate.js`            | Regenera README.md, `dist/readme/categories/*.md`, `dist/readme/watchlist.md` y AGENTS.md desde `apis-database.json` + `watchlist.json` + `config/categories.json` |
| `pnpm validate`      | `scripts/core/validate_apis.js`       | Health checks de todos los endpoints (HTTP)                                   |
| `pnpm validate:json` | `scripts/validation/validate-json.js` | Valida estructura de `apis-database.json` y `config/categories.json`                 |
| `pnpm lint`          | `eslint .`                            | ESLint                                                                        |
| `pnpm ci`            | —                                     | `validate:json` → `find:duplicates` → `generate` → `git diff --exit-code README.md dist/readme` |

## validate — flags

```
pnpm validate [flags]
```

| Flag             | Descripción                                         |
| ---------------- | --------------------------------------------------- |
| `--update`       | Guarda resultados en `apis-database.json`           |
| `--automatic`    | Modo CI: guarda resultados sin preguntar            |
| `--dry-run`      | Solo muestra resultados, no modifica                |
| `--id=<api-id>`  | Valida una API específica                           |
| `--limit=<n>`    | Procesa solo las primeras N APIs                    |
| `--url=<url>`    | Valida una URL suelta (no persiste)                 |
| `--status=<s>`   | Filtra endpoints por estado (active/broken/offline) |
| `--type=<t>`     | Filtra entradas por tipo (api/dataset/portal)       |
| `--missing-date` | Salta endpoints con `last_known_item_date`          |

## Scripts adicionales

| Archivo                               | Descripción                                                            |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `scripts/utils/find-duplicates.js`    | Busca IDs y URLs duplicadas (de API y de endpoint) dentro de y entre `apis-database.json` y `watchlist.json`. Flags: `--db`, `--watchlist`, `--verbose` |

## Pipeline de validación

`pnpm validate` → `checkEndpoint()` → `tryFetchEndpoint()` con 3 intentos:

1. HTTPS normal
2. HTTPS con TLS inseguro (`rejectUnauthorized: false`)
3. HTTP directo

Por cada endpoint registra `last_status_code` (HTTP status) y `last_response_format` (JSON, XML, HTML, CSV, redirect, auth_required, empty, error, Other). `status` es declarado por el mantenedor (active, broken, offline, stale).
