<a id="watchlist"></a>

# 🗂️ Sin endpoint verificado (24 entradas)

[⬅ Volver al índice](../../../README.md)

Sitios y servicios **útiles** que todavía no cumplen el estándar de la base de datos: no tienen un endpoint de API público y verificable. Se listan para no perderlos de vista; cuando aparezca uno se promueven a `apis-database.json`.

🔌 24 APIs

## 🔌 APIs pendientes de endpoint (24)

APIs reales o anunciadas sin endpoint público verificable: requieren credenciales o convenio, o su host está caído.

- **queAFP** · 💰 Finanzas e Impuestos
  - 🌐 [https://queafp.cl](https://queafp.cl)
  - 📝 API de datos de las AFP en Chile, con información de multifondos y rentabilidad
  - ⏳ Endpoint principal caído (HTTP 404); se mantiene en watchlist hasta confirmar una nueva ubicación
  - **Endpoints conocidos:**
    - ❌ `404` `error` `GET` [`https://queafp.cl/api`](https://queafp.cl/api) — Datos de las AFP y sus multifondos
- **Indicadores del Día** · 💰 Finanzas e Impuestos
  - 🌐 [https://indicadoresdeldia.cl](https://indicadoresdeldia.cl)
  - 📝 Indicadores del Banco Central servidos en XML, JSON, CSV y JavaScript, actualizados cada hora
  - ⏳ Endpoint sin respuesta (timeout) en la última verificación; pendiente de re-chequeo
  - **Endpoints conocidos:**
    - ❌ `0` `error` `GET` [`https://indicadoresdeldia.cl/pages/code`](https://indicadoresdeldia.cl/pages/code) — Indicadores en múltiples formatos
- **api.roison.cl** · 💼 Negocios y Comercio
  - 🌐 [https://api.roison.cl](https://api.roison.cl)
  - 📝 API REST que entrega feriados chilenos (incluye regionales) en formato JSON
  - ⏳ Endpoint caído (devuelve HTML 404 desde agosto 2026). Antes retornaba datos correctos
  - **Endpoints conocidos:**
    - ❌ `404` `error` `GET` [`https://api.roison.cl/feriados`](https://api.roison.cl/feriados) — Feriados chilenos con regionales
- **RedMeteo - Red Meteorológica Aficionada de Chile** · 🌤️ Clima y Meteorología
  - 🌐 [https://redmeteo.cl/api.html](https://redmeteo.cl/api.html)
  - 📝 Observaciones meteorológicas de estaciones ciudadanas chilenas, actualizadas cada 5 minutos en JSON o CSV
  - ⏳ Sin endpoint público verificado: el acceso se solicita por correo según su documentación
- **API División Político Administrativa - SUBDERE** · 🏛️ Gobierno y Datos Públicos
  - 🌐 [https://apis.digital.gob.cl/dpa/](https://apis.digital.gob.cl/dpa/)
  - 📝 API oficial del gobierno para consultar regiones, provincias y comunas de Chile según la división político-administrativa vigente
  - ⏳ Endpoint oficial (apis.digital.gob.cl/dpa) no resuelve DNS desde 2024. Existe recreación community en GitHub (mapacheverdugo/api-dpa-geo-chile) pero sin endpoint hospedado
- **Chilean Cities API** · 🗺️ Geografía y Mapas
  - 🌐 [https://gonzalobulnes.docs.apiary.io/](https://gonzalobulnes.docs.apiary.io/)
  - 📝 API REST con subsets de áreas administrativas chilenas (regiones, provincias, comunas) en formato JSON
  - ⏳ Endpoint original en Heroku (chilean-cities.herokuapp.com) devuelve 404. Documentación en Apiary existe pero el servicio está caído
- **Farmanet - Farmacias de Turno MINSAL** · 🏥 Salud
  - 🌐 [https://farmanet.minsal.cl](https://farmanet.minsal.cl)
  - 📝 API del Ministerio de Salud con listado de farmacias del país y sus turnos nocturnos legales
  - ⏳ Endpoint farmanet.minsal.cl no resuelve DNS. Los datos de farmacias de turno se proveen vía datos.gob.cl (ya en la base de datos)
- **API REST del Congreso** · 🏛️ Gobierno y Datos Públicos
  - 🌐 [https://congresorest.appspot.com/](https://congresorest.appspot.com/)
  - 📝 Servicio open source y gratuito que mapea el contenido generado por el Congreso Nacional de Chile para que desarrolladores construyan aplicaciones
  - ⏳ Endpoint congresorest.appspot.com devuelve HTTP 500. El servicio parece discontinuado en Google App Engine
- **Chile Alerta API** · 📢 Alertas y Notificaciones
  - 🌐 [https://app.chilealerta.com/](https://app.chilealerta.com/)
  - 📝 API con boletines de tsunami, sismos en Chile y el mundo. Múltiples fuentes de información sísmica
  - ⏳ Endpoint api.chilealerta.com no resuelve DNS. La app móvil sigue funcionando pero la API pública no está disponible
- **Bolsa de Santiago - API para Developers** · 💰 Finanzas e Impuestos
  - 🌐 [https://www.bolsadesantiago.com/](https://www.bolsadesantiago.com/)
  - 📝 APIs de la Bolsa de Santiago para acceder a datos del mercado chileno: cotizaciones, indicadores y valores financieros
  - ⏳ No hay endpoint público documentado. La API interna requiere credenciales de broker. SDK community en GitHub (LautaroParada/bolsa-santiago) pero sin acceso público
- **SII - Valores Económicos (RSS)** · 💰 Finanzas e Impuestos
  - 🌐 [https://www.sii.cl](https://www.sii.cl)
  - 📝 RSS con valores diarios de dólar, UF y mensual de UTM del Servicio de Impuestos Internos
  - ⏳ Los URLs RSS documentados (sii.cl/documentacion/sii/rss/) devuelven 404. El SII no expone una API REST pública
- **CNE - API de Combustibles** · 🔧 Servicios Básicos
  - 🌐 [https://api.cne.cl/](https://api.cne.cl/)
  - 📝 Portal oficial de APIs de la Comisión Nacional de Energía: bencina, gas y parafina en línea con registro gratuito y API key
  - ⏳ El host no resuelve DNS desde la red de verificación (getaddrinfo ENOENT, sep 2026). Re-chequear y promover cuando resuelva; el endpoint actual vive en api.tramites.cne.cl
- **SEA - Proyectos sometidos al SEIA (ArcGIS)** · 🌿 Medio Ambiente
  - 🌐 [https://sig.sea.gob.cl/mapadeproyectos](https://sig.sea.gob.cl/mapadeproyectos)
  - 📝 Servicio ArcGIS del SEA con la localización de proyectos EIA y DIA (capas ProyectosSEIA/EIA/DIA)
  - ⏳ Endpoint real pero con token restringido: responde 499 Token Required y no hay vía pública para obtener token (el /tokens/ exige usuario autorizado). Los datos se descargan desde la app web en CSV/KMZ/XLS
- **CryptoMKT - Exchange de Criptomonedas** · 💰 Finanzas e Impuestos
  - 🌐 [https://api.exchange.cryptomkt.com](https://api.exchange.cryptomkt.com)
  - 📝 Exchange chileno de criptomonedas con API REST pública de mercado y trading.
  - ⏳ El host de la API (api.exchange.cryptomkt.com) no resuelve DNS desde la red de verificación; api.cryptomkt.com solo redirige ahí. Re-chequear cuando el DNS esté disponible.
  - **Endpoints conocidos:**
    - ❌ `0` `error` `GET` [`https://api.exchange.cryptomkt.com`](https://api.exchange.cryptomkt.com) — API pública de mercado y trading del exchange
- **OrionX - Exchange de Activos Digitales** · 💰 Finanzas e Impuestos
  - 🌐 [https://docs.orionx.com](https://docs.orionx.com)
  - 📝 Exchange chileno de criptomonedas con API GraphQL documentada para trading y pagos.
  - ⏳ El host GraphQL api2.orionx.com no resuelve DNS desde la red de verificación; la documentación existe en docs.orionx.com.
  - **Endpoints conocidos:**
    - ❌ 🔑 `0` `error` `GET` [`https://api2.orionx.com/graphql`](https://api2.orionx.com/graphql) — Endpoint GraphQL del exchange
- **FirmaGob - Firma Electrónica Avanzada** · 🏛️ Gobierno y Datos Públicos
  - 🌐 [https://firma.digital.gob.cl](https://firma.digital.gob.cl)
  - 📝 Firma electrónica avanzada del Estado de Chile con API de integración para instituciones.
  - ⏳ La API es para instituciones del Estado y no hay endpoint público consumible sin convenio; solo se publica el manual de integración.
- **SAG - Servicio Agrícola y Ganadero** · 🏛️ Gobierno y Datos Públicos
  - 🌐 [https://www.sag.gob.cl](https://www.sag.gob.cl)
  - 📝 Registros fitosanitarios y pecuarios, trazabilidad animal (SIPEC) y cuarentenas de Chile.
  - ⏳ SIPECweb y los registros oficiales requieren autenticación; no hay API pública documentada.
- **Servicio Nacional de Aduanas** · 🏛️ Gobierno y Datos Públicos
  - 🌐 [https://www.aduana.cl](https://www.aduana.cl)
  - 📝 Servicios web de Aduanas para declaraciones y trámites de comercio exterior (SICEX/DIPS).
  - ⏳ Los web services SOAP requieren certificado digital y autorización; no hay endpoints públicos GET documentados.
- **Defontana - API ERP** · 💼 Negocios y Comercio
  - 🌐 [https://api-doc.defontana.com](https://api-doc.defontana.com)
  - 📝 API REST del ERP chileno Defontana para contabilidad, ventas, compras y documentos tributarios.
  - ⏳ La especificación OpenAPI (api.defontana.com/swagger/v1/swagger.json) responde HTTP 502; solo la documentación HTML está disponible.
  - **Endpoints conocidos:**
    - ❌ `502` `error` `GET` [`https://api.defontana.com/swagger/v1/swagger.json`](https://api.defontana.com/swagger/v1/swagger.json) — Especificación OpenAPI de la API principal
- **BancoEstado - Open Banking** · 💰 Finanzas e Impuestos
  - 🌐 [https://www.bancoestado.cl](https://www.bancoestado.cl)
  - 📝 Cuentas y movimientos de BancoEstado vía APIs bancarias.
  - ⏳ Sin portal de desarrolladores público propio; el acceso se ofrece mediante agregadores como Khipu y Tupana.
- **SEC - Puntos de Carga Eléctricos** · 🔧 Servicios Básicos
  - 🌐 [https://www.sec.cl](https://www.sec.cl)
  - 📝 Datos de la red pública de carga para vehículos eléctricos.
  - ⏳ La SEC anunció una API pública de puntos de carga pero aún no está publicada.
- **Propiteq - API Inmobiliaria** · 💼 Negocios y Comercio
  - 🌐 [https://www.propiteq.com/conexiones-propiteq/api](https://www.propiteq.com/conexiones-propiteq/api)
  - 📝 API REST inmobiliaria chilena: tasación automática por rol, datos de propiedad, ofertas de mercado, transacciones y normativa territorial.
  - ⏳ La API requiere API-KEY y contrato comercial; la documentación técnica es dinámica y no expone un endpoint público verificable sin credenciales.
- **SmartReport - APIs de Flota** · 🚌 Transporte y Tránsito
  - 🌐 [https://smartreport.cl/apis-sr](https://smartreport.cl/apis-sr)
  - 📝 APIs de gestión de flotas en Chile: TAG y peajes, multas de tránsito, velocidad, información de vehículo, conductores y estacionamientos.
  - ⏳ Requiere token y la documentación se solicita al equipo técnico; no hay endpoint público documentado para verificar.
- **Sekure - API de Seguros** · 💼 Negocios y Comercio
  - 🌐 [https://skr.developer.azure-api.net/](https://skr.developer.azure-api.net/)
  - 📝 APIs para cotizar y confirmar seguros de más de 12 compañías en Chile e identificar al cliente.
  - ⏳ Portal Azure API Management con suscripción; no hay endpoint público sin credenciales.

[⬆ Volver al índice](../../../README.md)
