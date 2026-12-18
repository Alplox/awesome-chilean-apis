# Scripts — awesome-chilean-apis

## pnpm scripts

| Comando                 | Script                                | Descripción                                                                   |
| ----------------------- | ------------------------------------- | ----------------------------------------------------------------------------- |
| `pnpm generate`      | `scripts/core/generate.js`            | Regenera README.md, `dist/readme/categories/*.md`, `dist/readme/watchlist.md` y AGENTS.md desde `data/apis/` + `data/watchlist/` + `config/categories.json` |
| `pnpm validate`      | `scripts/core/validate_apis.js`       | Health checks de todos los endpoints (HTTP)                                   |
| `pnpm validate:json` | `scripts/validation/validate-json.js` | Valida estructura de `data/`, `config/categories.json` y `config/regions.json` |
| `pnpm lint`          | `eslint .`                            | ESLint                                                                        |
| `pnpm check`        | —                                     | `validate:json` → `find:duplicates` → `generate` (sin commitear los generados) |

## validate — flags

```
pnpm validate [flags]
```

| Flag             | Descripción                                         |
| ---------------- | --------------------------------------------------- |
| `--update`       | Guarda resultados en `data/apis/`                    |
| `--automatic`    | Modo CI: guarda resultados sin preguntar            |
| `--dry-run`      | Solo muestra resultados, no modifica                |
| `--id=<api-id>`  | Valida una API específica                           |
| `--limit=<n>`    | Procesa solo las primeras N APIs                    |
| `--url=<url>`    | Valida una URL suelta (no persiste)                 |
| `--status=<s>`   | Filtra endpoints por estado (active/broken/offline) |
| `--type=<t>`     | Filtra entradas por tipo (api/dataset/portal)       |
| `--missing-date` | Salta endpoints con `last_checked`                |

## Scripts adicionales

| Archivo                               | Descripción                                                            |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `scripts/utils/find-duplicates.js`    | Busca IDs y URLs duplicadas (de API y de endpoint) dentro de y entre `data/apis/` y `data/watchlist/`. Flags: `--db`, `--watchlist`, `--verbose` |

## Pipeline de validación

`pnpm validate` → `checkEndpoint()` → `tryFetchEndpoint()` con 3 intentos:

1. HTTPS normal
2. HTTPS con TLS inseguro (`rejectUnauthorized: false`)
3. HTTP directo

Por cada endpoint registra `last_status_code` (HTTP status) y `last_response_format` (JSON, XML, HTML, CSV, redirect, auth_required, empty, error, Other). `status` es declarado por el mantenedor (active, broken, offline, stale).
