<a id="cat-weather"></a>

# 🌤️ Clima y Meteorología (2 APIs, 3 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs del clima, meteorología y condiciones ambientales**

- **Dirección Meteorológica de Chile - Climatología** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://climatologia.meteochile.gob.cl/application/index/menuTematicoJson](https://climatologia.meteochile.gob.cl/application/index/menuTematicoJson)
  - 📝 Datos meteorológicos en tiempo real y registros históricos de estaciones automáticas en Chile
  - **Endpoints:**
    - ✅ 🔑 `200` `JSON` `GET` [`https://climatologia.meteochile.gob.cl/application/servicios/getEstacion/330020?usuario=correo@correo.cl&token=apiKey_personal`](https://climatologia.meteochile.gob.cl/application/servicios/getEstacion/330020?usuario=correo@correo.cl&token=apiKey_personal) — Datos meteorológicos en tiempo real e históricos

- **WIS-Chile - Clima y Agua** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://wischile.meteochile.gob.cl/oapi](https://wischile.meteochile.gob.cl/oapi)
  - 📜 [OpenAPI Spec](https://wischile.meteochile.gob.cl/oapi/openapi)
  - 📝 API OGC (OGC API - Features) de la Dirección Meteorológica de Chile con colecciones de datos climáticos, agroclimáticos y de estaciones de la red nacional
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://wischile.meteochile.gob.cl/oapi/openapi`](https://wischile.meteochile.gob.cl/oapi/openapi) — Documento OpenAPI de la API OGC
    - ✅ `200` `JSON` `GET` [`https://wischile.meteochile.gob.cl/oapi/collections`](https://wischile.meteochile.gob.cl/oapi/collections) — Listado de colecciones de datos disponibles (observaciones, pronósticos, variables agroclimáticas)

[⬆ Volver al índice](../../../README.md)
