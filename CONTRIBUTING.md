# 🤝 Guía de Contribución - Awesome Chilean APIs

¡Gracias por querer contribuir a este directorio de APIs, datasets y portales de datos de Chile!

## 📋 Qué se acepta

El directorio no es solo de APIs REST: también entran datasets descargables y portales de datos.

| Tipo | Ejemplo | `type` |
|------|---------|--------|
| API consultable | Servicio REST/SOAP con al menos un endpoint verificable | `api` (default) |
| Dataset | Archivos CSV, XLSX, ZIP o similar publicados por un sitio | `dataset` |
| Portal | Catálogo HTML con información y datos, sin endpoint de API | `portal` |

- **No es requisito que el proveedor sea chileno.** Se aceptan servicios internacionales si entregan datos de Chile o son útiles para desarrolladores y usuarios en Chile (cobertura del país, CLP, regiones, normativa local, etc.).
- Se aceptan APIs públicas y privadas, gratuitas o de pago (`pricing`: `free`, `freemium`, `paid`).
- No se aceptan proyectos cuyo propósito sea solo demostrar o consumir otras APIs.
- Una API sin `api-key` debe tener al menos un endpoint válido.

## 🗂️ Dónde va cada entrada

- **`apis-database.json`**: APIs con al menos un endpoint verificado (que responda o exija credenciales), y datasets/portales con sitio público, aunque no tengan endpoint de API.
- **`watchlist.json`**: recursos útiles pero sin nada consumible verificado: endpoints caídos, acceso solo por registro/correo/convenio, documentación sin servicio, etc.

Cuando el watchlist consiga un endpoint verificado, la entrada se mueve a `apis-database.json` y se elimina de la watchlist.

## ✍️ Campos de una entrada

Obligatorios en la base de datos: `id`, `name`, `url`, `category`, `description` y `endpoints` (puede ser `[]` para datasets/portales).

Opcionales: `type`, `openapi`, `pricing`, `pricing_url`.

- Los `id` (de API y de endpoint) deben ser únicos y en kebab-case: minúsculas, números y guiones.
- `category` debe ser una clave existente en `config/categories.json`. Si ninguna calza, propón una categoría nueva en el PR.
- Los campos `status`, `last_status_code`, `last_response_format`, `last_checked` y `last_error` de los endpoints los escribe `scripts/core/validate_apis.js`; no los edites a mano.

## 📦 Formato de entrada

### API en `apis-database.json`

```json
{
  "id": "nombre-api",
  "name": "Nombre Oficial",
  "url": "https://sitio.oficial.cl",
  "openapi": "https://sitio.oficial.cl/openapi.yaml",
  "category": "government",
  "pricing": "free",
  "pricing_url": "https://sitio.oficial.cl/pricing",
  "description": "Descripción objetiva del servicio",
  "endpoints": [
    {
      "id": "nombre-api-recurso",
      "name": "Nombre del Endpoint",
      "url": "https://api.ejemplo.cl/v1/recurso",
      "method": "GET",
      "auth": "none",
      "format": "JSON",
      "description": "Qué devuelve el endpoint",
      "status": "active"
    }
  ]
}
```

### Dataset o portal en `apis-database.json`

```json
{
  "id": "nombre-dataset",
  "name": "Nombre del Dataset",
  "url": "https://sitio.oficial.cl/datos",
  "category": "government",
  "type": "dataset",
  "description": "Archivos CSV/XLSX descargables sobre ...",
  "endpoints": []
}
```

### Entrada en `watchlist.json`

```json
{
  "id": "nombre-candidato",
  "name": "Nombre Oficial",
  "url": "https://sitio.oficial.cl/documentacion",
  "category": "government",
  "type": "portal",
  "description": "Qué datos ofrecería",
  "reason": "Por qué todavía no está en la base de datos (sin endpoint verificado, caído, requiere convenio...)",
  "endpoints": []
}
```

`reason` es obligatorio en la watchlist.

### Valores permitidos

| Campo | Valores |
|-------|---------|
| `method` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `auth` | `none`, `api-key`, `oauth`, `basic`, `bearer` |
| `format` | `JSON`, `XML`, `HTML`, `CSV`, `Other` |
| `pricing` | `free`, `freemium`, `paid` |
| `type` | `api`, `dataset`, `portal` |
| `status` | `active`, `stale`, `broken`, `offline`, `no_endpoint`, `endpoint_empty` |

`status` inicial sugerido: `active` si lo verificaste tú, `broken`/`offline` si el endpoint está caído, `no_endpoint` si la entrada no tiene endpoints.

## 🔍 Antes de enviar el PR

Verifica que:

- ✅ El endpoint responda (2xx, o 401/403 si exige credenciales; también vale un redirect)
- ✅ La documentación sea accesible públicamente
- ✅ No esté duplicado en `apis-database.json` ni en `watchlist.json`
- ✅ La descripción sea objetiva y sin marketing

Health check de una sola entrada (sin escribir la base de datos):

```bash
pnpm validate --id=nombre-api
```

Si quieres guardar el resultado en la base de datos:

```bash
pnpm validate --id=nombre-api --update
```

## 🤖 Scripts

```bash
pnpm install
pnpm validate:json   # estructura de database, watchlist, categorías y regiones
pnpm find:duplicates # IDs y URLs repetidas
pnpm generate        # regenera README.md, dist/readme/ y AGENTS.md
pnpm check           # todo lo anterior + verifica que los generados estén al día
pnpm lint            # ESLint
```

Flujo típico:

1. Edita `apis-database.json` o `watchlist.json`.
2. Corre `pnpm validate:json` y `pnpm generate`.
3. Commitea también `README.md` y `dist/readme/` regenerados: el CI falla si quedan desactualizados. `AGENTS.md` se regenera igual; commitéalo si cambió el árbol de archivos.
4. Abre el PR con el enlace a la documentación del servicio.

El CI (`.github/workflows/validate.yml`) valida la estructura JSON y que la documentación generada coincida con las fuentes.

## 📝 Criterios para una buena descripción

✅ Correcto:

- "API del Banco Central para consultar indicadores económicos diarios"
- "Servicio del Registro Civil para obtención de certificados en línea"
- "API geoespacial con límites territoriales del país"

❌ Evitar:

- Superlativos: "la mejor", "la más completa"
- Valoraciones: "muy confiable", "de excelente calidad"
- Juicios de valor: "imprescindible", "fundamental"

## 📜 Código de conducta

Este proyecto adhiere a un código de conducta inclusivo. Ver [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
