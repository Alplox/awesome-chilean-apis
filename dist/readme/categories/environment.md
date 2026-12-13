<a id="cat-environment"></a>

# 🌿 Medio Ambiente (4 APIs · 1 portal · 5 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de calidad del aire, biodiversidad y datos ambientales**

- **SINCA - Sistema de Información Nacional de Calidad del Aire** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://sinca.mma.gob.cl](https://sinca.mma.gob.cl)
  - 📝 API Pública (Sin Documentación) con información en tiempo real de calidad del aire de estaciones de monitoreo en todo Chile
  - **Endpoints:**
    - ✅ `403` `auth_required` `GET` [`https://sinca.mma.gob.cl/index.php/json/listadomapa2k19`](https://sinca.mma.gob.cl/index.php/json/listadomapa2k19) — Datos en tiempo real de estaciones de calidad del aire

- **ARClim - Atlas de Riesgo Climático** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://arclim.mma.gob.cl/atlas/api](https://arclim.mma.gob.cl/atlas/api)
  - 📝 Indicadores climáticos históricos y proyectados con capas geográficas para análisis de riesgos climáticos
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`https://arclim.mma.gob.cl/api`](https://arclim.mma.gob.cl/api) — Indicadores climáticos históricos y proyectados

- **Chilean Birds** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://aves.ninjas.cl](https://aves.ninjas.cl)
  - 📝 API (Sin documentación) con información sobre aves de Chile usando datos de Buscaves.cl
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://aves.ninjas.cl/api/birds`](https://aves.ninjas.cl/api/birds) — Información sobre especies de aves chilenas

- **Datos para Resiliencia ante Desastres - Itrend** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://guides.dataverse.org/en/latest/api/index.html](https://guides.dataverse.org/en/latest/api/index.html)
  - 📜 [OpenAPI Spec](https://datospararesiliencia.cl/openapi?format=json)
  - 📝 Repositorio de datos abiertos sobre desastres naturales en Chile: sismos, tsunamis, incendios, volcanes, meteorología y vulnerabilidad (Harvard Dataverse). Endpoints públicos y autenticados con API key
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://datospararesiliencia.cl/api/search?q=sismo&type=dataset`](https://datospararesiliencia.cl/api/search?q=sismo&type=dataset) — Búsqueda pública de datasets. Parámetros: q, type, sort, order, fq, start, rows
    - ✅ 🔑 `200` `JSON` `GET` [`https://datospararesiliencia.cl/api/dataverses/inicio`](https://datospararesiliencia.cl/api/dataverses/inicio) — Info de colecciones, datasets y administración. Usa header X-Dataverse-key para autenticación

- **SHOA - Servicio Hidrográfico y Oceanográfico** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.shoa.cl](https://www.shoa.cl)
  - 📝 Sitio del Servicio Hidrográfico y Oceanográfico de la Armada: pronósticos de mareas, nivel del mar y datos oceanográficos.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

[⬆ Volver al índice](../../../README.md)
