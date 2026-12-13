<a id="cat-maps"></a>

# 🗺️ Geografía y Mapas (4 APIs · 1 portal · 11 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs geoespaciales, mapas y datos territoriales**

- **SMA - Infraestructura de Datos Geoespaciales** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://ideserver.sma.gob.cl/arcgis/rest/services/IDE](https://ideserver.sma.gob.cl/arcgis/rest/services/IDE)
  - 📝 Servicios ArcGIS REST de la Superintendencia del Medio Ambiente: capas de biodiversidad, energía, planes reguladores y otras capas territoriales
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://ideserver.sma.gob.cl/arcgis/rest/services/IDE?f=pjson`](https://ideserver.sma.gob.cl/arcgis/rest/services/IDE?f=pjson) — Listado de capas geoespaciales disponibles de la IDE institucional
    - ✅ `200` `JSON` `GET` [`https://ideserver.sma.gob.cl/arcgis/rest/services/IDE/Energia/MapServer/0/query?where=1%3D1&outFields=nombre%2Ccomuna%2Cregion&returnGeometry=true&outSR=4326&f=pjson`](https://ideserver.sma.gob.cl/arcgis/rest/services/IDE/Energia/MapServer/0/query?where=1%3D1&outFields=nombre%2Ccomuna%2Cregion&returnGeometry=true&outSR=4326&f=pjson) — Consulta de features de una capa. OJO: este servidor da error 400 si se incluye resultRecordCount

- **IDE Chile - Infraestructura de Datos Geoespaciales** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.ide.cl](https://www.ide.cl)
  - 📝 Portal institucional de la Infraestructura de Datos Geoespaciales de Chile. El catálogo y visor viven en Geoportal, con servicios OGC y ArcGIS de organismos del Estado. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://geoportal.cl/csw?SERVICE=CSW&REQUEST=GetCapabilities`](https://geoportal.cl/csw?SERVICE=CSW&REQUEST=GetCapabilities) — Servicio OGC CSW del Catálogo Nacional de Información Geoespacial (pycsw). Responde XML con las operaciones GetCapabilities, GetRecords y GetRecordById
    - ✅ `200` `JSON` `GET` [`https://services6.arcgis.com/feQ9HId8vmgonvvD/ArcGIS/rest/services/CICLOV_validVisor_WFL1/FeatureServer?f=pjson`](https://services6.arcgis.com/feQ9HId8vmgonvvD/ArcGIS/rest/services/CICLOV_validVisor_WFL1/FeatureServer?f=pjson) — Capa de ejemplo del Catálogo Nacional de Información Geoespacial (ciclovías SECTRA). Metadata del FeatureServer en JSON

- **MiCódigoPostal.Fun - Códigos Postales de Chile** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://micodigopostal.fun/developers/](https://micodigopostal.fun/developers/)
  - 📜 [OpenAPI Spec](https://micodigopostal.fun/v1/openapi.json)
  - 📝 API pública y gratuita de códigos postales de Chile por comuna, calle y número, con búsqueda inversa desde coordenadas y listado de regiones y comunas; sin API key
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://micodigopostal.fun/v1/regions`](https://micodigopostal.fun/v1/regions) — Regiones de Chile con sus comunas
    - ✅ `200` `JSON` `GET` [`https://micodigopostal.fun/v1/postal-codes/search?commune=Nunoa`](https://micodigopostal.fun/v1/postal-codes/search?commune=Nunoa) — Código postal por comuna y, opcionalmente, calle y número (parámetros commune, street, number)
    - ✅ `200` `JSON` `GET` [`https://micodigopostal.fun/v1/health`](https://micodigopostal.fun/v1/health) — Health check del servicio

- **SUBTEL - Servicios Geoespaciales** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://licancabur.subtel.gob.cl/portal](https://licancabur.subtel.gob.cl/portal)
  - 📝 Portal ArcGIS REST de la Subsecretaría de Telecomunicaciones con información geoespacial de infraestructura y cobertura de telecomunicaciones en Chile
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://licancabur.subtel.gob.cl/portal/sharing/rest/portals/self?f=json`](https://licancabur.subtel.gob.cl/portal/sharing/rest/portals/self?f=json) — Metadatos del portal ArcGIS (nombre, organización, servicios publicados)
    - ✅ `200` `JSON` `GET` [`https://licancabur.subtel.gob.cl/portal/sharing/rest/search?q=*&f=json`](https://licancabur.subtel.gob.cl/portal/sharing/rest/search?q=*&f=json) — Búsqueda de capas, mapas y servicios publicados en el portal

- **Geoportal de Chile** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://geoportal.cl/](https://geoportal.cl/)
  - 📝 Catálogo Nacional de Información Geoespacial del Estado de Chile: metadatos y servicios geográficos de múltiples instituciones públicas.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://services1.arcgis.com/OyjvVdFTl5hfSdX3/ArcGIS/rest/services/Catastro_Relaves_Dashboard/FeatureServer/31?f=json`](https://services1.arcgis.com/OyjvVdFTl5hfSdX3/ArcGIS/rest/services/Catastro_Relaves_Dashboard/FeatureServer/31?f=json) — Capa 31 del Catastro de Relaves 2026 de SERNAGEOMIN como ArcGIS FeatureServer (metadatos JSON), descubierta desde la ficha del catálogo
    - ✅ `200` `XML` `GET` [`https://geoportal.cl/geoportal/catalog/xml?identifier=%7Be8959eae-1b2a-4b32-a78e-99693345f97c%7D`](https://geoportal.cl/geoportal/catalog/xml?identifier=%7Be8959eae-1b2a-4b32-a78e-99693345f97c%7D) — Ficha de metadatos ISO 19115 del catálogo en XML (ejemplo: Depósitos de Relaves)

[⬆ Volver al índice](../../../README.md)
