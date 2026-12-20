<a id="cat-community"></a>

# 🤝 Comunidad y Otros (8 APIs · 20 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs comunitarias, adopción animal, feriados y utilidades varias**

- **boostr.cl - APIs de Uso Libre** ![Active](https://img.shields.io/badge/4_endpoints-active-brightgreen) ![freemium](https://img.shields.io/badge/freemium-orange)
  - 🌐 [https://docs.boostr.cl/reference/welcome](https://docs.boostr.cl/reference/welcome)
  - 📝 Colección de APIs útiles y gratuitas para diversos propósitos
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api.boostr.cl/vehicle/{patente}.json`](https://api.boostr.cl/vehicle/{patente}.json) — Información del vehículo: marca, modelo, año, motor, transmisión, tipo combustible
    - ✅ `403` `auth_required` `GET` [`https://api.boostr.cl/holidays.json`](https://api.boostr.cl/holidays.json) — Todos los días feriados del año actual en Chile
    - ✅ `403` `auth_required` `GET` [`https://api.boostr.cl/sismos.json`](https://api.boostr.cl/sismos.json) — Información sísmológica reciente de Chile. Fuente: sismologia.cl
    - ✅ `403` `auth_required` `GET` [`https://api.boostr.cl/rut/{rut}.json`](https://api.boostr.cl/rut/{rut}.json) — Validación de RUT chileno con dígito verificador

- **Cinemark Chile - API de cines y cartelera** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://www.cinemark.cl/](https://www.cinemark.cl/)
  - 📝 API BFF del sitio de Cinemark Chile: cines con dirección y coordenadas, y features del frontend.
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://bff.cinemark.cl/api/cinema/theaters?limit=9007199254740991`](https://bff.cinemark.cl/api/cinema/theaters?limit=9007199254740991) — Listado completo de cines con nombre, dirección, ciudad y coordenadas
    - ✅ `200` `JSON` `GET` [`https://bff.cinemark.cl/api/get-features`](https://bff.cinemark.cl/api/get-features) — Flags de funcionalidades del sitio

- **COCHID - Compañía Chilena de Inteligencia de Datos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://datos.cochid.cl/catalogo](https://datos.cochid.cl/catalogo)
  - 📜 [OpenAPI Spec](https://datos.cochid.cl/api/openapi.json)
  - 📝 API pública en JSON, sin registro, que normaliza más de 130 conjuntos de datos públicos chilenos (Banco Central, DIPRES, elecciones, salud, etc.) con límite de 120 consultas por minuto
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://datos.cochid.cl/api/coverage/`](https://datos.cochid.cl/api/coverage/) — Cobertura y estado de los conjuntos de datos cargados

- **Data Cultura - Atlas de Eventos Culturales** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://datacultura.org/atlas/api/](https://datacultura.org/atlas/api/)
  - 📝 API abierta del Atlas de eventos culturales de Chile: series y ediciones con documentos fuente, consultas filtradas por región, comuna, año, organización o disciplina, bajo CC BY 4.0
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://datacultura.org/atlas/api/v1/eventos.json`](https://datacultura.org/atlas/api/v1/eventos.json) — Series con sus ediciones anidadas y los documentos fuente de cada campo
    - ✅ `200` `JSON` `GET` [`https://datacultura.org/atlas/api/v2/ediciones?region=08&desde=2015&hasta=2025`](https://datacultura.org/atlas/api/v2/ediciones?region=08&desde=2015&hasta=2025) — Ediciones filtradas por región, comuna, año, serie, organización, estado o disciplina, paginadas de 50 en 50 (máximo 200)

- **Public Holidays API - Data and APIs** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen) [![freemium](https://img.shields.io/badge/freemium-orange)](https://dataandapis.com/es/pricing)
  - 🌐 [https://dataandapis.com/es/apis/public-holidays](https://dataandapis.com/es/apis/public-holidays)
  - 📜 [OpenAPI Spec](https://dataandapis.com/apis/public-holidays/openapi.json)
  - 📝 API REST de feriados para 204 países y territorios, de 2020 a 2028, con fines de semana largos. Para Chile: feriados legales nacionales y regionales (por ejemplo, Arica y Parinacota). Plan gratuito: 500 tokens al mes
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://public-holidays.dataandapis.com/v1/holidays/CL/2026`](https://public-holidays.dataandapis.com/v1/holidays/CL/2026) — Feriados de Chile para un año, con nombre local y regiones cuando el feriado es regional
    - ✅ 🔑 `401` `auth_required` `GET` [`https://public-holidays.dataandapis.com/v1/holidays/long-weekends/CL/2026`](https://public-holidays.dataandapis.com/v1/holidays/long-weekends/CL/2026) — Fines de semana largos de Chile para un año, con los feriados que los forman

- **Gael Cloud - API Pública Chile** ![Active](https://img.shields.io/badge/6_endpoints-active-brightgreen)
  - 🌐 [https://api.gael.cloud/](https://api.gael.cloud/)
  - 📝 API pública y gratuita con múltiples servicios: monedas (UF, USD, UTM), clima de estaciones meteorológicas, sismos recientes, e indicadores Previred e Impuesto Único. Rate limit: 9 req/10s
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/monedas`](https://api.gael.cloud/general/public/monedas) — Valores actuales de cambio nominal (CLP) de UF, USD, UTM y otras monedas. Datos del Banco Central, actualizados cada 30 min
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/monedas/USD`](https://api.gael.cloud/general/public/monedas/USD) — Valor actual de una moneda específica por código (USD, EUR, UF, UTM, etc.)
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/clima`](https://api.gael.cloud/general/public/clima) — Datos climáticos de estaciones meteorológicas a lo largo de Chile. Fuente: Dirección Meteorológica
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/sismos`](https://api.gael.cloud/general/public/sismos) — Últimos sismos registrados en Chile. Fuente: CSN
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/previred/082025`](https://api.gael.cloud/general/public/previred/082025) — Indicadores Previred para cálculo de remuneraciones. Parámetro: periodo en formato MMAAAA (ej: 082025)
    - ✅ `200` `JSON` `GET` [`https://api.gael.cloud/general/public/impunico/082025`](https://api.gael.cloud/general/public/impunico/082025) — Tablas de impuesto único 2da categoría. Parámetro: periodo en formato MMAAAA (ej: 082025)

- **Huachitos - Plataforma de Adopción Animal** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://huachitos.cl/docs](https://huachitos.cl/docs)
  - 📝 API abierta con animales disponibles para adopción, encontrados o perdidos, organizados por región y comuna
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://huachitos.cl/api/animales/`](https://huachitos.cl/api/animales/) — Animales en adopción, perdidos y encontrados por región

- **MarketData Chile - API Pública** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://api.restart.cl](https://api.restart.cl)
  - 📝 API REST gratuita con indicadores económicos, cotizaciones, clima, sismos y datos abiertos de Chile, sin autenticación obligatoria (API key opcional para más límite)
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://api.restart.cl/v1/indicadores/uf`](https://api.restart.cl/v1/indicadores/uf) — Valor vigente de la UF en horario de Chile; la serie histórica incluye fechas futuras publicadas por el SII
    - ✅ `200` `JSON` `GET` [`https://api.restart.cl/v1/sismos`](https://api.restart.cl/v1/sismos) — Últimos sismos en Chile con magnitud, profundidad y ubicación (fuente: CSN)

[⬆ Volver al índice](../../../README.md)
