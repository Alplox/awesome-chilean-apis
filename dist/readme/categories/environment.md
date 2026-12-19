<a id="cat-environment"></a>

# 🌿 Medio Ambiente (4 APIs · 3 datasets · 1 portal · 8 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de calidad del aire, biodiversidad y datos ambientales**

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

- **SINCA - Sistema de Información Nacional de Calidad del Aire** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://sinca.mma.gob.cl](https://sinca.mma.gob.cl)
  - 📝 API Pública (Sin Documentación) con información en tiempo real de calidad del aire de estaciones de monitoreo en todo Chile
  - **Endpoints:**
    - ✅ `403` `auth_required` `GET` [`https://sinca.mma.gob.cl/index.php/json/listadomapa2k19`](https://sinca.mma.gob.cl/index.php/json/listadomapa2k19) — Datos en tiempo real de estaciones de calidad del aire

- **CONAF - Sistema de Información Territorial** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://sit.conaf.cl](https://sit.conaf.cl)
  - 📝 Catálogo cartográfico de CONAF: vegetación, bosque nativo, áreas protegidas y rodales aprobados, con descargas de datos y estadísticas catastrales.
  - **Endpoints:**
    - ✅ `200` `HTML` `GET` [`https://sit.conaf.cl`](https://sit.conaf.cl) — Catálogo de contenidos y descargas cartográficas del Sistema de Información Territorial

- **Encuestas Nacionales del Medio Ambiente (MMA)** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://mma.gob.cl/encuestas-nacionales-del-medio-ambiente/](https://mma.gob.cl/encuestas-nacionales-del-medio-ambiente/)
  - 📝 Bases de datos de las Encuestas Nacionales de Medio Ambiente del Ministerio del Medio Ambiente, desde 2014, en XLSX y ZIP.
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://mma.gob.cl/wp-content/uploads/2018/01/Base-en-excel_2016.zip`](https://mma.gob.cl/wp-content/uploads/2018/01/Base-en-excel_2016.zip) — Base de datos de la encuesta 2016 (ZIP, ~4,6 MB)

- **SHOA - Servicio Hidrográfico y Oceanográfico** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.shoa.cl](https://www.shoa.cl)
  - 📝 Sitio del Servicio Hidrográfico y Oceanográfico de la Armada: pronósticos de mareas, nivel del mar y datos oceanográficos.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **SNICHILE - Inventario Nacional de GEI** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://snichile.mma.gob.cl/documentos/](https://snichile.mma.gob.cl/documentos/)
  - 📝 Sistema Nacional de Inventarios de Gases de Efecto Invernadero de Chile: emisiones y absorciones por sector, con bases descargables en XLSX y ZIP.
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://snichile.mma.gob.cl/wp-content/uploads/2025/01/2024_IRCN_web.xlsx`](https://snichile.mma.gob.cl/wp-content/uploads/2025/01/2024_IRCN_web.xlsx) — Inventario de reservorios de carbono nacional, año 2024 (XLSX, ~2,8 MB)

[⬆ Volver al índice](../../../README.md)
