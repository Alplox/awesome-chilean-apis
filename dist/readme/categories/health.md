<a id="cat-health"></a>

# 🏥 Salud (3 APIs · 1 dataset · 2 portales · 8 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de salud, hospitales y servicios médicos**

- **Cruz Verde - API de catálogo y cobertura** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://www.cruzverde.cl/](https://www.cruzverde.cl/)
  - 📝 API REST pública del frontend de Farmacias Cruz Verde: árbol de categorías, regiones con cobertura de despacho y productos destacados, sin autenticación.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.cruzverde.cl/product-service/categories/category-tree?showInMenu=true`](https://api.cruzverde.cl/product-service/categories/category-tree?showInMenu=true) — Jerarquía de categorías del catálogo (menú de navegación) con ids y nombres
    - ✅ `200` `JSON` `GET` [`https://api.cruzverde.cl/product-service/zones`](https://api.cruzverde.cl/product-service/zones) — Regiones de Chile donde opera la cadena
    - ✅ `200` `JSON` `GET` [`https://api.cruzverde.cl/settings-service/coverage`](https://api.cruzverde.cl/settings-service/coverage) — Comunas con cobertura de despacho, región y tipo de cobertura

- **Salcobrand - API del sitio** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://salcobrand.cl/](https://salcobrand.cl/)
  - 📝 API JSON del frontend de Salcobrand: comunas con región y zonas, y preferencias públicas de campañas y precios.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://salcobrand.cl/api/v2/selects/communes`](https://salcobrand.cl/api/v2/selects/communes) — Listado de comunas con región, ids y zonas asociadas
    - ✅ `200` `JSON` `GET` [`https://salcobrand.cl/api/v2/preferences`](https://salcobrand.cl/api/v2/preferences) — Configuración pública de campañas, precios y promociones activas

- **Superintendencia de Salud** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://apis-documentacion.superdesalud.gob.cl/](https://apis-documentacion.superdesalud.gob.cl/)
  - 📝 Portal de APIs de la Superintendencia de Salud con datos del Registro Nacional de Prestadores Individuales de Salud, búsqueda por RUT y número de registro
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://apis.superdesalud.gob.cl/api/v2/prestadores/rut/11111111`](https://apis.superdesalud.gob.cl/api/v2/prestadores/rut/11111111) — Ficha de un prestador de salud buscado por RUT (sin dígito verificador)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://apis.superdesalud.gob.cl/api/v2/prestadores/registro/334583`](https://apis.superdesalud.gob.cl/api/v2/prestadores/registro/334583) — Ficha de un prestador de salud buscado por número de registro

- **FONASA - Datos Abiertos** ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://datosabiertos.fonasa.cl](https://datosabiertos.fonasa.cl)
  - 📝 Estadísticas de beneficiarios, cotizantes, prestaciones y financiamiento del seguro público.
  - 📥 Datos descargables desde el sitio (sin endpoint de API)

- **Interoperabilidad MINSAL** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://interoperabilidad.minsal.cl/](https://interoperabilidad.minsal.cl/)
  - 📝 Arquitectura nacional de interoperabilidad en salud: guías HL7 FHIR del Índice Maestro de Pacientes (MPI) y Directorio de Prestadores (HPD) para integradores.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **MINSAL - Ministerio de Salud** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.minsal.cl](https://www.minsal.cl)
  - 📝 Sitio institucional del Ministerio de Salud: información epidemiológica, campañas y servicios de salud pública. Incluye el repositorio de datos de DEIS.
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/Establecimientos/Base%20de%20Establecimientos%202025.xlsx`](https://repositoriodeis.minsal.cl/ContenidoSitioWeb2020/Establecimientos/Base%20de%20Establecimientos%202025.xlsx) — Registro de establecimientos de salud del país, año 2025 (XLSX, ~1 MB), desde el repositorio de datos de DEIS

[⬆ Volver al índice](../../../README.md)
