<a id="cat-notifications"></a>

# 📢 Alertas y Notificaciones (4 APIs · 1 portal · 8 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de alertas tempranas, emergencias y comunicaciones oficiales**

- **CSN - Centro Sismológico Nacional** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://eew.csn.uchile.cl/](https://eew.csn.uchile.cl/)
  - 📝 API FDSN Web Services del Centro Sismológico Nacional con datos sísmicos en tiempo real, estaciones y disponibilidad
  - **Endpoints:**
    - ✅ `200` `HTML` `GET` [`https://eew.csn.uchile.cl/fdsnws/station/1/`](https://eew.csn.uchile.cl/fdsnws/station/1/) — Información de estaciones sismológicas de la red del CSN vía FDSNWS
    - ✅ `200` `HTML` `GET` [`https://eew.csn.uchile.cl/fdsnws/dataselect/1/`](https://eew.csn.uchile.cl/fdsnws/dataselect/1/) — Descarga de datos sísmicos en formato MiniSEED vía FDSNWS
    - ✅ `200` `HTML` `GET` [`https://eew.csn.uchile.cl/fdsnws/availability/1/`](https://eew.csn.uchile.cl/fdsnws/availability/1/) — Disponibilidad de datos sísmicos por estación vía FDSNWS

- **Sismos en Chile** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://sismosenchile.cl/](https://sismosenchile.cl/)
  - 📝 API JSON con recompilado de los ultimos sismos de Chile (CSN) con estadisticas
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://sismosenchile.cl/api/earthquakes/recent?limit=10`](https://sismosenchile.cl/api/earthquakes/recent?limit=10) — Ultimos sismos registrados. Parametros: limit
    - ✅ `200` `JSON` `GET` [`https://sismosenchile.cl/api/earthquakes/stats`](https://sismosenchile.cl/api/earthquakes/stats) — Estadisticas generales: total de sismos, sismos de hoy, magnitud maxima

- **Temblores 24** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://temblores24.cl/](https://temblores24.cl/)
  - 📝 Mapa de sismos en tiempo real basado en el Centro Sismologico Nacional, con endpoint JSON de sismos
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`https://temblores24.cl/api/sismos`](https://temblores24.cl/api/sismos) — Listado de sismos con campos: count, campos, data

- **XORCL - API Sismología** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://github.com/xorcl/api-sismo](https://github.com/xorcl/api-sismo)
  - 📝 API pública de sismología con sismos recientes e históricos en Chile
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.xor.cl/sismo/recent`](https://api.xor.cl/sismo/recent) — Lista de sismos recientes en Chile. Filtro opcional: ?magnitude=5
    - ✅ `200` `JSON` `GET` [`https://api.xor.cl/sismo/historic/20100227`](https://api.xor.cl/sismo/historic/20100227) — Sismos históricos por fecha (YYYYMMDD). Filtro opcional: ?magnitude=5

- **SENAPRED - Servicio Nacional de Prevención y Respuesta ante Desastres (ex-ONEMI)** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.senapred.gob.cl](https://www.senapred.gob.cl)
  - 📝 Portal de alertas y emergencias del sistema nacional de protección civil de Chile. Sucesor de ONEMI (Ley 21.364).
  - 🗂️ Catálogo web con datos (sin endpoint de API)

[⬆ Volver al índice](../../../README.md)
