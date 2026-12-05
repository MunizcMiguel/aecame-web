# Plan de desarrollo — Web AECAME

**Asociación Española de Caracterización Mecánica Experimental**

Web pública bilingüe (español/inglés) de la asociación + catálogo colaborativo de equipamiento de ensayo
mecánico, donde los socios aprobados dan de alta su laboratorio y sus máquinas.

---

## 1. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Registro | Abierto, con **aprobación manual** por un administrador antes de poder publicar |
| Contacto con laboratorios | **Formulario** en la web; el correo del responsable nunca se publica. El mensaje queda en su bandeja del panel y se le avisa por email |
| Servidor de datos | **Servidor propio** con PocketBase (login + base de datos + ficheros en un solo programa) |
| Idiomas | Español e inglés desde el principio |
| Identidad visual | Provisional (azul/naranja, logo de texto) hasta tener la definitiva |

## 2. Arquitectura

| Pieza | Tecnología |
|---|---|
| Web | HTML + CSS + JavaScript sin compilación (`web/`) |
| Vista previa en directo | GitHub Pages, publicado por GitHub Actions en cada push (modo demostración sin servidor) |
| Servidor | PocketBase 0.40 (`servidor/`): esquema y reglas de seguridad en `pb_migrations/`, lógica (antispam, emails) en `pb_hooks/` |
| Mapas | Leaflet + OpenStreetMap |
| Email | SMTP configurable en PocketBase (universidad, Brevo, Resend…) |

### Modelo de datos

- **users**: nombre, email, institución, cargo, idioma, `aprobado`, `rol` (socio/admin)
- **laboratorios**: nombre, institución, departamento, dirección, ciudad, comunidad autónoma, web, ubicación (mapa), descripción ES/EN, responsable
- **maquinas**: laboratorio, tipo de ensayo (22 tipos), fabricante, modelo, año, capacidad (kN y otras unidades), rango de temperatura, normas, descripción ES/EN, foto, ficha PDF, servicio externo, `oculta` (moderación)
- **mensajes**: laboratorio/equipo destino (vacío = a la junta), datos del remitente, asunto, texto, aceptación de privacidad, leído
- **noticias**: noticia/evento, título/resumen/texto ES/EN, fecha, lugar, enlace, imagen, publicada

### Reglas de seguridad (comprobadas con `servidor/pruebas/prueba-api.mjs`, 29/29)
- Catálogo, laboratorios y noticias publicadas: lectura pública.
- Solo socios **aprobados** crean laboratorios y equipos, y solo en sus propios laboratorios.
- Nadie puede auto-aprobarse, hacerse admin ni tocar el campo de moderación.
- Mensajes: cualquiera puede enviar (con antispam y límite de envíos); solo el destinatario los lee.
- Los administradores aprueban socios, moderan equipos, publican noticias y leen los mensajes a la junta.

---

## 3. Fases

### Fase 0 — Puesta en marcha ✅
Repositorio en GitHub, publicación automática, plan.

### Fase 1 — Web institucional ✅
Inicio con cifras y novedades, La asociación, Actividades (noticias y eventos), Hazte socio, Contacto.
Bilingüe ES/EN, adaptada a móvil, accesible (navegación por teclado, contraste, etiquetas).
**Pendiente de contenido:** junta directiva, estatutos, cuota, domicilio (marcado en amarillo en la web).

### Fase 2 — Usuarios y login ✅
Registro, inicio de sesión, recuperación de contraseña, perfil, cambio de contraseña, borrado de cuenta,
aprobación de socios por la junta con avisos por email.

### Fase 3 — Catálogo de máquinas ✅
Panel "Mis laboratorios" (con ubicación en mapa) y "Mis equipos" (foto + ficha PDF).
Catálogo con buscador, filtros (tipo, comunidad, capacidad, servicio externo), orden, paginación y enlaces compartibles.
Fichas de equipo y de laboratorio con formulario de contacto. Bandeja de mensajes en el panel.

### Fase 4 — Administración ✅
Aprobar/revocar socios, nombrar administradores, moderar (ocultar) equipos, gestionar noticias y eventos,
bandeja de mensajes a la junta, estadísticas por tipo y comunidad, exportación a CSV/Excel. Mapa de laboratorios.

### Fase 5 — Mejoras y puesta en producción 🔶
- ✅ Política de privacidad y aviso legal (borradores, a revisar).
- ✅ Sin cookies de seguimiento (solo almacenamiento técnico).
- ✅ Guía de instalación del servidor: [DESPLIEGUE.md](DESPLIEGUE.md).
- ⏳ Contratar/obtener servidor y dominio; configurar SMTP y copias de seguridad.
- ⏳ Logo e identidad visual definitivos.
- 💡 Ideas futuras: solicitud formal de ensayo con presupuesto, verificación del email al registrarse,
  varios responsables por laboratorio, importación masiva de equipos desde Excel.

---

## 4. Flujo de trabajo para ver los cambios en directo

1. Los cambios se suben con `git push` a `main`.
2. GitHub Actions publica `web/` en GitHub Pages (≈1 minuto): <https://munizcmiguel.github.io/aecame-web/>
3. Sin servidor conectado, esa URL muestra datos de ejemplo. Para probar login y catálogo real: ver [DESPLIEGUE.md](DESPLIEGUE.md) §1.
