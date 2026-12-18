<a id="cat-utilities"></a>

# 🔧 Servicios Básicos (2 APIs · 1 dataset · 2 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de servicios básicos, energía y telecomunicaciones**

- **Coordinador Eléctrico Nacional** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://portal.api.coordinador.cl/](https://portal.api.coordinador.cl/)
  - 📝 APIs del Coordinador Eléctrico Nacional (operación, SIP, mercados, medidas). Requiere registro gratuito en el portal y API Key u OpenID; las APIs públicas (SIP) se activan de inmediato sin aprobación
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://operacion.api.coordinador.cl/reportes/v3/generation`](https://operacion.api.coordinador.cl/reportes/v3/generation) — Clasificación de generación del sistema OpReal (Gerencia de Operaciones). Requiere API Key del portal

- **DGA - Red Hidrométrica Nacional** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://dga.mop.gob.cl/servicios-de-informacion](https://dga.mop.gob.cl/servicios-de-informacion)
  - 📝 Servicio de mapas ArcGIS de la Dirección General de Aguas con estaciones fluviométricas y niveles de alerta de caudales, actualizado cada 15-60 minutos. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://rest-sit.mop.gob.cl/arcgis/rest/services/DGA/ALERTAS/MapServer/0/query?where=1%3D1&returnCountOnly=true&f=pjson`](https://rest-sit.mop.gob.cl/arcgis/rest/services/DGA/ALERTAS/MapServer/0/query?where=1%3D1&returnCountOnly=true&f=pjson) — Conteo de estaciones fluviométricas con nivel de alerta. Acepta parámetros where, outFields y returnGeometry para consultas completas

- **SISS - Superintendencia de Servicios Sanitarios** ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://datos.siss.cl](https://datos.siss.cl)
  - 📝 Datos abiertos sanitarios: calidad del agua, coberturas, sanciones y planes de desarrollo.
  - 📥 Datos descargables desde el sitio (sin endpoint de API)

[⬆ Volver al índice](../../../README.md)
