<a id="cat-government"></a>

# 🏛️ Gobierno y Datos Públicos (26 APIs · 7 datasets · 4 portales · 84 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs gubernamentales, datos abiertos y servicios del Estado**

- **datos.gob.cl - Portal de Datos Abiertos** ![Active](https://img.shields.io/badge/6_endpoints-active-brightgreen)
  - 🌐 [https://datos.gob.cl/guide_faq](https://datos.gob.cl/guide_faq)
  - 📝 Catálogo central de datasets públicos del Estado chileno, implementado sobre CKAN
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://datos.gob.cl/api/3/action/package_list`](https://datos.gob.cl/api/3/action/package_list) — Listado de todos los datasets disponibles
    - ✅ `200` `JSON` `GET` [`https://datos.gob.cl/api/3/action/package_search`](https://datos.gob.cl/api/3/action/package_search) — Búsqueda avanzada en el catálogo de datasets con parámetros: q, rows, start
    - ✅ `409` `Other` `GET` [`https://datos.gob.cl/api/action/datastore_search`](https://datos.gob.cl/api/action/datastore_search) — Consulta de datos de un recurso del DataStore. Parámetros: resource_id (obligatorio), limit, offset, q, records_format
    - ✅ `400` `Other` `GET` [`https://datos.gob.cl/api/action/datastore_search_sql`](https://datos.gob.cl/api/action/datastore_search_sql) — Consulta de datos del DataStore mediante SQL. Parámetro: sql (obligatorio)
    - ✅ `200` `JSON` `GET` [`https://datos.gob.cl/api/3/action/tag_list`](https://datos.gob.cl/api/3/action/tag_list) — Lista todas las etiquetas (tags) del catálogo de datos
    - ✅ `200` `HTML` `GET` [`https://datos.gob.cl/dataset/farmacias-en-chile`](https://datos.gob.cl/dataset/farmacias-en-chile) — Farmacias del país con turnos nocturnos

- **Ley Chile - Biblioteca del Congreso Nacional** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.bcn.cl/leychile/leychile-api-doc/leychile-api-doc](https://www.bcn.cl/leychile/leychile-api-doc/leychile-api-doc)
  - 📜 [OpenAPI Spec](https://www.bcn.cl/leychile/leychile-api-doc/assets/leychile-api-doc-v1.yaml)
  - 📝 API REST de leyes, proyectos de ley y normas jurídicas chilenas del Congreso Nacional, con autenticación mediante API-Key
  - **Endpoints:**
    - ✅ 🔑 `200` `HTML` `GET` [`https://www.bcn.cl/leychile/api/v1`](https://www.bcn.cl/leychile/api/v1) — API REST con autenticación API-Key para acceder a normas, leyes y documentos jurídicos

- **Datos BCN - Linked Data Legislativo** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://datos.bcn.cl/es/documentacion](https://datos.bcn.cl/es/documentacion)
  - 📝 Datos abiertos de la Biblioteca del Congreso Nacional vía Linked Open Data: consultas SPARQL de leyes, proyectos de ley y sesiones parlamentarias, sin autenticación
  - **Endpoints:**
    - ✅ `200` `HTML` `GET` [`https://datos.bcn.cl/sparql`](https://datos.bcn.cl/sparql) — Consulta SPARQL de normas, proyectos de ley y sesiones parlamentarias (Accept: application/json)
    - ✅ `200` `JSON` `GET` [`https://datos.bcn.cl/recurso/cl/ley/330/datos.json`](https://datos.bcn.cl/recurso/cl/ley/330/datos.json) — Acceso directo a recursos en JSON/RDF. Patrón: /recurso/cl/{tipo}/{path}/datos.{format}

- **ChileAtiende** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://www.chileatiende.gob.cl/desarrolladores](https://www.chileatiende.gob.cl/desarrolladores)
  - 📝 API REST del Portal de Servicios del Estado, con fichas de trámites, servicios (instituciones) y sucursales en formato JSON o XML, requiere access_token
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://www.chileatiende.gob.cl/api/fichas`](https://www.chileatiende.gob.cl/api/fichas) — Lista todas las fichas con paginación y búsqueda por texto. Para obtener por ID: GET /api/fichas/{id}
    - ✅ 🔑 `403` `auth_required` `GET` [`https://www.chileatiende.gob.cl/api/servicios`](https://www.chileatiende.gob.cl/api/servicios) — Lista todos los servicios que publican en el portal. Para obtener por ID: GET /api/servicios/{id}
    - ✅ 🔑 `403` `auth_required` `GET` [`https://www.chileatiende.gob.cl/api/sucursales`](https://www.chileatiende.gob.cl/api/sucursales) — Lista todas las sucursales, con filtro opcional por oficinas móviles. Para obtener por ID: GET /api/sucursales/{id}

- **ChileCompra - Mercado Público** ![Active](https://img.shields.io/badge/4_endpoints-active-brightgreen)
  - 🌐 [https://www.chilecompra.cl/api/](https://www.chilecompra.cl/api/)
  - 📝 API de la plataforma de compras públicas del Estado chileno
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?fecha=02022014&ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844`](https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?fecha=02022014&ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844) — Licitaciones diarias, por código, diarias por estado, por día, por estado y día, por código de organismo público o proveedor
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api2.mercadopublico.cl/`](https://api2.mercadopublico.cl/) — Permite obtener, de forma estructurada y paginada, la información publicada en el mecanismo Compra Ágil de Mercado Público
    - ✅ `200` `JSON` `GET` [`https://api.mercadopublico.cl/servicios/v1/publico/ordenesdecompra.json?codigo=2097-241-SE14&ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844`](https://api.mercadopublico.cl/servicios/v1/publico/ordenesdecompra.json?codigo=2097-241-SE14&ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844) — Órdenes de compra diarias, de compra por código, de compra diarias por estado, de compra por día, de compra por estado y día, de compra por código de organismo público o proveedor
    - ✅ `200` `JSON` `GET` [`https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarComprador?ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844`](https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarComprador?ticket=F8537A18-6766-4DEF-9E59-426B4FEE2844) — Lista todos los organismos públicos de la plataforma Mercado Público

- **Feriados Chile**
  - 🌐 [https://feriados-cl.netlify.app](https://feriados-cl.netlify.app)
  - 📝 API de feriados oficiales para Chile con datos actualizados
  - **Endpoints:**
    - ❌ `404` `empty` `GET` [`https://feriados-cl.netlify.app/holidays/2026`](https://feriados-cl.netlify.app/holidays/2026) — Feriados oficiales de Chile años 2026-2027

- **INE - Instituto Nacional de Estadísticas** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.ine.gob.cl/simel/guia-de-uso](https://www.ine.gob.cl/simel/guia-de-uso)
  - 📝 Datos demográficos, económicos y sociales de Chile, incluyendo censos y proyecciones de población
  - **Endpoints:**
    - ✅ `200` `CSV` `GET` [`https://sdmx.ine.gob.cl/rest/data/CL01,DF_TAT_SEXO,1.0?format=csv`](https://sdmx.ine.gob.cl/rest/data/CL01,DF_TAT_SEXO,1.0?format=csv) — SDMX REST API

- **Chile Abierto** ![Active](https://img.shields.io/badge/5_endpoints-active-brightgreen)
  - 🌐 [https://www.chileabierto.cl/api](https://www.chileabierto.cl/api)
  - 📝 API pública con indicadores comunales de Chile: economía, demografía, educación, salud, seguridad, medio ambiente y gobierno. No requiere autenticación, 60 req/min
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`https://chileabierto.cl/api/v1/comunas`](https://chileabierto.cl/api/v1/comunas) — Retorna listado de todas las comunas con datos básicos. Filtros: region, search
    - ✅ `301` `redirect` `GET` [`https://chileabierto.cl/api/v1/comunas/13101`](https://chileabierto.cl/api/v1/comunas/13101) — Retorna datos de una comuna específica con todos sus indicadores. Parámetro: code
    - ✅ `301` `redirect` `GET` [`https://chileabierto.cl/api/v1/indicators`](https://chileabierto.cl/api/v1/indicators) — Retorna listado de todos los indicadores disponibles con metadatos. Filtro: category
    - ✅ `301` `redirect` `GET` [`https://chileabierto.cl/api/v1/indicators/poverty_rate_pct`](https://chileabierto.cl/api/v1/indicators/poverty_rate_pct) — Retorna metadatos de un indicador con valores de todas las comunas. Parámetro: code
    - ✅ `301` `redirect` `GET` [`https://chileabierto.cl/api/v1/compare?comunas=13101,13119&indicators=crime_rate_per_100k,poverty_rate_pct`](https://chileabierto.cl/api/v1/compare?comunas=13101,13119&indicators=crime_rate_per_100k,poverty_rate_pct) — Compara 2+ comunas en múltiples indicadores. Parámetros: comunas, indicators

- **DataEstado - API de Autoridades del Estado** ![Active](https://img.shields.io/badge/7_endpoints-active-brightgreen)
  - 🌐 [https://dataestado.cl/docs](https://dataestado.cl/docs)
  - 📜 [OpenAPI Spec](https://api.dataestado.cl/swagger/json)
  - 📝 API pública con datos históricos y actuales de autoridades del Estado chileno: ministros, subsecretarios, gobiernos, ministerios desde 1990. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/health`](https://api.dataestado.cl/health) — Devuelve estado de la API, nombre del servicio y timestamp en formato ISO 8601
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/v1/autoridades`](https://api.dataestado.cl/v1/autoridades) — Listado completo de ministros y subsecretarios registrados, con filtro opcional por gobierno (ej: ?gobierno=Boric)
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/v1/gobiernos`](https://api.dataestado.cl/v1/gobiernos) — Gobiernos disponibles, presidentes y rangos presidenciales desde 1990
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/v1/ministerios`](https://api.dataestado.cl/v1/ministerios) — Ministerios vigentes con autoridades actuales y códigos internos
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/v1/personas`](https://api.dataestado.cl/v1/personas) — Listado de personas registradas en el sistema, con posibilidad de filtro por diferentes criterios
    - ✅ `200` `JSON` `GET` [`https://api.dataestado.cl/v1/autoridades/estadisticas`](https://api.dataestado.cl/v1/autoridades/estadisticas) — Estadísticas agregadas de autoridades agrupadas por gobierno
    - ✅ `400` `Other` `GET` [`https://api.dataestado.cl/v1/search?q=&limit=20`](https://api.dataestado.cl/v1/search?q=&limit=20) — Búsqueda de datos en el sistema por diferentes criterios

- **BaseAPI - Infraestructura Tributaria** ![Active](https://img.shields.io/badge/11_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://baseapi.cl#precios)
  - 🌐 [https://baseapi.cl](https://baseapi.cl)
  - 📜 [OpenAPI Spec](https://api.baseapi.cl/openapi-client.json)
  - 📝 API REST tributaria con datos del SII, Previred y Tesorería: consulta RCV, DTEs, contribuyentes, cesiones; emisión de boletas de honorarios y facturación electrónica. Servicio disponible hasta el 11 de diciembre de 2026 solo para suscripciones de pago activas
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/contribuyente/11111111-1`](https://api.baseapi.cl/v1/sii/contribuyente/11111111-1) — Razón social, giro, dirección y situación tributaria de un contribuyente
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/rcv`](https://api.baseapi.cl/v1/sii/rcv) — Registro de Compras y Ventas mensual y anual del SII
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/boletas`](https://api.baseapi.cl/v1/sii/boletas) — Boletas de Honorarios Electrónicas (BHE) recibidas y BTE emitidas, con detalle y PDF
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/dte/emitidos`](https://api.baseapi.cl/v1/sii/dte/emitidos) — Facturas y documentos emitidos por período
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/dte/recibidos`](https://api.baseapi.cl/v1/sii/dte/recibidos) — Facturas de proveedores con detalle e ítems
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/cesiones`](https://api.baseapi.cl/v1/sii/cesiones) — Registro Electrónico de Cesión de Créditos (factoring)
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/sii/verificar`](https://api.baseapi.cl/v1/sii/verificar) — Validación de comprobantes y facturas de terceros contra el SII (anti-fraude)
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/previred/deudas`](https://api.baseapi.cl/v1/previred/deudas) — Deudas previsionales, certificados AFP y planillas pagadas de Previred
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/tgr/cartola`](https://api.baseapi.cl/v1/tgr/cartola) — Cartola fiscal, certificado de deuda y convenios de Tesorería
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.baseapi.cl/v1/riesgo/boletin-concursal`](https://api.baseapi.cl/v1/riesgo/boletin-concursal) — Procedimientos de insolvencia (Ley 20.720): búsqueda, detalle y PDF oficial
    - ✅ 🔑 `404` `auth_required` `POST` [`https://api.baseapi.cl/v1/dte/emitir`](https://api.baseapi.cl/v1/dte/emitir) — Emisión de facturas afectas (33), exentas (34) y guías de despacho (52)

- **CNE - API de Combustibles**
  - 🌐 [https://apidocs.cne.cl/](https://apidocs.cne.cl/)
  - 📝 API gratuita (con registro) de la Comisión Nacional de Energía con datos de precios de combustibles en Chile: bencina, gas, parafina y estaciones de servicio a nivel nacional
  - **Endpoints:**
    - ❌ 🔑 `0` `error` `GET` [`https://api.tramites.cne.cl/api/v1/bencina`](https://api.tramites.cne.cl/api/v1/bencina) — Datos de estaciones de servicio y precios de combustibles vehiculares. Requiere registro gratuito en api.tramites.cne.cl/register

- **DataInnovación - InnovaChile CORFO** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://datainnovacion.cl/api](https://datainnovacion.cl/api)
  - 📝 API REST con datos públicos de más de 10.300 proyectos beneficiados por InnovaChile/CORFO. Permite consultar el portafolio de proyectos de I+D+i empresarial con filtros por código, beneficiario, tipo de intervención, estado y año
  - **Endpoints:**
    - ✅ 🔑 `400` `Other` `GET` [`https://datainnovacion.cl/api/v1/proyectos`](https://datainnovacion.cl/api/v1/proyectos) — Consulta del portafolio de proyectos. Parámetros: filter[codigo], filter[rut_beneficiario], filter[tipo_intervencion], filter[estado_data], filter[sostenible], filter[año_adjudicacion], limit. Requiere token JWT público en header Authorization

- **BIDAT - Banco Integrado de Datos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://bidat.gob.cl/](https://bidat.gob.cl/)
  - 📝 Datos abiertos del Ministerio de Desarrollo Social y Familia: información social, económica y de inversión pública
  - **Endpoints:**
    - ✅ `200` `HTML` `GET` [`https://bidat.gob.cl/datos-abiertos`](https://bidat.gob.cl/datos-abiertos) — Descarga de datos sociales y de inversión pública del Ministerio

- **Cámara de Diputados - Datos Abiertos Legislativos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.camara.cl/transparencia/datosAbiertos.aspx](https://www.camara.cl/transparencia/datosAbiertos.aspx)
  - 📝 Portal de datos abiertos de la Cámara de Diputados de Chile: sesiones, votaciones, proyectos de ley, diputados y transparencia activa. API SOAP/REST
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://opendata.camara.cl/wscamaradiputados.asmx?WSDL`](https://opendata.camara.cl/wscamaradiputados.asmx?WSDL) — WSDL del servicio SOAP de datos abiertos de la Cámara: diputados vigentes, períodos y votaciones

- **Senado de Chile - Datos Abiertos Legislativos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.senado.cl/transparencia/datos-abiertos-legislativos](https://www.senado.cl/transparencia/datos-abiertos-legislativos)
  - 📝 Portal de datos abiertos del Senado de Chile: senadores, sesiones, proyectos de ley, votaciones y transparencia activa
  - **Endpoints:**
    - ✅ `403` `auth_required` `GET` [`https://tramitacion.senado.cl/wspublico/senadores_vigentes.php`](https://tramitacion.senado.cl/wspublico/senadores_vigentes.php) — Servicio público XML con el listado de senadores vigentes; protegido por WAF Cloudflare frente a clientes automatizados

- **Observa MinCiencia - Datos Abiertos del Ministerio de Ciencia** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://observa.minciencia.gob.cl/](https://observa.minciencia.gob.cl/)
  - 📝 API pública de datos abiertos del Ministerio de Ciencia, Tecnología, Conocimiento e Innovación de Chile. Contiene conjuntos de datos de investigación, innovación e indicadores científicos. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.observa.minciencia.gob.cl/api/datosabiertos/`](https://api.observa.minciencia.gob.cl/api/datosabiertos/) — Listado de conjuntos de datos abiertos del Ministerio de Ciencia. Retorna metadata completa de cada dataset
    - ✅ `200` `HTML` `GET` [`https://api.observa.minciencia.gob.cl/api/datosabiertos/download/?uuid=337e0a01-4e23-4574-bd0c-02ab2f9606a0`](https://api.observa.minciencia.gob.cl/api/datosabiertos/download/?uuid=337e0a01-4e23-4574-bd0c-02ab2f9606a0) — Descarga directa de un dataset por UUID. Patrón: /api/datosabiertos/download/?uuid={uuid}
    - ✅ `301` `redirect` `GET` [`https://api.observa.minciencia.gob.cl/api/indicadores/`](https://api.observa.minciencia.gob.cl/api/indicadores/) — Indicadores de ciencia, tecnología, conocimiento e innovación. Incluye datos de exportaciones, I+D, patentes y más

- **Presupuesto Abierto - DIPRES** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://presupuestoabierto.gob.cl/](https://presupuestoabierto.gob.cl/)
  - 📝 Plataforma de DIPRES y Hacienda con la ejecución presupuestaria transaccional del Gobierno Central por institución, proveedor y honorarios, con descargas CSV y JSON por vista. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.presupuestoabierto.gob.cl/api/v1/providers/96987050-9`](https://api.presupuestoabierto.gob.cl/api/v1/providers/96987050-9) — Ficha de un proveedor o receptor de recursos del Estado por RUT (ejemplo: 96987050-9). Patrón: /api/v1/providers/{rut}
    - ✅ `200` `JSON` `GET` [`https://api.presupuestoabierto.gob.cl/api/v1/data/pagos?group-by=[%22partida%22,%22capitulo%22,%22area%22]&where={%22periodo%22:2026}`](https://api.presupuestoabierto.gob.cl/api/v1/data/pagos?group-by=[%22partida%22,%22capitulo%22,%22area%22]&where={%22periodo%22:2026}) — Consulta de pagos del Gobierno Central agrupados por partida, capítulo y área para el periodo 2026. Retorna JSON con totales y detalles de pagos

- **InfoLobby - Datos Abiertos Ley de Lobby** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.infolobby.cl/DatosAbiertos](https://www.infolobby.cl/DatosAbiertos)
  - 📝 Datos abiertos de la Ley Nº 20.730 de Lobby, operados por el Consejo para la Transparencia: ontología RDF/SPARQL con audiencias, viajes y donativos del Estado bajo estándares W3C de Web Semántica
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`http://datos.infolobby.cl/sparql`](http://datos.infolobby.cl/sparql) — Consulta SPARQL sobre la ontología de la ley de lobby (~294M tripletas en el grafo http://datos.infolobby.cl/infolobby). Para resultados en JSON enviar `Accept: application/sparql-results+json`; un GET sin ese header devuelve el formulario HTML de Virtuoso. Documentación oficial: infolobby.cl/DatosAbiertos

- **ODEPA - Datos Abiertos Silvoagropecuarios** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://datos.odepa.gob.cl](https://datos.odepa.gob.cl)
  - 📝 Portal CKAN de datos abiertos de la Oficina de Estudios y Políticas Agrarias (ODEPA) con precios, comercio exterior y catastro frutícola del sector silvoagropecuario chileno
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://datos.odepa.gob.cl/api/3/action/package_list`](https://datos.odepa.gob.cl/api/3/action/package_list) — Lista todos los datasets publicados en el catálogo CKAN
    - ✅ `200` `JSON` `GET` [`https://datos.odepa.gob.cl/api/3/action/package_search?q=precios`](https://datos.odepa.gob.cl/api/3/action/package_search?q=precios) — Búsqueda en el catálogo con parámetros q, rows y start

- **ClaveÚnica - Identidad Digital del Estado** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://accounts.claveunica.gob.cl](https://accounts.claveunica.gob.cl)
  - 📝 Proveedor de identidad digital OpenID Connect / OAuth 2.0 del Estado chileno para autenticar ciudadanos en servicios públicos y privados
  - **Endpoints:**
    - ✅ 🔑 `302` `redirect` `GET` [`https://accounts.claveunica.gob.cl/openid/authorize`](https://accounts.claveunica.gob.cl/openid/authorize) — Inicio del flujo de autorización. Requiere client_id, response_type=code, scope y redirect_uri; redirige al login de ClaveÚnica
    - ✅ 🔑 `405` `Other` `POST` [`https://accounts.claveunica.gob.cl/openid/token`](https://accounts.claveunica.gob.cl/openid/token) — Canjea el authorization code por access_token e id_token
    - ✅ 🔑 `401` `auth_required` `GET` [`https://accounts.claveunica.gob.cl/openid/userinfo`](https://accounts.claveunica.gob.cl/openid/userinfo) — Datos del usuario autenticado (RUN, nombre, correo) a partir del access token obtenido en /openid/token

- **SENCE - Servicio Nacional de Capacitación y Empleo** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.sence.gob.cl](https://www.sence.gob.cl)
  - 📝 Web service SOAP del SENCE para la interoperación con sistemas de capacitación (declaración jurada y gestor intermedio LMS-SIC)
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://srvinterop.sence.cl/WsDJO/WsGCAOtic.svc?wsdl`](https://srvinterop.sence.cl/WsDJO/WsGCAOtic.svc?wsdl) — Definición WSDL del servicio SOAP de Declaración Jurada. El consumo del servicio requiere credenciales institucionales

- **Chile en Cifras - API de Datos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://chileencifras.cl/api-datos](https://chileencifras.cl/api-datos)
  - 📜 [OpenAPI Spec](https://www.chileencifras.cl/api-datos-openapi.json)
  - 📝 API de datos públicos agregados de Chile por región y comuna con fuente y año: censo, municipios, empresas, finanzas municipales, agro, incendios y más; los datasets requieren llave personal gratuita
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.chileencifras.cl/api/datos/v1/`](https://www.chileencifras.cl/api/datos/v1/) — Lista de conjuntos de datos disponibles (sin llave); cada conjunto se consulta en /api/datos/v1/{recurso} con X-API-Key

- **Observatorio Público - API de Indicadores** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://observatoriopublico.cl/datos/api](https://observatoriopublico.cl/datos/api)
  - 📜 [OpenAPI Spec](https://observatoriopublico.cl/api/v1/openapi.json)
  - 📝 API abierta con 270 indicadores de Chile para las 346 comunas, las 16 regiones y el país: gasto municipal, censo, presupuestos, compras públicas, salud, agua y movilidad, cada dato con fuente y licencia
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://observatoriopublico.cl/api/v1/index.json`](https://observatoriopublico.cl/api/v1/index.json) — Lista de recursos publicados y fecha de generación
    - ✅ `200` `JSON` `GET` [`https://observatoriopublico.cl/api/v1/chile.json`](https://observatoriopublico.cl/api/v1/chile.json) — Todos los indicadores con dato para Chile y su serie completa

- **Rielx** ![Active](https://img.shields.io/badge/4_endpoints-active-brightgreen)
  - 🌐 [https://rielx.ai/devs](https://rielx.ai/devs)
  - 📜 [OpenAPI Spec](https://rielx.ai/openapi.json)
  - 📝 API REST y servidor MCP para consultar registros públicos estructurados de Chile (empresas SII/RES, combustibles CNE, carreras MiFuturo, Bonos PAD Fonasa, indicadores macro y compras públicas) con fuente oficial y período
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://rielx.ai/api/cl/fuels?comuna=nunoa&fuel=93&limit=10`](https://rielx.ai/api/cl/fuels?comuna=nunoa&fuel=93&limit=10) — Precios actualizados de combustibles por estación y comuna desde CNE Bencina en Línea
    - ✅ `200` `JSON` `GET` [`https://rielx.ai/api/cl/education/careers?q=Medicina&exact=true&limit=10`](https://rielx.ai/api/cl/education/careers?q=Medicina&exact=true&limit=10) — Ingresos medianos, empleabilidad y aranceles de carreras de educación superior en Chile (MINEDUC MiFuturo)
    - ✅ `200` `JSON` `GET` [`https://rielx.ai/api/cl/health-insurance/pad?limit=10`](https://rielx.ai/api/cl/health-insurance/pad?limit=10) — Aranceles, bonificación y copago fijo de prestaciones PAD de FONASA
    - ✅ `200` `JSON` `GET` [`https://rielx.ai/api/cl/chile-hoy/v2`](https://rielx.ai/api/cl/chile-hoy/v2) — Series económicas y pulso mensual de Chile (BCCh, INE, CEN, CMF, ODEPA y compras públicas)

- **API MISP del CSIRT Nacional** ![Active](https://img.shields.io/badge/10_endpoints-active-brightgreen)
  - 🌐 [https://apimisp.csirt.gob.cl/docs](https://apimisp.csirt.gob.cl/docs)
  - 📜 [OpenAPI Spec](https://apimisp.csirt.gob.cl/openapi.json)
  - 📝 API de la plataforma MISP del CSIRT Nacional para consultar IoC (IPs, dominios, hashes, URLs, archivos, correos de phishing) y datos de grupos de amenaza (APT) y TTPs MITRE. Requiere credenciales: POST /token entrega un JWT Bearer válido por 60 minutos
  - **Endpoints:**
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/token`](https://apimisp.csirt.gob.cl/token) — Obtiene un JWT Bearer (60 minutos) a partir de usuario y contraseña
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/ip_amenazas`](https://apimisp.csirt.gob.cl/ioc/ip_amenazas) — IPs asociadas a amenazas en un rango de fechas; filtro opcional por amenaza (APT o malware)
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/dominios`](https://apimisp.csirt.gob.cl/ioc/dominios) — Dominios sospechosos en un rango de fechas; filtro opcional por TLD
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/hashes`](https://apimisp.csirt.gob.cl/ioc/hashes) — Hashes de archivos asociados a amenazas; filtro opcional por amenaza
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/urls`](https://apimisp.csirt.gob.cl/ioc/urls) — URLs sospechosas en un rango de fechas
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/archivos`](https://apimisp.csirt.gob.cl/ioc/archivos) — Nombres de archivos asociados a amenazas junto con sus hashes (MD5, SHA1, SHA256, SHA512, ssdeep)
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ioc/correos_phishing`](https://apimisp.csirt.gob.cl/ioc/correos_phishing) — Direcciones de correo asociadas a phishing con IPs, asunto y URLs relacionadas
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/apt/info`](https://apimisp.csirt.gob.cl/apt/info) — Descripción, alias y código MITRE de grupos de amenaza (APT), filtrable por nombre
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/apt/ttp`](https://apimisp.csirt.gob.cl/apt/ttp) — TTPs (MITRE ATT&CK) utilizados por grupos de amenaza
    - ✅ 🔑 `405` `Other` `POST` [`https://apimisp.csirt.gob.cl/ttp/info`](https://apimisp.csirt.gob.cl/ttp/info) — Información de técnicas y herramientas MITRE por ID (T####, S####) o palabra clave

- **API de Alertas del CSIRT Nacional** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://csirt.gob.cl](https://csirt.gob.cl)
  - 📝 API pública de alertas de ciberseguridad del CSIRT Nacional (ANCI): vulnerabilidades, campañas fraudulentas e IoCs asociados (URLs, IPs, hashes, correos), en JSON y TLP:CLEAR
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://csirt.gob.cl/api/v1/alerts/`](https://csirt.gob.cl/api/v1/alerts/) — Alertas publicadas con IoCs, CVEs, productos afectados y mitigación; paginación con limit/offset

- **Consejo para la Transparencia - Datos Abiertos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.consejotransparencia.cl/datos-abiertos/](https://www.consejotransparencia.cl/datos-abiertos/)
  - 📝 Repositorio de datos abiertos del Consejo para la Transparencia (CPLT): casos, reclamos, estudios y bases de fiscalización en CSV y XML
  - **Endpoints:**
    - ✅ `200` `CSV` `GET` [`https://consejotransparencia.cl/transparencia_activa/datoabierto/archivosFiscalizacion/BBDD_ENF_2019.csv`](https://consejotransparencia.cl/transparencia_activa/datoabierto/archivosFiscalizacion/BBDD_ENF_2019.csv) — Base de datos de la Encuesta Nacional de Funcionarios del sector público, edición 2019 (~1 MB)

- **Energía Abierta - CNE** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://energiaabierta.cl/](https://energiaabierta.cl/)
  - 📝 Plataforma de datos abiertos del sector energético de Chile de la Comisión Nacional de Energía (CNE): estadísticas de electricidad, hidrocarburos, ERNC y balance energético, con descargas públicas en ZIP y SharePoint
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://energiaabierta.cl/wp-json/wp/v2/datasets-estadistica`](https://energiaabierta.cl/wp-json/wp/v2/datasets-estadistica) — Listado JSON de los datasets estadísticos publicados por la plataforma, con su categoría, organismo y enlace a cada ficha

- **SERVIU - Servicios de Vivienda y Urbanización** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.serviu.cl](https://www.serviu.cl)
  - 📝 Portales de los Servicios de Vivienda y Urbanización (SERVIU), dentro del sitio del Ministerio de Vivienda y Urbanismo.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **Plataforma Ley de Lobby** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.leylobby.gob.cl](https://www.leylobby.gob.cl)
  - 📝 Plataforma pública de la Ley de Lobby: audiencias, viajes y donativos registrados por los organismos del Estado.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **Registro Civil e Identificación** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.registrocivil.cl](https://www.registrocivil.cl)
  - 📝 Sitio del Registro Civil e Identificación: obtención de certificados y trámites en línea.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **Servel - Servicio Electoral** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.servel.cl](https://www.servel.cl)
  - 📝 Resultados electorales preliminares e históricos, consulta de datos electorales y padrones, publicados como archivos descargables
  - **Endpoints:**
    - ✅ `200` `XML` `GET` [`https://www.servel.cl/wp-content/uploads/2026/10/DATOS_PADRON_DEFINITIVO_1988-2009.xlsx`](https://www.servel.cl/wp-content/uploads/2026/10/DATOS_PADRON_DEFINITIVO_1988-2009.xlsx) — Datos del padrón electoral definitivo 1988-2009 en XLSX (~62 KB)

- **Poder Judicial - Consulta de Causas** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.pjud.cl](https://www.pjud.cl)
  - 📝 Consulta pública de causas judiciales de Chile en el sitio del Poder Judicial.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **Contraloría General de la República - Datos Abiertos** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://contraloria.cl/multisite/datos-abiertos](https://contraloria.cl/multisite/datos-abiertos)
  - 📝 Datos abiertos de la gestión institucional de la Contraloría: bases de auditorías y fiscalizaciones, contabilidad del Estado y personal, descargables en ZIP.
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://www.contraloria.cl/multisite/datos-abiertos/reportes/auditorias-fiscalizaciones/bases/Municipalidades_2020_2024_04022025.zip`](https://www.contraloria.cl/multisite/datos-abiertos/reportes/auditorias-fiscalizaciones/bases/Municipalidades_2020_2024_04022025.zip) — Base de auditorías y fiscalizaciones a municipalidades 2020-2024 (ZIP, ~3,8 MB)
    - ✅ `200` `Other` `GET` [`https://www.contraloria.cl/multisite/datos-abiertos/reportes/auditorias-fiscalizaciones/bases/No_Municipales_2020_2025_04022025.zip`](https://www.contraloria.cl/multisite/datos-abiertos/reportes/auditorias-fiscalizaciones/bases/No_Municipales_2020_2025_04022025.zip) — Base de auditorías y fiscalizaciones a organismos no municipales 2020-2025 (ZIP, ~4,6 MB)

- **Diario Oficial de la República de Chile** ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.diariooficial.interior.gob.cl](https://www.diariooficial.interior.gob.cl)
  - 📝 Publicación oficial de leyes, decretos, avisos y sociedades constituidas, modificadas o disueltas.
  - 📥 Datos descargables desde el sitio (sin endpoint de API)

- **SINIM - Sistema Nacional de Información Municipal** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://datos.sinim.gov.cl](https://datos.sinim.gov.cl)
  - 📝 Datos municipales de Chile: finanzas, gasto, personal y gestión de las municipalidades, usado por proyectos como Chile en Cifras.
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://datos.sinim.gov.cl/download/evolucion_presupuestaria_antes_de_nuble.zip`](https://datos.sinim.gov.cl/download/evolucion_presupuestaria_antes_de_nuble.zip) — Datos de evolución presupuestaria municipal (ZIP, ~75 KB)

- **Servicio Civil - Datos Abiertos** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://datosabiertos.serviciocivil.cl](https://datosabiertos.serviciocivil.cl)
  - 📝 Datasets abiertos del Servicio Civil sobre empleo público: nombramientos, cargos, convocatorias y desiertos, en CSV.
  - **Endpoints:**
    - ✅ `200` `CSV` `GET` [`https://reporte.serviciocivil.cl/wp-content/uploads/datasets/adp_nombramientos.csv`](https://reporte.serviciocivil.cl/wp-content/uploads/datasets/adp_nombramientos.csv) — Nombramientos en el servicio público (~1,3 MB)
    - ✅ `200` `CSV` `GET` [`https://reporte.serviciocivil.cl/wp-content/uploads/datasets/adp_cargos.csv`](https://reporte.serviciocivil.cl/wp-content/uploads/datasets/adp_cargos.csv) — Cargos del servicio público (~540 KB)

[⬆ Volver al índice](../../../README.md)
