<a id="cat-security"></a>

# 🛡️ Seguridad y Ciberseguridad (9 APIs · 2 datasets · 31 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de ciberseguridad, threat intelligence e indicadores de compromiso**

- **AbuseIPDB - Base de IPs Abusivas** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://docs.abuseipdb.com](https://docs.abuseipdb.com)
  - 📝 Base colaborativa internacional de reportes de abuso de IPs, con filtro por país para consultar solo direcciones originadas en Chile
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.abuseipdb.com/api/v2/blacklist?onlyCountries=CL`](https://api.abuseipdb.com/api/v2/blacklist?onlyCountries=CL) — IPs reportadas como abusivas originadas en Chile (onlyCountries=CL, ISO 3166 alpha-2); requiere API key y el filtro por país es función de suscriptor

- **ANCI - API Pública de Ciberseguridad** ![Active](https://img.shields.io/badge/5_endpoints-active-brightgreen)
  - 🌐 [https://anci.gob.cl/api/v1/docs/](https://anci.gob.cl/api/v1/docs/)
  - 📜 [OpenAPI Spec](https://anci.gob.cl/api/v1/openapi.json)
  - 📝 API pública de la Agencia Nacional de Ciberseguridad (ANCI): alertas con IoC, noticias, documentos, galerías y eventos. Datos bajo licencia CC BY-SA 4.0; las alertas son la misma fuente que publica el CSIRT Nacional
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://anci.gob.cl/api/v1/alerts/`](https://anci.gob.cl/api/v1/alerts/) — Alertas con IoC, vulnerabilidades y evidencias; filtros from_date/to_date y paginación page/page_size
    - ✅ `200` `JSON` `GET` [`https://anci.gob.cl/api/v1/news/`](https://anci.gob.cl/api/v1/news/) — Artículos publicados por ANCI, más recientes primero; paginación page/page_size
    - ✅ `200` `JSON` `GET` [`https://anci.gob.cl/api/v1/documents/`](https://anci.gob.cl/api/v1/documents/) — Documentos publicados con título, descripción y archivo; paginación page/page_size
    - ✅ `429` `Other` `GET` [`https://anci.gob.cl/api/v1/events/`](https://anci.gob.cl/api/v1/events/) — Eventos aún no finalizados, en orden cronológico; paginación page/page_size
    - ✅ `429` `Other` `GET` [`https://anci.gob.cl/api/v1/galleries/`](https://anci.gob.cl/api/v1/galleries/) — Galerías de imágenes de ANCI; paginación page/page_size

- **Censys - Búsqueda de Hosts Expuestos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://docs.censys.com](https://docs.censys.com)
  - 📝 Motor de búsqueda de hosts y certificados expuestos en internet, con filtro geográfico para acotar resultados a Chile
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://search.censys.io/api/v2/hosts/search?q=location.country%3AChile`](https://search.censys.io/api/v2/hosts/search?q=location.country%3AChile) — Hosts expuestos en Chile filtrando por el campo location.country; requiere token de API

- **API de Alertas del CSIRT Nacional** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://csirt.gob.cl](https://csirt.gob.cl)
  - 📝 API pública de alertas de ciberseguridad del CSIRT Nacional (ANCI): vulnerabilidades, campañas fraudulentas e IoCs asociados (URLs, IPs, hashes, correos), en JSON y TLP:CLEAR
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://csirt.gob.cl/api/v1/alerts/`](https://csirt.gob.cl/api/v1/alerts/) — Alertas publicadas con IoCs, CVEs, productos afectados y mitigación; paginación con limit/offset

- **GreyNoise - Inteligencia de Escaneo de Internet** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://developer.greynoise.io/](https://developer.greynoise.io/)
  - 📝 Clasifica IPs que escanean internet como maliciosas, sospechosas o benignas, con soporte de consulta por país de destino (Chile incluido en su red de sensores)
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://api.greynoise.io/v3/gnql?query=destination_country_code%3ACL`](https://api.greynoise.io/v3/gnql?query=destination_country_code%3ACL) — IPs observadas escaneando hacia Chile (campo GNQL destination_country_code:CL); requiere API key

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

- **RIPEstat - Estadísticas de Internet** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://stat.ripe.net](https://stat.ripe.net)
  - 📝 API pública del RIPE NCC con estadísticas de recursos de Internet: ASNs, prefijos anunciados y datos BGP por país, consultable para Chile (CL)
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://stat.ripe.net/data/country-asns/data.json?resource=CL`](https://stat.ripe.net/data/country-asns/data.json?resource=CL) — ASNs registrados en Chile con sus nombres, sin autenticación

- **Shodan - Búsqueda de Dispositivos Expuestos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://developer.shodan.io](https://developer.shodan.io)
  - 📝 Motor de búsqueda de dispositivos y servicios expuestos en internet, con filtro por país para acotar la superficie de exposición chilena
  - **Endpoints:**
    - ✅ 🔑 `403` `auth_required` `GET` [`https://api.shodan.io/shodan/host/search?query=country%3ACL`](https://api.shodan.io/shodan/host/search?query=country%3ACL) — Hosts expuestos en Chile usando el filtro country:CL; requiere API key

- **VirusTotal - Threat Intelligence** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://docs.virustotal.com](https://docs.virustotal.com)
  - 📝 Plataforma de análisis de malware y threat intelligence de Google, con búsqueda avanzada por país para aislar IPs ubicadas en Chile
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://www.virustotal.com/api/v3/intelligence/search?query=entity%3Aip%20country%3ACL`](https://www.virustotal.com/api/v3/intelligence/search?query=entity%3Aip%20country%3ACL) — IPs ubicadas en Chile con el modificador country:CL de VT Intelligence; requiere API key

- **FINSIN - Feeds de IoC** ![Active](https://img.shields.io/badge/6_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://ioc.finsin.cl/](https://ioc.finsin.cl/)
  - 📝 Feeds públicos de indicadores de compromiso extraídos del MISP de FINSIN: IPs, dominios, URLs y hashes, actualizados automáticamente. También publica reglas Suricata en /Output_FINSIN.rules
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_IP`](https://ioc.finsin.cl/Output_FINSIN_IP) — Listado de IPs maliciosas en texto plano, una por línea
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_Domain`](https://ioc.finsin.cl/Output_FINSIN_Domain) — Listado de dominios maliciosos en texto plano
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_URL`](https://ioc.finsin.cl/Output_FINSIN_URL) — Listado de URLs maliciosas en texto plano
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_MD5`](https://ioc.finsin.cl/Output_FINSIN_MD5) — Hashes MD5 de archivos maliciosos
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_SHA1`](https://ioc.finsin.cl/Output_FINSIN_SHA1) — Hashes SHA1 de archivos maliciosos
    - ✅ `200` `Other` `GET` [`https://ioc.finsin.cl/Output_FINSIN_SHA256`](https://ioc.finsin.cl/Output_FINSIN_SHA256) — Hashes SHA256 de archivos maliciosos

- **Vantis - Feed de IoCs** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.vantis.cl/noticias/iocs](https://www.vantis.cl/noticias/iocs)
  - 📝 Consolidado de IoC publicados por ANCI/CSIRT Nacional en los últimos 30 días, deduplicados y normalizados por Vantis Chile; disponible en texto plano, CSV y JSON
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://www.vantis.cl/noticias/iocs.txt`](https://www.vantis.cl/noticias/iocs.txt) — Lista de bloqueo para proxy, firewall o DNS
    - ✅ `200` `CSV` `GET` [`https://www.vantis.cl/noticias/iocs.csv`](https://www.vantis.cl/noticias/iocs.csv) — Indicadores tabulares para importar a SIEM o TIP
    - ✅ `200` `JSON` `GET` [`https://www.vantis.cl/noticias/iocs.json`](https://www.vantis.cl/noticias/iocs.json) — Indicadores estructurados para automatización propia

[⬆ Volver al índice](../../../README.md)
