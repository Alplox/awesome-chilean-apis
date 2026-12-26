# AGENTS.md — awesome-chilean-apis

> **Auto-evolutivo**: Este archivo se actualiza automáticamente al ejecutar `pnpm generate`. Si agregas/quitas archivos o cambias la estructura, vuelve a generar.

## 📋 Descripción del proyecto

Directorio curado de APIs chilenas públicas y privadas, con endpoints verificados, health checks automáticos y documentación centralizada.

**Snapshot actual:** 133 APIs · 18 datasets · 16 portales · 317 endpoints · 314 activos ✅ · 2 rotos ❌ · 1 offline 📡

## 📁 Estructura del repositorio

```
/
├── .github
│   ├── ISSUE_TEMPLATE
│   │   ├── 01_register_api.yml
│   │   ├── 02_update_api.yml
│   │   ├── 03_report_issue.yml
│   │   └── config.yml
│   ├── workflows
│   │   └── validate.yml  ← CI: valida JSON + health checks
│   └── PULL_REQUEST_TEMPLATE.md
├── config  ← Configuración y datos de referencia
│   ├── categories.json  ← Definición de categorías con slugs
│   └── regions.json  ← Regiones de Chile
├── data  ← Fuente de datos (una entrada por archivo)
│   ├── apis  ← 167 entradas (una por archivo)
│   ├── watchlist  ← 42 entradas (una por archivo)
│   └── meta.json  ← Metadatos globales (last_updated)
├── dist  ← Artefactos generados (no editar a mano)
│   └── readme  ← Documentación extendida del README
│       ├── categories  ← Listados completos por categoría
│       │   ├── business.md
│       │   ├── community.md
│       │   ├── education.md
│       │   ├── environment.md
│       │   ├── finance.md
│       │   ├── government.md
│       │   ├── health.md
│       │   ├── maps.md
│       │   ├── notifications.md
│       │   ├── security.md
│       │   ├── transport.md
│       │   ├── utilities.md
│       │   └── weather.md
│       └── watchlist.md  ← Entradas sin endpoint verificado (generado)
├── lib
│   ├── api-utils.js  ← Utilidades compartidas
│   ├── api-validator.js  ← Validación de endpoints REST
│   ├── cli-args.js  ← Parseo de args CLI
│   ├── network-utils.js  ← Utilidades de red
│   ├── prompter.js  ← Prompts interactivos
│   └── rate-limiter.js  ← Control de concurrencia
├── scripts
│   ├── core
│   │   ├── generate.js  ← Genera README, listados y watchlist; actualiza AGENTS.md
│   │   └── validate_apis.js  ← Health checks de endpoints
│   ├── utils
│   │   └── find-duplicates.js  ← Detecta IDs/URLs duplicados
│   └── validation
│       └── validate-json.js  ← Valida estructura JSON (CI)
├── .nvmrc
├── AGENTS.md  ← Este archivo (auto-generado)
├── CODE_OF_CONDUCT.md  ← Código de conducta
├── CONTRIBUTING.md  ← Guía de contribución
├── eslint.config.js  ← Configuración ESLint
├── LICENSE
├── package.json  ← Dependencias y scripts
├── README.md  ← Generado por scripts/core/generate.js
└── scripts-readme.md  ← Documentación de los scripts

```

## 🔄 Flujo de datos

```
humano/PR edita data/apis/<id>.json o data/watchlist/<id>.json
        │
        ▼
pnpm validate:json ──► valida estructura de todos los JSON
        │
        ▼
pnpm validate ───────► health checks HTTP; actualiza status/last_checked en data/apis/
        │
        ▼
pnpm generate ───────► regenera README.md, listados, watchlist.md y este archivo (AGENTS.md)
```

- El CI (`.github/workflows/validate.yml`) ejecuta `validate:json` + `generate` y falla si hay cambios sin regenerar.
- Los estados de endpoints solo los escribe `scripts/core/validate_apis.js`; no editarlos a mano.

## 🚀 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm generate` | Regenera README.md, los listados por categoría en `dist/readme/categories/`, el listado del watchlist en `dist/readme/watchlist.md` y AGENTS.md desde `data/apis/` + `data/watchlist/` + `config/categories.json` |
| `pnpm validate` | Health checks de los endpoints; con `--update` persiste resultados en la DB |
| `pnpm validate:json` | Valida estructura de database + watchlist + categorías + regiones. Exit 1 si hay errores |
| `pnpm find:duplicates` | Detecta IDs/URLs duplicados en database y watchlist (y cruces entre ambos). Exit 1 si encuentra |
| `pnpm lint` | ESLint |
| `pnpm check` | `validate:json` + `find:duplicates` + `generate` (los documentos generados se commitean en main) |

### Flags de `pnpm validate`

```
--id=<id>         valida una sola API por su ID
--url=<u>         valida una URL suelta (no toca la base de datos)
--status=<s>      filtra por estado del endpoint (active, broken, ...)
--type=<t>        filtra por tipo de entrada (api, dataset, portal)
--limit=<n>       valida solo las primeras N APIs
--missing-date    solo endpoints sin last_checked
--update          escribe los resultados en data/apis/
```

## 📝 Cómo agregar una entrada (data/apis)

1. Crea `data/apis/<id>.json` con una sola entrada (el nombre del archivo debe coincidir con su `id`)
2. Ejecuta `pnpm validate:json` para verificar la estructura
3. Ejecuta `pnpm generate` para regenerar README

Usa esta vía cuando la entrada tenga **algo consumible verificado**: una API con al menos un endpoint que responda o exija credenciales, o un dataset/portal con sitio público (aunque no tenga endpoint de API).
Si no hay nada comprobable, usa el watchlist (ver sección siguiente).

### Formato de entrada en data/apis/<id>.json

```json
{
  "id": "nombre-api",
  "name": "Nombre Oficial",
  "url": "https://sitio.oficial.cl",
  "openapi": "https://ejemplo.cl/api/openapi.yaml",
  "category": "government",
  "pricing": "free",
  "pricing_url": "https://ejemplo.cl/pricing",
  "description": "Descripción objetiva de la API",
  "endpoints": [
    {
      "id": "nombre-api-endpoint",
      "name": "Nombre del Endpoint",
      "url": "https://api.ejemplo.cl/v1/recurso",
      "method": "GET",
      "auth": "none",
      "format": "JSON",
      "description": "Descripción del endpoint",
      "status": "active"
    }
  ]
}
```

**Valores permitidos por campo:**

| Campo | Valores válidos |
|-------|-----------------|
| `method` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `auth` | `none`, `api-key`, `oauth`, `basic`, `bearer` |
| `format` | `JSON`, `XML`, `HTML`, `CSV`, `Other` |
| `pricing` | `free`, `freemium`, `paid` |
| `status` | `active`, `stale`, `broken`, `offline`, `no_endpoint`, `endpoint_empty` |
| `type` | `api`, `dataset`, `portal` (opcional, default `api`) |

**Significado de cada estado (`status`):**

| Estado | Significado |
|--------|-------------|
| `active` | Responde correctamente (2xx; también 401/403/redirect: el servicio existe y exige credenciales o redirige) |
| `stale` | Sin verificación hace más de 90 días (STALE_THRESHOLD_DAYS) |
| `broken` | Responde con error (404/410/5xx) |
| `offline` | Host inaccesible: DNS no resuelve o conexión rechazada |
| `endpoint_empty` | Responde 2xx pero sin contenido |

> Los IDs (`id` de API y de endpoint) deben ser únicos y en kebab-case.

## 🗂️ Cómo proponer una entrada (watchlist)

Usa `data/watchlist/` cuando el recurso **no tenga nada consumible verificado**: endpoints caídos,
acceso solo por registro/correo/convenio, documentación sin servicio, etc. Los datasets y portales
con sitio público viven en `data/apis/` con su `type`, aunque no tengan endpoint de API.
El watchlist se publica en `dist/readme/watchlist.md` agrupado por `type`.

### Formato de entrada en data/watchlist/<id>.json

```json
{
  "id": "nombre-candidato",
  "name": "Nombre Oficial",
  "url": "https://sitio.oficial.cl/documentacion",
  "category": "government",
  "description": "Qué datos ofrecería la API",
  "reason": "Por qué aún no está en la base de datos (sin endpoint verificado, caído, etc.)",
  "endpoints": []
}
```

- El campo `reason` es **obligatorio** y debe explicar qué falta para promocionarla.
- El campo opcional `type` distingue la forma de acceso: `api` (default), `dataset` (archivos descargables) o `portal` (catálogo HTML). No reemplaza a `category`, que sigue siendo el eje temático.
- Cuando exista un endpoint verificado, mueve el archivo con `git mv data/watchlist/<id>.json data/apis/<id>.json`.
- `pnpm find:duplicates` detecta entradas presentes en ambos directorios a la vez.

## 🏷️ Categorías disponibles

| Categoría | Clave (`category`) | APIs |
|-----------|--------------------|------|
| 🏛️ Gobierno y Datos Públicos | `government` | 23 |
| 💰 Finanzas e Impuestos | `finance` | 26 |
| 🚌 Transporte y Tránsito | `transport` | 11 |
| 🌤️ Clima y Meteorología | `weather` | 2 |
| 🌿 Medio Ambiente | `environment` | 4 |
| 📚 Educación | `education` | 2 |
| 🏥 Salud | `health` | 3 |
| 🗺️ Geografía y Mapas | `maps` | 4 |
| 💼 Negocios y Comercio | `business` | 35 |
| 🔧 Servicios Básicos | `utilities` | 2 |
| 📢 Alertas y Notificaciones | `notifications` | 4 |
| 🤝 Comunidad y Otros | `community` | 8 |
| 🛡️ Seguridad y Ciberseguridad | `security` | 9 |

## 🌐 Regiones disponibles

`config/regions.json` contiene el mapa de regiones de Chile (datos de referencia para futuras funciones de filtrado geográfico; actualmente ningún script lo consume).
