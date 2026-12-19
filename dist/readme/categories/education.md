<a id="cat-education"></a>

# 📚 Educación (2 APIs · 3 datasets · 1 portal · 7 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs educativas, universitarias y de admisión**

- **Agencia de Calidad de la Educación - Bases de Datos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://informacionestadistica.agenciaeducacion.cl/](https://informacionestadistica.agenciaeducacion.cl/)
  - 📝 Bases de datos de resultados de acceso público de la Agencia de Calidad de la Educación
  - **Endpoints:**
    - ✅ `200` `JSON` `GET` [`https://informacionestadistica.agenciaeducacion.cl/rest/familia/getAllByClasificador/0`](https://informacionestadistica.agenciaeducacion.cl/rest/familia/getAllByClasificador/0) — Listado JSON de familias de bases de datos nacionales disponibles (SIMCE, indicadores, categorías de desempeño)

- **Centro de Estudios Mineduc - Datos Abiertos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen)
  - 🌐 [https://datosabiertos.mineduc.cl/](https://datosabiertos.mineduc.cl/)
  - 📝 Plataforma de datos abiertos del Ministerio de Educación: 21+ conjuntos de datos sobre matrícula, docentes, establecimientos y sostenedores
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://datosabiertos.mineduc.cl/wp-content/uploads/2026/10/Resumen-de-Matricula-EE-2026.rar`](https://datosabiertos.mineduc.cl/wp-content/uploads/2026/10/Resumen-de-Matricula-EE-2026.rar) — Base de datos comprimida (RAR) con el resumen de matrícula por establecimiento educacional, año 2026

- **Biblioteca Nacional de Chile** ![portal](https://img.shields.io/badge/portal-purple)
  - 🌐 [https://www.bibliotecanacional.cl](https://www.bibliotecanacional.cl)
  - 📝 Catálogo digital y colecciones de la Biblioteca Nacional de Chile: patrimonio bibliográfico y documentos digitalizados.
  - 🗂️ Catálogo web con datos (sin endpoint de API)

- **DEMRE - Datos Abiertos** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.demre.cl](https://www.demre.cl)
  - 📝 Bases de datos del proceso de admisión universitaria (inscripción, rendición PAES, postulación y matrícula) desde 2004, anonimizadas y de descarga pública.
  - **Endpoints:**
    - ✅ `302` `redirect` `GET` [`https://www.demre.cl/portales/portal-bases-datos`](https://www.demre.cl/portales/portal-bases-datos) — Acceso a las bases de datos abiertas del DEMRE, su guía de uso y condiciones de utilización

- **MiFuturo - Bases de Datos de Matriculados** ![Active](https://img.shields.io/badge/1_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.mifuturo.cl/bases-de-datos-de-matriculados/](https://www.mifuturo.cl/bases-de-datos-de-matriculados/)
  - 📝 Bases de datos de matrícula en educación superior del Ministerio de Educación, publicadas por año en ZIP.
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://www.mifuturo.cl/wp-content/uploads/2026/07/Matricula_2026_WEB_10_07_2026.zip`](https://www.mifuturo.cl/wp-content/uploads/2026/07/Matricula_2026_WEB_10_07_2026.zip) — Base de matrícula en educación superior 2026 (ZIP, ~700 KB)

- **Superintendencia de Educación - Datos Abiertos** ![Active](https://img.shields.io/badge/3_endpoints-active-brightgreen) ![dataset](https://img.shields.io/badge/dataset-teal)
  - 🌐 [https://www.supereduc.cl/datosabiertos/](https://www.supereduc.cl/datosabiertos/)
  - 📝 Repositorio de datos y estadísticas de la Superintendencia de Educación: denuncias, gestión colaborativa de conflictos y procesos administrativos sancionatorios, descargables por año en ZIP (CSV + estadísticas)
  - **Endpoints:**
    - ✅ `200` `Other` `GET` [`https://www.supereduc.cl/wp-content/uploads/2026/10/DEN_2025.zip`](https://www.supereduc.cl/wp-content/uploads/2026/10/DEN_2025.zip) — Base de denuncias ingresadas 2025 en CSV con estadísticas descriptivas (ZIP, ~1,8 MB)
    - ✅ `200` `Other` `GET` [`https://www.supereduc.cl/wp-content/uploads/2026/07/Gestion-colaborativa-de-conflictos-2025.zip`](https://www.supereduc.cl/wp-content/uploads/2026/07/Gestion-colaborativa-de-conflictos-2025.zip) — Base de solicitudes de gestión colaborativa de conflictos 2025 (ZIP, ~250 KB)
    - ✅ `200` `Other` `GET` [`https://www.supereduc.cl/wp-content/uploads/2026/12/BD-PA-Finalizados-2026.zip`](https://www.supereduc.cl/wp-content/uploads/2026/12/BD-PA-Finalizados-2026.zip) — Base de procesos administrativos sancionatorios finalizados 2026 (ZIP, ~1,1 MB)

[⬆ Volver al índice](../../../README.md)
