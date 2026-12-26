<a id="cat-business"></a>

# 💼 Negocios y Comercio (35 APIs · 61 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de comercio, licitaciones, pagos y registro de empresas**

- **API Gateway CL** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.apigateway.cl/](https://www.apigateway.cl/)
  - 📝 API REST con acceso a datos del SII, Previred, TGR y más fuentes oficiales de Chile
  - **Endpoints:**
    - ✅ 🔑 `200` `JSON` `GET` [`https://www.apigateway.cl/docs/api`](https://www.apigateway.cl/docs/api) — Consulta SII, Previred, TGR y otras fuentes oficiales

- **Apipay - Orquestador de Pagos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://apipay.cl/](https://apipay.cl/)
  - 📝 Startup chilena: orquestador de medios de pago, recargas telefónicas, criptomonedas y transferencias. API REST para integración
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.apipay.cl/`](https://api.apipay.cl/) — Orquestador de pagos: múltiples medios de pago y transferencias

- **Bsale - API Punto de Venta** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://docs.bsale.dev/](https://docs.bsale.dev/)
  - 📝 API REST para integración con Bsale: facturación electrónica, inventario, clientes y e-commerce para PyMEs en Chile
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.bsale.io/v1/`](https://api.bsale.io/v1/) — API REST para gestión de ventas, inventario y facturación

- **Chapi - Verificación de Antecedentes** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://chapi.cl/docs/api](https://chapi.cl/docs/api)
  - 📜 [OpenAPI Spec](https://chapi.cl/openapi.yaml)
  - 📝 API pública de verificación de antecedentes KYC/KYB en Chile a partir del RUT: causas judiciales, sanciones internacionales, PEP y score de riesgo
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://app.chapi.cl/api/check/22222222-2`](https://app.chapi.cl/api/check/22222222-2) — Recupera el Check más reciente del RUT en el mes calendario; requiere token en Authorization o cookie de sesión

- **ComexChile - API de Comercio Exterior** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://comexchile.cl/api](https://comexchile.cl/api)
  - 📝 API REST de comercio exterior chileno para cálculos de importación y exportación, landed cost, cotización de fletes, acuerdos comerciales y pruebas de origen, con fuentes y nivel de certeza
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://comexchile.cl/api/v1/countries`](https://comexchile.cl/api/v1/countries) — Listado de países con sus acuerdos comerciales y resumen de guía
    - ✅ `200` `JSON` `GET` [`https://comexchile.cl/api/v1/sources`](https://comexchile.cl/api/v1/sources) — Fuentes de datos y tasas versionadas usadas por los cálculos

- **DUODTE - API Facturación Electrónica SII** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://duodte.cl/api-docs.html](https://duodte.cl/api-docs.html)
  - 📝 API REST para integración con el SII de Chile: emisión de facturas, boletas, notas de crédito, guías de despacho y cesión de documentos. Respaldo automático y PDF
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.duodte.cl/v1/dte`](https://api.duodte.cl/v1/dte) — Emisión de documentos tributarios electrónicos al SII

- **Facturador Pulsando - API Facturación Electrónica SII** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://docs.facturador.pulsandotech.cl/](https://docs.facturador.pulsandotech.cl/)
  - 📝 API REST completa para emisión y consulta de DTEs chilenos: facturas, boletas, notas de crédito/débito, guías de despacho. Multi-RUT, RCV, folios (CAF), webhooks, sandbox gratuito, integración MCP/IA. OpenAPI 1.3
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.facturador.pulsandotech.cl/api/public/v1/dte`](https://api.facturador.pulsandotech.cl/api/public/v1/dte) — Emisión de DTEs al SII con estados asíncronos. Soporta factura (33/34), boleta (39/41), NC (61/56), ND (55/46), GD (52)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.facturador.pulsandotech.cl/api/public/v1/rcv`](https://api.facturador.pulsandotech.cl/api/public/v1/rcv) — Consulta y sincronización del Registro de Compras y Ventas desde el SII
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.facturador.pulsandotech.cl/api/public/v1/contribuyentes`](https://api.facturador.pulsandotech.cl/api/public/v1/contribuyentes) — Consulta de contribuyente en el padrón del SII

- **Falabella Chile - API de tiendas y configuración** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.falabella.com/falabella-cl](https://www.falabella.com/falabella-cl)
  - 📝 API del frontend de Falabella Chile: zonas de despacho por comuna y configuración pública de funcionalidades.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.falabella.com/s/geo/v2/districts/cl?politicalId=default`](https://www.falabella.com/s/geo/v2/districts/cl?politicalId=default) — Comuna, región y zonas de cobertura de despacho
    - ✅ `200` `JSON` `GET` [`https://www.falabella.com/s/commerce-config/v1/FACL/commerce-config/merged?namespace=web`](https://www.falabella.com/s/commerce-config/v1/FACL/commerce-config/merged?namespace=web) — Flags y toggles públicos del frontend

- **feriados.io - Motor de Calendario Operativo LATAM** ![Active](https://img.shields.io/badge/6_endpoints-active-brightgreen) [![freemium](https://img.shields.io/badge/freemium-orange)](https://feriados.io/pricing)
  - 🌐 [https://feriados.io/docs](https://feriados.io/docs)
  - 📝 API REST con feriados, días hábiles y calendarios personalizados para 11 países LATAM. Plan Free: 1,000 req/mes. Para Chile: feriados civiles, religiosos y regionales
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.feriados.io/v1/countries`](https://api.feriados.io/v1/countries) — Lista los países soportados con sus códigos ISO y nombres
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.feriados.io/v1/CL/holidays/{year}`](https://api.feriados.io/v1/CL/holidays/{year}) — Retorna los feriados de Chile para un año específico (incluye regionales)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.feriados.io/v1/CL/is-business-day/{date}`](https://api.feriados.io/v1/CL/is-business-day/{date}) — Indica si una fecha es día hábil (Free: limitado a 90 días adelante)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.feriados.io/v1/CL/next-holiday`](https://api.feriados.io/v1/CL/next-holiday) — Retorna el próximo feriado en el calendario chileno
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.feriados.io/v1/CL/calendar/{year}`](https://api.feriados.io/v1/CL/calendar/{year}) — Retorna el calendario anual completo (cada día marcado como hábil o feriado)
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.feriados.io/v1/CL/business-days/add`](https://api.feriados.io/v1/CL/business-days/add) — Calcula fecha sumando o restando días hábiles desde una fecha base (plan Developer+)

- **Fintoc - Pagos por Transferencia** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://docs.fintoc.com/reference/introduction](https://docs.fintoc.com/reference/introduction)
  - 📝 API REST para iniciación de pagos mediante transferencias bancarias, tarjetas y conciliación de movimientos
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.fintoc.com/v1/payment_intents`](https://api.fintoc.com/v1/payment_intents) — Intentos de pago via API v1. Requiere header Authorization Bearer con secret key; sin key responde 401

- **Floid - API Registro Civil Chile** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.floid.io/servicios/api-registro-civil](https://www.floid.io/servicios/api-registro-civil)
  - 📝 API para verificación de identidad contra el Registro Civil de Chile: validación de RUT y vigencia de cédula
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/civil_registry/validate_id`](https://api.floid.app/cl/civil_registry/validate_id) — Validación de cédula de identidad chilena contra el Registro Civil

- **Flow - Pagos Online** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.flow.cl/api](https://developers.flow.cl/api)
  - 📜 [OpenAPI Spec](https://developers.flow.cl/es-openApiFlow.yaml)
  - 📝 API REST de plataforma de pagos online chilena para pagos con tarjetas de crédito y débito
  - **Endpoints:**
    - ✅ 🔑 `301` `redirect` `POST` [`https://www.flow.cl/api`](https://www.flow.cl/api) — Pagos con tarjetas de crédito y débito

- **Impish API - Vigencia Documento Identidad** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://impishapi.com/vigencia-documento-identidad/](https://impishapi.com/vigencia-documento-identidad/)
  - 📜 [OpenAPI Spec](https://impishapi.com/assets/downloads/regcivil.yml)
  - 📝 API SaaS para consultar vigencia de cédula de identidad o pasaporte chileno. Conexión directa con Registro Civil. CLP$5 por consulta, 10 gratis/hora
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://regcivil.impish.top/query`](https://regcivil.impish.top/query) — Vigencia de cedula/pasaporte via POST (run + tipo y numero de documento). Key por correo; tier gratuito limita 10 req/hora por IP. Verificado manualmente: POST sin key devuelve 400 INVALID_PARAM

- **Jumpseller - API de E-commerce** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://jumpseller.com/support/api/](https://jumpseller.com/support/api/)
  - 📜 [OpenAPI Spec](https://api.jumpseller.com/swagger.json)
  - 📝 API REST de la plataforma chilena de e-commerce Jumpseller para gestionar productos, pedidos, clientes, envíos y promociones; autenticación por API key o HTTP Basic
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api.jumpseller.com/v1/products.json`](https://api.jumpseller.com/v1/products.json) — Productos de la tienda. Requiere login y API token (o api key en query param)

- **Khipu - Pagos Online** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://www.khipu.com/page/tarifas-instantaneos-chile)
  - 🌐 [https://docs.khipu.com/products](https://docs.khipu.com/products)
  - 📝 APIs de Khipu: Pagos Instantáneos, Pagos Automáticos y Open Finance para acceder a información bancaria
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://payment-api.khipu.com/v3/banks`](https://payment-api.khipu.com/v3/banks) — Convierte transferencias bancarias en pagos digitales
    - ✅ 🔑 `405` `Other` `POST` [`https://payment-api.khipu.com/v1/automatic-payment/subscription`](https://payment-api.khipu.com/v1/automatic-payment/subscription) — Automatiza cobros recurrentes
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.khipu.com/v1/cl/banking/business`](https://api.khipu.com/v1/cl/banking/business) — Open Finance Khipu: datos bancarios de empresas en Chile. Requiere credenciales de partner; el gateway solo enruta rutas exactas

- **Kushki - Pagos Globales** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://www.kushkipagos.com/api-integracion-pagos-kushki)
  - 🌐 [https://api-docs.kushkipagos.com/](https://api-docs.kushkipagos.com/)
  - 📝 API de pagos globales con recepción en moneda local, multi-medio de pago en cada país
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `POST` [`https://api.kushkipagos.com`](https://api.kushkipagos.com) — Pagos globales con múltiples medios de pago

- **Makio** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://makio.cl/desarrolladores](https://makio.cl/desarrolladores)
  - 📜 [OpenAPI Spec](https://makio.cl/openapi.json)
  - 📝 API REST y servidor MCP para cotizar y encargar impresiones 3D en Chile a partir de un archivo STL, 3MF, OBJ o STEP, con precios en CLP y despacho por comuna. El uso de la API no tiene costo; las impresiones se pagan
  - **Endpoints:**
    - ✅ `GET` [`https://makio.cl/api/v1/galeria`](https://makio.cl/api/v1/galeria) — Modelos del catálogo con material, color y parámetros configurables
    - ✅ `GET` [`https://makio.cl/api/v1/relieve`](https://makio.cl/api/v1/relieve) — Cerros, volcanes y otros lugares de Chile con latitud, longitud, altura, región y ancho del terreno en km

- **MercadoLibre Chile** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://developers.mercadolibre.com/](https://developers.mercadolibre.com/)
  - 📝 API REST del marketplace MercadoLibre para Chile: productos, pedidos, envíos, usuarios. OAuth 2.0
  - **Endpoints:**
    - ✅ 🔑 `200` `JSON` `GET` [`https://api.mercadolibre.com/sites/MLC`](https://api.mercadolibre.com/sites/MLC) — API del marketplace para Chile (MLC). Endpoints de items, categorías, pedidos, etc

- **Mercado Pago Chile - API de Pagos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://www.mercadopago.cl/developers/es](https://www.mercadopago.cl/developers/es)
  - 📝 API de pagos para Chile: Checkout API, pagos recurrentes, Checkout Pro. Base URL: api.mercadopago.com
  - **Endpoints:**
    - ✅ 🔑 `405` `Other` `POST` [`https://api.mercadopago.com/v1/payments`](https://api.mercadopago.com/v1/payments) — API de pagos: creación de pagos, consultas, reembolsos. Autenticación vía Access Token

- **Nubox - API de Facturación y Gestión** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.nubox.com/](https://developers.nubox.com/)
  - 📝 API REST de Nubox para emisión de documentos tributarios electrónicos, compras, boletas y recaudación, orientada a contadores y PYMES chilenas
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api.pyme.nubox.com/nbxpymapi-environment-pyme/v1`](https://api.pyme.nubox.com/nbxpymapi-environment-pyme/v1) — Base URL de producción de la API Pyme. Requiere token de autenticación
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.pyme.nubox.com/nbxpymapi-environment-pyme/v1/sales/`](https://api.pyme.nubox.com/nbxpymapi-environment-pyme/v1/sales/) — Listado y gestión de documentos de venta emitidos

- **OpenFactura - API Facturación Electrónica Haulmer** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://docsapi-openfactura.haulmer.com/](https://docsapi-openfactura.haulmer.com/)
  - 📝 API RESTful de Haulmer para facturación electrónica al SII: emisión de facturas (33), boletas (39), notas de crédito (61), guías de despacho (52) y más. Entorno de desarrollo gratuito con CAF simulado. Rate limit: 3 req/s, 100 req/min
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.haulmer.com/v2/dte/document`](https://api.haulmer.com/v2/dte/document) — Emisión de documentos tributarios electrónicos al SII. Devuelve XML, PDF, timbre y resolución
    - ✅ 🔑 `401` `auth_required` `POST` [`https://dev-api.haulmer.com/v2/dte/document`](https://dev-api.haulmer.com/v2/dte/document) — Entorno de desarrollo gratuito para pruebas de integración sin cuenta

- **Paris.cl - API del frontend** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://www.paris.cl/](https://www.paris.cl/)
  - 📝 API REST del frontend de Paris.cl (Cencosud): configuración global, regiones y comunas con cobertura y modales informativos.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/GetParisGlobalConfig`](https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/GetParisGlobalConfig) — Menús, features y parámetros públicos de búsqueda del sitio
    - ✅ `200` `JSON` `GET` [`https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/geo/cities`](https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/geo/cities) — Regiones de Chile con sus comunas e ids
    - ✅ `200` `JSON` `GET` [`https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/GetModales`](https://be-paris-backend-cl-bff-browser.ccom.paris.cl/global/GetModales) — Contenido de modales publicados (cambios, devoluciones, etc.)

- **PayU Latam - API de Pagos Chile** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://developers.payulatam.com/](https://developers.payulatam.com/)
  - 📝 API de procesamiento de pagos para Chile: tarjetas de crédito/débito, transferencias bancarias vía Khipu, y otros medios de pago
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://sandbox.api.payulatam.com/payments-api/4.0/service/es/CHL`](https://sandbox.api.payulatam.com/payments-api/4.0/service/es/CHL) — Procesamiento de pagos: tarjetas, transferencias Khipu, y otros medios en Chile

- **Reqlut** ![Active](https://img.shields.io/badge/8_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://reqlut.com/api/v3/doc](https://reqlut.com/api/v3/doc)
  - 📜 [OpenAPI Spec](https://reqlut.com/api/v3/doc.json)
  - 📝 API REST para integración con el ecosistema de empleabilidad universitaria Reqlut. Los catálogos de referencia (países, regiones, comunas, carreras, sectores) son públicos; el resto requiere token institucional.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/countries`](https://reqlut.com/api/v3/countries) — Catálogo de países soportados por la plataforma
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/regions`](https://reqlut.com/api/v3/regions) — Regiones de Chile con su id
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/townships`](https://reqlut.com/api/v3/townships) — Comunas de Chile con su id
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/careers`](https://reqlut.com/api/v3/careers) — Catálogo de carreras profesionales y técnicas
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/jobareas`](https://reqlut.com/api/v3/jobareas) — Áreas funcionales para clasificar ofertas laborales
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/sectors`](https://reqlut.com/api/v3/sectors) — Sectores económicos de las empresas
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/contracttypes`](https://reqlut.com/api/v3/contracttypes) — Modalidades de contrato (indefinido, plazo fijo, obra o faena, otro)
    - ✅ `200` `JSON` `GET` [`https://reqlut.com/api/v3/workdaytypes`](https://reqlut.com/api/v3/workdaytypes) — Jornadas disponibles (completa, part-time, freelance, turno, flexible)

- **Reveniu - Suscripciones** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://reveniu.com/#rec237022060)
  - 🌐 [https://docs.reveniu.com](https://docs.reveniu.com)
  - 📝 API REST para gestión de cobro de suscripciones y pagos recurrentes en Chile. Documentación desactualizada (~4 años sin cambios)
  - **Endpoints:**
    - ✅ 🔑 `301` `redirect` `POST` [`https://production.reveniu.com/api/v1/plans`](https://production.reveniu.com/api/v1/plans) — Planes de suscripcion via POST con header Reveniu-Secret-Key. Verificado: sin key responde 401

- **Shinkansen Finance - Payouts API** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://shinkansen.finance/](https://shinkansen.finance/)
  - 📝 API de payouts y transferencias bancarias automáticas en Chile. Automatiza envíos de fondos con IA. Cámara de pagos autorizada por CMF
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.shinkansen.finance/v1/payouts`](https://api.shinkansen.finance/v1/payouts) — Envio de payouts via POST. Host actual segun docs oficiales (docs.shinkansen.tech); el antiguo api.shinkansen.tech tiene DNS roto

- **SimpleAPI - Facturación Electrónica SII** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) [![freemium](https://img.shields.io/badge/freemium-orange)](https://www.simpleapi.cl/)
  - 🌐 [https://www.simpleapi.cl/](https://www.simpleapi.cl/)
  - 📝 API REST y SDK .NET para integración con el SII: emisión de facturas, boletas, guías de despacho y cesiones. Gratuita hasta 500 req/mes
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `POST` [`https://www.simpleapi.cl/api/`](https://www.simpleapi.cl/api/) — Emisión de DTEs al SII. Requiere certificado digital y CAF autorizado

- **SimpleFactura - API Facturación Electrónica** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.simplefactura.cl/soluciones/desarrolladores](https://www.simplefactura.cl/soluciones/desarrolladores)
  - 📝 API de SimpleFactura (ChileSystems) para emitir DTE y boletas de honorarios, recuperar PDF y XML, administrar folios, clientes, productos y sucursales. Integración con el SII en un solo paso
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.simplefactura.cl/`](https://api.simplefactura.cl/) — Emisión de DTEs, boletas de honorarios, gestión de folios y clientes

- **Sodimac - API de tiendas y configuración** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.sodimac.cl/](https://www.sodimac.cl/)
  - 📝 API del frontend de Sodimac Chile (grupo Falabella): zonas de despacho por comuna y configuración pública del sitio.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.sodimac.cl/s/geo/v2/districts/cl?politicalId=default&store=so_com`](https://www.sodimac.cl/s/geo/v2/districts/cl?politicalId=default&store=so_com) — Comuna, región y zonas de despacho
    - ✅ `200` `JSON` `GET` [`https://www.sodimac.cl/s/commerce-config/v1/FACL/commerce-config/merged?namespace=sodimac_web`](https://www.sodimac.cl/s/commerce-config/v1/FACL/commerce-config/merged?namespace=sodimac_web) — Flags de funcionalidades del frontend

- **SRE - Servicio de Registro de Empresas** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://sre.cl](https://sre.cl)
  - 📝 API pública de consulta de empresas chilenas por RUT con datos publicados por el SII (razón social, actividades económicas, resolución y giro), con token gratuito de 200 consultas diarias
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://sre.cl/api/company_info?token=token_publico&rut=76883241-2&actualizado=False`](https://sre.cl/api/company_info?token=token_publico&rut=76883241-2&actualizado=False) — Consulta individual por RUT. El token se envía como query param. También admite POST para consultas masivas (hasta 100 RUTs) y búsqueda por razón social

- **TeNotifico - Monitoreo de Normativa Chilena** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://tenotifico.cl/api-docs](https://tenotifico.cl/api-docs)
  - 📝 API REST para consultar desde software propio los temas monitoreados en SAG, Diario Oficial, Aduanas y SII, con historial y cambios detectados
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api.tenotifico.cl/v1`](https://api.tenotifico.cl/v1) — Base URL de la API. Requiere API key; la documentación está en tenotifico.cl/api-docs

- **Tottus - API de tiendas y configuración** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.tottus.cl/](https://www.tottus.cl/)
  - 📝 API del frontend de Tottus (grupo Walmart Chile): zonas de despacho por comuna y configuración pública del sitio.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.tottus.cl/s/geo/v2/districts/cl?politicalId=default&store=to_com&getAllZones=true`](https://www.tottus.cl/s/geo/v2/districts/cl?politicalId=default&store=to_com&getAllZones=true) — Comuna, región y zonas de despacho de la tienda Tottus
    - ✅ `200` `JSON` `GET` [`https://www.tottus.cl/s/commerce-config/v1/FACL/commerce-config/merged?namespace=tottus_web`](https://www.tottus.cl/s/commerce-config/v1/FACL/commerce-config/merged?namespace=tottus_web) — Flags de funcionalidades del frontend

- **Transbank - Webpay** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.transbankdevelopers.cl](https://www.transbankdevelopers.cl)
  - 📝 API REST de Webpay Plus para pagos con tarjeta de crédito y débito en Chile, con integración en línea (Oneclick, Transbank Onepay y Mall)
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://webpay3g.transbank.cl/rswebpaytransaction/api/webpay/v1.2/transactions`](https://webpay3g.transbank.cl/rswebpaytransaction/api/webpay/v1.2/transactions) — Creación de transacciones Webpay (requiere Tbk-Api-Key-Id y Tbk-Api-Key-Secret)

- **Tupana - API Facturación Electrónica SII** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.tupana.ai/api-factura](https://www.tupana.ai/api-factura)
  - 📜 [OpenAPI Spec](https://docs.tupana.ai/api-reference/openapi-v2.json)
  - 📝 API REST que replica el facturador MiPyme del SII: emisión de facturas, boletas, notas de crédito y más. Multicredencial, webhooks, 100% programable
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.tupana.ai/v1/`](https://api.tupana.ai/v1/) — Facturación electrónica al SII: emisión de DTEs, consultas y webhooks

- **Unimarc - API de catálogo** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.unimarc.cl/](https://www.unimarc.cl/)
  - 📝 API JSON de los BFF de Unimarc: árbol de categorías del catálogo y sugerencias de búsqueda populares.
  - **Endpoints:**
    - ✅ `403` `auth_required` `GET` [`https://bff-unimarc-web.unimarc.cl/bff-api/categories/2`](https://bff-unimarc-web.unimarc.cl/bff-api/categories/2) — Árbol de categorías del catálogo por id de categoría; responde 403 a clientes sin User-Agent de navegador
    - ✅ `403` `auth_required` `GET` [`https://bff-unimarc-ecommerce.unimarc.cl/catalog/suggestions/most-wanted`](https://bff-unimarc-ecommerce.unimarc.cl/catalog/suggestions/most-wanted) — Sugerencias de búsqueda populares; responde 403 a clientes sin User-Agent de navegador

[⬆ Volver al índice](../../../README.md)
