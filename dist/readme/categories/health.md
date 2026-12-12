<a id="cat-health"></a>

# 🏥 Salud (1 API, 2 endpoints)

[⬅ Volver al índice](../../../README.md)

**APIs de salud, hospitales y servicios médicos**

- **Superintendencia de Salud** ![Active](https://img.shields.io/badge/2_endpoints-active-brightgreen)
  - 🌐 [https://apis-documentacion.superdesalud.gob.cl/](https://apis-documentacion.superdesalud.gob.cl/)
  - 📝 Portal de APIs de la Superintendencia de Salud con datos del Registro Nacional de Prestadores Individuales de Salud, búsqueda por RUT y número de registro
  - **Endpoints:**
    - ✅ 🔑 `401` `auth_required` `GET` [`https://apis.superdesalud.gob.cl/api/v2/prestadores/rut/11111111`](https://apis.superdesalud.gob.cl/api/v2/prestadores/rut/11111111) — Ficha de un prestador de salud buscado por RUT (sin dígito verificador)
    - ✅ 🔑 `401` `auth_required` `GET` [`https://apis.superdesalud.gob.cl/api/v2/prestadores/registro/334583`](https://apis.superdesalud.gob.cl/api/v2/prestadores/registro/334583) — Ficha de un prestador de salud buscado por número de registro

[⬆ Volver al índice](../../../README.md)
