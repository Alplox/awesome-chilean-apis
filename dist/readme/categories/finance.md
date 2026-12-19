<a id="cat-finance"></a>

# 💰 Finanzas e Impuestos (26 APIs · 1 dataset · 1 portal · 57 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs del sistema financiero, tributario y mercado de capitales**

- **AllRatesToday** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://allratestoday.com/central-bank-rates-api/bcch/](https://allratestoday.com/central-bank-rates-api/bcch/)
  - 📝 Tipos de cambio oficiales publicados por el Banco Central de Chile (incluido USD/CLP) en JSON, con la fecha de publicación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://allratestoday.com/api/open/central-bank/bcch`](https://allratestoday.com/api/open/central-bank/bcch) — Última tabla oficial del BCCh con la fecha de los tipos de cambio

- **ApiPyme - API SII Chile** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://apipyme.cl/](https://apipyme.cl/)
  - 📝 API REST: Registro de Compras, Ventas, F29 y honorarios del SII. Datos actualizados cada 2 horas
  - **Endpoints:**
    - ✅ 🔑 `301` `redirect` `GET` [`https://apipyme.cl/api/v1/ventas/{periodo}`](https://apipyme.cl/api/v1/ventas/{periodo}) — Descarga del libro de ventas del SII con detalle de documentos tributarios
    - ✅ 🔑 `301` `redirect` `GET` [`https://apipyme.cl/api/v1/compras/{periodo}`](https://apipyme.cl/api/v1/compras/{periodo}) — Documentos recibidos consolidados para integración contable
    - ✅ 🔑 `301` `redirect` `GET` [`https://apipyme.cl/api/v1/f29/{periodo}`](https://apipyme.cl/api/v1/f29/{periodo}) — Datos del F29 declarado: IVA débito, crédito, ventas y compras afectas

- **Banco de Chile - API Store** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://sitiospublicos.bancochile.cl/api-store](https://sitiospublicos.bancochile.cl/api-store)
  - 📝 APIs del Banco de Chile: abonos en línea, saldos y movimientos. Transferencias 24/7 a otros bancos
  - **Endpoints:**
    - ✅ 🔑 `200` `HTML` `POST` [`https://sitiospublicos.bancochile.cl/api-store/abono-en-linea`](https://sitiospublicos.bancochile.cl/api-store/abono-en-linea) — Transferencias electrónicas automáticas desde cuentas de la empresa hacia clientes

- **Banco Central de Chile** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/doc_es.htm](https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/doc_es.htm)
  - 📝 Bases de Datos Estadísticos del Banco Central, con manuales y ejemplos en Python, R y C#
  - **Endpoints:**
    - ✅ 🔑 `200` `JSON` `GET` [`https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?user=123456789&pass=tuPassword&firstdate=YYYY-MM-DD&lastdate=YYYY-MM-DD&timeseries=codigodeserie&function=GetSeries`](https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?user=123456789&pass=tuPassword&firstdate=YYYY-MM-DD&lastdate=YYYY-MM-DD&timeseries=codigodeserie&function=GetSeries) — Bases de datos estadísticos con documentación y ejemplos

- **BCI API Market** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.bci.cl/apimarket](https://www.bci.cl/apimarket)
  - 📝 API Market del Banco BCI: APIs para notificaciones de movimientos en cuentas corrientes empresariales y widgets de consumo; requiere registro en el Portal de Desarrolladores y una subscription key
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `POST` [`https://apipartner.bci.cl/sandbox/v2/api-business-notifications/subscription`](https://apipartner.bci.cl/sandbox/v2/api-business-notifications/subscription) — Crea la suscripción del webhook de notificaciones de transferencias para una cuenta corriente empresarial (sandbox)
    - ✅ 🔑 `404` `auth_required` `POST` [`https://apipartner.bci.cl/sandbox/v2/api-business-notifications/simulations`](https://apipartner.bci.cl/sandbox/v2/api-business-notifications/simulations) — Simula una notificación de transferencia para probar el webhook en el entorno sandbox

- **Belvo - Open Finance API LATAM** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://belvo.com/](https://belvo.com/)
  - 📝 Open Banking API para Latinoamérica: datos bancarios, empleo y pagos. Soporta Chile, Brasil, México, Colombia
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `POST` [`https://api.belvo.com/`](https://api.belvo.com/) — Open Banking: aggregación de datos bancarios y pagos A2A

- **BICE Connect - Banking as a Service** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://banco.bice.cl/empresas/bice-connect](https://banco.bice.cl/empresas/bice-connect)
  - 📝 Banking as a Service del Banco BICE: APIs de pagos (payout), recaudación (payin) y datos financieros. Transferencias unitarias y masivas
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `POST` [`https://connect.bice.cl/api/v1/payout`](https://connect.bice.cl/api/v1/payout) — Transferencias bancarias: pagos de sueldos, envíos de dinero programados, dispersión de pagos

- **Boufin - Open Finance API** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://boufin.com/](https://boufin.com/)
  - 📝 API de datos financieros para Chile: conecta bancos, SII, TGR y AFP a través de endpoints estandarizados. Open Banking API para bancos y fintechs
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.boufin.com/`](https://api.boufin.com/) — API de datos financieros: cuentas bancarias, información tributaria (SII), TGR y AFP

- **Buda.com** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen)
  - 🌐 [https://api.buda.com/#la-api-de-buda-com](https://api.buda.com/#la-api-de-buda-com)
  - 📝 API REST del exchange de criptomonedas Buda.com, con órdenes, abonos e información del mercado en tiempo real
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://www.buda.com/api/v2/markets`](https://www.buda.com/api/v2/markets) — Endpoint público que devuelve la lista de todos los mercados disponibles en Buda, junto con la configuración de cada uno
    - ✅ `200` `JSON` `GET` [`https://www.buda.com/api/v2/tickers`](https://www.buda.com/api/v2/tickers) — Entrega la varianción del precio en el último día y en la última semana, junto con el precio de la última transacción (last_price) para cada mercado
    - ✅ 🔑 `403` `auth_required` `GET` [`https://www.buda.com/api/`](https://www.buda.com/api/) — Las llamadas privadas consisten en endpoints que acceden a información privada del usuario que las invocan, les permiten crear o cancelar órdenes o les permiten abonar o retirar dinero hacia o desde el exchange

- **CalculaChile - API de Parámetros** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://calculadorachile.cl/api-publica](https://calculadorachile.cl/api-publica)
  - 📜 [OpenAPI Spec](https://calculadorachile.cl/api/v1/openapi.json)
  - 📝 API pública JSON gratuita y sin API key con indicadores del Banco Central, parámetros laborales, tasas tributarias, comisiones de las AFP y feriados oficiales de Chile, bajo licencia CC BY 4.0
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://calculadorachile.cl/api/v1/parametros`](https://calculadorachile.cl/api/v1/parametros) — UF, UTM, dólar y euro observado, IPC, sueldo mínimo, topes imponibles, gratificación, IVA, retenciones de honorarios, comisiones AFP y próximo feriado

- **Chipax - Automatización Financiera Pymes** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.chipax.com/](https://www.chipax.com/)
  - 📝 Software de automatización financiera para pymes: sincroniza bancos y SII, conciliación automática, reportes
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.chipax.com/`](https://api.chipax.com/) — API de datos financieros: movimientos bancarios, DTEs del SII, conciliación

- **Clay - API Bancos, SII, Contabilidad e IA** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.clay.cl/apis-bancarias-y-sii](https://www.clay.cl/apis-bancarias-y-sii)
  - 📜 [OpenAPI Spec](https://api.clay.cl/openapi.json)
  - 📝 API REST: movimientos bancarios (14 bancos), DTEs del SII, asientos contables. Compatible con LLMs y agentes IA. Actualización cada 2 horas
  - **Endpoints:**
    - ✅ 🔑 `307` `redirect` `GET` [`https://api.clay.cl/`](https://api.clay.cl/) — API de datos financieros: bancos, SII, contabilidad. Un token para todas las empresas

- **CMF - Comisión para el Mercado Financiero** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://api.sbif.cl/index.html](https://api.sbif.cl/index.html)
  - 📝 Indicadores financieros, instituciones fiscalizadas y reportes del mercado financiero chileno
  - **Endpoints:**
    - ✅ 🔑 `422` `Other` `GET` [`https://api.sbif.cl/api-sbifv3/recursos_api/uf?formato=json`](https://api.sbif.cl/api-sbifv3/recursos_api/uf?formato=json) — Indicadores financieros históricos (UF, UTM, dólar, etc.). Requiere API key

- **CoinGecko** ![Active](https://img.shields.io/badge/4_endpoints-active-brightgreen) [![freemium](https://img.shields.io/badge/freemium-orange)](https://www.coingecko.com/en/api/pricing)
  - 🌐 [https://docs.coingecko.com/](https://docs.coingecko.com/)
  - 📝 API de datos de mercado de criptomonedas de CoinGecko: precios, volúmenes y capitalización en múltiples monedas fiat, incluido el peso chileno (CLP)
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=clp`](https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=clp) — Precio de una o más criptomonedas en una o más monedas fiat; el ejemplo consulta el precio de Bitcoin en pesos chilenos (CLP)
    - ✅ `200` `JSON` `GET` [`https://api.coingecko.com/api/v3/simple/supported_vs_currencies`](https://api.coingecko.com/api/v3/simple/supported_vs_currencies) — Lista las monedas de cotización soportadas por la API, entre ellas el peso chileno (clp)
    - ✅ `200` `JSON` `GET` [`https://api.coingecko.com/api/v3/coins/markets?vs_currency=clp&order=market_cap_desc&per_page=10&page=1`](https://api.coingecko.com/api/v3/coins/markets?vs_currency=clp&order=market_cap_desc&per_page=10&page=1) — Ranking de criptomonedas por capitalización con precios, volumen y variación cotizados en pesos chilenos (CLP)
    - ✅ `200` `JSON` `GET` [`https://api.coingecko.com/api/v3/exchanges/buda`](https://api.coingecko.com/api/v3/exchanges/buda) — Detalle del exchange chileno Buda: país, año de fundación, enlaces y puntajes de confianza

- **DolarApi.com** ![Active](https://img.shields.io/badge/7_endpoints-active-brightgreen)
  - 🌐 [https://cl.dolarapi.com](https://cl.dolarapi.com)
  - 📜 [OpenAPI Spec](https://cl.dolarapi.com/openapi.json)
  - 📝 API gratuita para obtener el precio del dólar y otras monedas en Chile
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones`](https://cl.dolarapi.com/v1/cotizaciones) — Cotización de todas las monedas disponibles en Chile (USD, EUR, BRL, ARS, UYU, etc.)
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones/usd`](https://cl.dolarapi.com/v1/cotizaciones/usd) — Cotización del Dólar estadounidense en Chile
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones/eur`](https://cl.dolarapi.com/v1/cotizaciones/eur) — Cotización del Euro en Chile
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones/brl`](https://cl.dolarapi.com/v1/cotizaciones/brl) — Cotización del Real brasileño en Chile
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones/ars`](https://cl.dolarapi.com/v1/cotizaciones/ars) — Cotización del Peso argentino en Chile
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/cotizaciones/uyu`](https://cl.dolarapi.com/v1/cotizaciones/uyu) — Cotización del Peso uruguayo en Chile
    - ✅ `200` `JSON` `GET` [`https://cl.dolarapi.com/v1/estado`](https://cl.dolarapi.com/v1/estado) — Estado actual de la API dolarapi.com para Chile

- **findic.cl** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://findic.cl/docs/](https://findic.cl/docs/)
  - 📝 API gratuita con indicadores económicos de Chile en JSON, resúmenes diarios y CSVs históricos
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`https://findic.cl/api`](https://findic.cl/api) — Indicadores económicos diarios e históricos

- **Fintual API** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://fintual.cl](https://fintual.cl)
  - 📝 API pública de Fintual para consultar fondos, activos, valores cuota e indicadores; la API privada permite gestionar metas y movimientos con token de usuario.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://fintual.cl/api/conceptual_assets`](https://fintual.cl/api/conceptual_assets) — Listado de fondos y series administrados por Fintual con símbolo, categoría, moneda y escala (JSON:API)

- **Floid - Open Finance API** ![Active](https://img.shields.io/badge/6_endpoints-active-brightgreen) [![paid](https://img.shields.io/badge/paid-red)](https://www.floid.io/pricing)
  - 🌐 [https://docs.floid.io](https://docs.floid.io)
  - 📝 API REST B2B para Open Finance en Chile, Perú y México: cuentas bancarias, tarjetas de crédito, créditos, ahorros y consent manager RDC30
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/bank/get_bank_accounts`](https://api.floid.app/cl/bank/get_bank_accounts) — Retorna las cuentas bancarias del usuario autenticado vía Open Finance
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/bank/get_credit_cards`](https://api.floid.app/cl/bank/get_credit_cards) — Retorna las tarjetas de crédito del usuario autenticado
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/consent_manager/create_consent`](https://api.floid.app/cl/consent_manager/create_consent) — Crea un consentimiento RDC30 para acceso a datos financieros del usuario
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.floid.app/cl/consent_manager/list_consents`](https://api.floid.app/cl/consent_manager/list_consents) — Lista todos los consentimientos activos del cliente
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/consent_manager/revoke_consent`](https://api.floid.app/cl/consent_manager/revoke_consent) — Revoca un consentimiento RDC30 existente
    - ✅ 🔑 `401` `auth_required` `POST` [`https://api.floid.app/cl/bank/get_loans`](https://api.floid.app/cl/bank/get_loans) — Retorna los créditos del usuario autenticado

- **Gears - API SII y Bancos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![paid](https://img.shields.io/badge/paid-red)
  - 🌐 [https://www.gears.cl/](https://www.gears.cl/)
  - 📜 [OpenAPI Spec](https://api.gears.cl/openapi.json)
  - 📝 API para conectar al SII y bancos de Chile: Libro IVA, boletas honorarios, F22/F29 y movimientos bancarios
  - **Endpoints:**
    - ✅ 🔑 `404` `auth_required` `GET` [`https://api.gears.cl/`](https://api.gears.cl/) — API de datos SII y bancarios: Libro IVA, honorarios, movimientos

- **Indicadores.cl - Indicadores Económicos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://indicadores.cl/api](https://indicadores.cl/api)
  - 📝 API gratuita de indicadores económicos chilenos (UF, dólar, UTM, IPC y previsionales) en JSON y CSV con los valores oficiales del día
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://indicadores.cl/api/v1/index.json`](https://indicadores.cl/api/v1/index.json) — Índice con la metadata de cada indicador y su serie de valores

- **Magnet Data - API de Datos Públicos Chilenos** ![Active](https://img.shields.io/badge/4_endpoints-active-brightgreen)
  - 🌐 [https://data.magnet.cl/](https://data.magnet.cl/)
  - 📜 [OpenAPI Spec](https://data.magnet.cl/api/schema/)
  - 📝 API gratuita con datos públicos de Chile: monedas (UF, USD, EUR, CLF a CLP), feriados, días hábiles, Isapres y AFP. Sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://data.magnet.cl/api/v1/currencies/usd/clp/`](https://data.magnet.cl/api/v1/currencies/usd/clp/) — Valor actual de monedas en CLP. Ej: usd/clp, eur/clp, clf/clp, utm/clp. Soporta consultas por fecha (/?YYYY/MM/DD)
    - ✅ `200` `JSON` `GET` [`https://data.magnet.cl/api/v1/holidays/cl/`](https://data.magnet.cl/api/v1/holidays/cl/) — Feriados chilenos y días hábiles con endpoint working-days-count
    - ✅ `200` `JSON` `GET` [`https://data.magnet.cl/api/v1/prevision/health/`](https://data.magnet.cl/api/v1/prevision/health/) — Listado de Isapres con comisiones y datos de afiliación
    - ✅ `200` `JSON` `GET` [`https://data.magnet.cl/api/v1/prevision/pension/`](https://data.magnet.cl/api/v1/prevision/pension/) — Listado de AFP con comisiones, código Previred y RUT

- **mindicador.cl** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://mindicador.cl](https://mindicador.cl)
  - 📝 Web service open source con los principales indicadores económicos de Chile en formato JSON
  - **Endpoints:**
    - ✅ `301` `redirect` `GET` [`https://mindicador.cl/api`](https://mindicador.cl/api) — Indicadores diarios e históricos en formato JSON

- **Queplan - API del comparador** ![Active](https://img.shields.io/badge/8_endpoints-active-brightgreen)
  - 🌐 [https://queplan.cl/](https://queplan.cl/)
  - 📝 API REST pública del comparador de seguros de salud Queplan: indicador UF diario y catálogo de comparadores; sin autenticación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://gc-api.queplan.cl/api/globales/uf`](https://gc-api.queplan.cl/api/globales/uf) — Valor diario de la UF y fecha de actualización (JSON)
    - ✅ `200` `JSON` `GET` [`https://gc-api.queplan.cl/api/menu`](https://gc-api.queplan.cl/api/menu) — Menú JSON de comparadores y categorías del sitio (seguros de salud, isapres, vida, mascotas, etc.)
    - ✅ `200` `JSON` `GET` [`https://gc-api.queplan.cl/api/business-line`](https://gc-api.queplan.cl/api/business-line) — Líneas de negocio del grupo con sus países y sitios disponibles (JSON)
    - ✅ `200` `XML` `GET` [`https://api.queplan.cl/sitemap-static.xml`](https://api.queplan.cl/sitemap-static.xml) — Sitemap XML de las páginas estáticas del sitio
    - ✅ `200` `XML` `GET` [`https://api.queplan.cl/api/sitemap/landings.xml`](https://api.queplan.cl/api/sitemap/landings.xml) — Sitemap XML de las landings publicadas
    - ✅ `200` `XML` `GET` [`https://api.queplan.cl/api/sitemap/productos.xml`](https://api.queplan.cl/api/sitemap/productos.xml) — Sitemap XML de los productos publicados
    - ✅ `200` `XML` `GET` [`https://api.queplan.cl/api/sitemap/productosIsapresIndex.xml`](https://api.queplan.cl/api/sitemap/productosIsapresIndex.xml) — Sitemap índice XML de los productos de isapres
    - ✅ `200` `XML` `GET` [`https://api.queplan.cl/api/sitemap/organizations.xml`](https://api.queplan.cl/api/sitemap/organizations.xml) — Sitemap XML de las organizaciones (isapres y aseguradoras) del sitio

- **queTalMiAFP** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://www.quetalmiafp.cl/AccederCuotas](https://www.quetalmiafp.cl/AccederCuotas)
  - 📝 API de valores de cuotas de las AFP, gratuita y sin restricciones
  - **Endpoints:**
    - ✅ 🔑 `400` `Other` `GET` [`https://www.quetalmiafp.cl/api/Cuota/ObtenerCuotas`](https://www.quetalmiafp.cl/api/Cuota/ObtenerCuotas) — Valores diarios de cuotas de las AFP por rango de fechas y fondos; requiere cabecera X-API-Key

- **SC API - Schubiger APIs Públicas** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://api.schubiger.cl](https://api.schubiger.cl)
  - 📝 APIs REST públicas chilenas de indicadores económicos, cálculos laborales y tributarios, finanzas, cripto y utilidades; acceso anónimo limitado o con API key opcional
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.schubiger.cl/uf`](https://api.schubiger.cl/uf) — Valor actual de la UF, dólar observado y serie histórica; filtros date, month, year, from y to
    - ✅ `200` `JSON` `GET` [`https://api.schubiger.cl/indicadores?action=uf`](https://api.schubiger.cl/indicadores?action=uf) — Indicadores almacenados en base local (UF, UTM, IPC, Imacec, TPM, euro, IVP, tasas y registros históricos) con parámetros action, month, year, from, to y limit

- **Toolrail - UF, UTM, RUT y Feriados** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://toolrail.dev/es](https://toolrail.dev/es)
  - 📜 [OpenAPI Spec](https://toolrail.dev/openapi.json)
  - 📝 API HTTP chilena para UF, indicadores económicos, feriados, validación de RUT e IVA, con cuota gratuita diaria y MCP para agentes de IA
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://toolrail.dev/cl/uf?monto=50&direccion=uf-clp`](https://toolrail.dev/cl/uf?monto=50&direccion=uf-clp) — Convierte un monto en UF a pesos chilenos (o viceversa) con el valor y la fecha de la UF
    - ✅ `200` `JSON` `GET` [`https://toolrail.dev/cl/feriados?year=2026`](https://toolrail.dev/cl/feriados?year=2026) — Feriados nacionales de un año (parámetro year)

- **Superintendencia de Pensiones** ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.spensiones.cl](https://www.spensiones.cl)
  - 📝 Estadísticas y bases de datos del sistema de pensiones, AFP y seguros de cesantía.
  - 📥 Datos descargables desde el sitio (sin endpoint de API)

- **TGR - Tesorería General de la República** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.tgr.cl](https://www.tgr.cl)
  - 📝 Portal de la Tesorería General de la República: trámites de pagos, devoluciones e indicadores económicos.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

[⬆ Volver al índice](../../../README.md)
