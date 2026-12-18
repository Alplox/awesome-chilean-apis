<a id="cat-transport"></a>

# 🚌 Transporte y Tránsito (11 APIs · 1 portal · 30 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de transporte público, tránsito y movilidad urbana**

- **Chilenvíos - API Multi-courier** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://chilenvios.cl/](https://chilenvios.cl/)
  - 📝 API de envíos multi-courier para Chile: Starken, Chilexpress y Bluexpress en una sola integración JSON
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://multicourier.p.rapidapi.com/quote`](https://multicourier.p.rapidapi.com/quote) — Cotizacion multi-courier (POST /quote): Starken, Chilexpress, Bluexpress. Hospedada en RapidAPI, requiere x-rapidapi-key

- **Chilexpress Developers - API Logística** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.wschilexpress.com/](https://developers.wschilexpress.com/)
  - 📝 API REST de Chilexpress para integración logística: cotización de envíos, generación de órdenes de transporte, seguimiento (tracking), coberturas y georeferenciación de direcciones. Requiere registro y TCC
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://services.wschilexpress.com/georeference/api/v1/regions`](https://services.wschilexpress.com/georeference/api/v1/regions) — Listado de regiones con cobertura. Base georeference: tambien expone comunas, calles, numeraciones y oficinas de entrega
    - ✅ 🔑 `404` `auth_required` `POST` [`https://services.wschilexpress.com/rating/api/v1.0/rates/courier`](https://services.wschilexpress.com/rating/api/v1.0/rates/courier) — Tarificacion de envios courier (POST). Requiere header Ocp-Apim-Subscription-Key. Existe variante /rates/business para tarifas empresariales
    - ✅ 🔑 `400` `Other` `POST` [`https://services.wschilexpress.com/transport-orders/api/v1.0/transport-orders`](https://services.wschilexpress.com/transport-orders/api/v1.0/transport-orders) — Generacion y consulta de ordenes de transporte (OT) y etiquetas (POST). Requiere header Ocp-Apim-Subscription-Key

- **CorreosChile Developers** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.correos.cl/](https://developers.correos.cl/)
  - 📝 APIs oficiales de CorreosChile (SOAP v1 y REST v2): tarifificación, cobertura, regiones y comunas, sucursales, admisión de envíos, etiquetas y trazabilidad. Requiere ser cliente y credenciales de integración
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://cert-apib2bv2.correos.cl:8000/servicios`](https://cert-apib2bv2.correos.cl:8000/servicios) — Consulta los servicios disponibles del cliente (ambiente de certificación documentado). Requiere header Authorization

- **GetAPI Chile - Vehículos y Peajes** ![Active](https://img.shields.io/badge/12_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://getapi.cl/planes/)
  - 🌐 [https://getapi.cl/docs/](https://getapi.cl/docs/)
  - 📝 API REST para consulta de vehículos chilenos (patente, tasación, VIN, recalls, alertas por robo) y cálculo de costos de peajes en autopistas de Chile
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/plate/{plate}`](https://chile.getapi.cl/v1/vehicles/plate/{plate}) — Retorna datos del vehículo: marca, modelo, año, motor, transmisión, resultados de revisión técnica
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/appraisal/{plate}`](https://chile.getapi.cl/v1/vehicles/appraisal/{plate}) — Retorna tasación fiscal, precio usado y precio retoma del vehículo
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/vin/{vin}`](https://chile.getapi.cl/v1/vehicles/vin/{vin}) — Decodifica un número VIN de 17 caracteres (PRO)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/recall/{vin}`](https://chile.getapi.cl/v1/vehicles/recall/{vin}) — Retorna campañas de recall asociadas a un VIN
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/stolen/{patente}`](https://chile.getapi.cl/v1/vehicles/stolen/{patente}) — Consulta si un vehículo tiene alerta por robo (PRO)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/vehicles/stolen/latest`](https://chile.getapi.cl/v1/vehicles/stolen/latest) — Retorna los vehículos robados más recientes (PRO)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/tollroutes/api/route-cost`](https://chile.getapi.cl/v1/tollroutes/api/route-cost) — Calcula costo de peajes entre dos ciudades origen/destino
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/tollroutes/api/highways`](https://chile.getapi.cl/v1/tollroutes/api/highways) — Lista todas las autopistas disponibles en Chile
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/tollroutes/api/categories`](https://chile.getapi.cl/v1/tollroutes/api/categories) — Lista las categorías de vehículos (LIVIANO, PESADO)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://chile.getapi.cl/v1/tollroutes/api/locations`](https://chile.getapi.cl/v1/tollroutes/api/locations) — Lista las ciudades disponibles como origen/destino
    - ✅ 🔑 `404` `auth_required` `POST` [`https://chile.getapi.cl/v1/tollroutes/api/calculate-by-path`](https://chile.getapi.cl/v1/tollroutes/api/calculate-by-path) — Calcula peajes desde un recorrido GPS
    - ✅ 🔑 `404` `auth_required` `POST` [`https://chile.getapi.cl/v1/tollroutes/api/route-cost-by-coords`](https://chile.getapi.cl/v1/tollroutes/api/route-cost-by-coords) — Calcula peajes entre dos coordenadas GPS

- **Red Metropolitana de Movilidad** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.red.cl/](https://www.red.cl/)
  - 📝 API REST pública del sistema de transporte Red Metropolitana de Santiago: servicios de bus y paradas; complementa los datos abiertos GTFS del transporte público (~380 servicios, 136 estaciones de Metro, 11.000+ paraderos)
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.red.cl/restservice_v2/rest/getservicios/all`](https://www.red.cl/restservice_v2/rest/getservicios/all) — Listado JSON con los códigos de todos los servicios de bus de la Red Metropolitana de Movilidad
    - ✅ `200` `JSON` `GET` [`https://www.red.cl/restservice_v2/rest/getparadas/all`](https://www.red.cl/restservice_v2/rest/getparadas/all) — Listado JSON de paraderos del sistema con sus coordenadas y servicios asociados

- **Kupos / Turbus - API de pasajes** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://www.turbus.cl/](https://www.turbus.cl/)
  - 📝 API JSON de la plataforma Kupos que alimenta la venta de pasajes de Turbus: datos maestros de la tienda y ciudades de origen/destino.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://prod-turbus.kupos.cl/api/masters.json`](https://prod-turbus.kupos.cl/api/masters.json) — Bancos, monedas, medios de pago y parámetros de la tienda
    - ✅ `200` `JSON` `GET` [`https://prod-turbus.kupos.cl/api/uniq_cities`](https://prod-turbus.kupos.cl/api/uniq_cities) — Ciudades de origen/destino con su id interno
    - ✅ `200` `JSON` `GET` [`https://prod-turbus.kupos.cl/api/operator_uniq_cities`](https://prod-turbus.kupos.cl/api/operator_uniq_cities) — Ciudades servidas por los operadores (incluye destinos internacionales)

- **Observatorio Logístico - API de Datos Logísticos** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://filesprod.observatoriologistico.cl/assets/frontend-graficos/api-datastream-docs/datastreams_api_docs.html](https://filesprod.observatoriologistico.cl/assets/frontend-graficos/api-datastream-docs/datastreams_api_docs.html)
  - 📝 API RESTful pública del Ministerio de Transportes con datos de logística y comercio exterior de Chile: puertos, carga aérea, ferroviaria, carretera, indicadores. Sin autenticación, 100 req/min
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.observatoriologistico.cl/api/v1/datastreams/lists`](https://www.observatoriologistico.cl/api/v1/datastreams/lists) — Obtiene una lista paginada de todos los datastreams disponibles en el sistema con información básica y URLs para acceder a sus datos y metadatos
    - ✅ `200` `JSON` `GET` [`https://www.observatoriologistico.cl/api/v1/datastreams/C010/metadata`](https://www.observatoriologistico.cl/api/v1/datastreams/C010/metadata) — /datastreams/{code}/metadata. Obtiene los metadatos de un datastream específico con información sobre la estructura de datos, variables disponibles y descripciones detalladas
    - ✅ `200` `JSON` `GET` [`https://www.observatoriologistico.cl/api/v1/datastreams/C010/data`](https://www.observatoriologistico.cl/api/v1/datastreams/C010/data) — /datastreams/{code}/data. Obtiene los datos de un datastream específico con opciones avanzadas de paginación, filtrado dinámico y ordenamiento

- **Recorrido.cl - API de ciudades** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.recorrido.cl/](https://www.recorrido.cl/)
  - 📝 API JSON del comparador de pasajes de bus Recorrido.cl: catálogo de ciudades por país con coordenadas e ids, usado por su buscador.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.recorrido.cl/api/v2/es/cities?country=chile`](https://www.recorrido.cl/api/v2/es/cities?country=chile) — Listado de ciudades de Chile con id, nombre, coordenadas y país

- **Shipit - API de Logística** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.shipit.cl/](https://developers.shipit.cl/)
  - 📝 API de logística para ecommerce: múltiples couriers, cotización, seguimiento, inventario y fulfillment
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.shipit.cl/`](https://api.shipit.cl/) — API REST: ventas, envíos, seguimiento, cotización, couriers, inventario, webhooks

- **Starken - API de Envíos** ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://starken.cl/integraciones](https://starken.cl/integraciones)
  - 📝 API REST y SOAP para envíos a todo Chile: cotización, generación de órdenes de flete y seguimiento
  - **Endpoints:**
    - ❌ 🔑 `0` `error` `GET` [`https://gateway.starken.cl/`](https://gateway.starken.cl/) — API REST: cotización, ciudades, agencias, órdenes de flete

- **XorCl Red - Transporte de Santiago** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://github.com/xorcl/api-red](https://github.com/xorcl/api-red)
  - 📝 API comunitaria (Go, GPL-3.0) que consulta los sitios oficiales de Red y Metro. Solo el estado de la red de Metro responde actualmente; paraderos (400) y saldo bip! (500) fallan por cambios en los sitios de origen. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.xor.cl/red/metro-network`](https://api.xor.cl/red/metro-network) — Estado en vivo de la red de Metro según la página oficial (issues, time, lines por línea; 0 operativa, 1 cerrada temporal, 2 no habilitada, 3 accesos cerrados). lines viene vacío cuando no hay incidentes

- **Carabineros de Chile - Tránsito** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.carabineros.cl/transparencia-proactiva/seguridad-vial](https://www.carabineros.cl/transparencia-proactiva/seguridad-vial)
  - 📝 Transparencia Proactiva de Carabineros de Chile: reportes mensuales de siniestros viales, accidentes, personas y vehículos en XLSX.
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://www.carabineros.cl/documentos/85/descargar`](https://www.carabineros.cl/documentos/85/descargar) — Reporte OS2 de siniestros viales de octubre 2026 en XLSX (~205 KB); el enlace cambia con cada publicación mensual

[⬆ Volver al índice](../../../README.md)
