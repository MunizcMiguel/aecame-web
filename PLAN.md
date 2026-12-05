# Plan de desarrollo — Web AECAME

**Asociación Española de Caracterización Mecánica Experimental**

Web pública de la asociación + catálogo colaborativo de equipamiento de ensayo mecánico,
donde los socios registrados dan de alta las máquinas de su laboratorio.

---

## 1. Arquitectura propuesta

| Pieza | Tecnología | Por qué |
|---|---|---|
| Frontend | HTML + CSS + JavaScript (sin compilación) | Fácil de mantener y de ver en directo; cada `git push` se publica solo |
| Alojamiento | **GitHub Pages** | Gratis, HTTPS, URL pública para verlo desde el móvil u otro ordenador |
| Usuarios / login | **Supabase Auth** (email + contraseña, enlace mágico) | Login seguro sin tener que mantener un servidor propio |
| Base de datos | **Supabase (PostgreSQL)** con *Row Level Security* | Cada usuario solo puede editar sus propias máquinas |
| Fotos y fichas técnicas | **Supabase Storage** | Subida de imágenes/PDF de cada equipo |
| Dominio (opcional) | `aecame.es` o similar apuntando a GitHub Pages | Imagen institucional |

> GitHub Pages solo sirve ficheros estáticos; todo lo "dinámico" (login, catálogo, subidas)
> lo resuelve Supabase desde el navegador. Si en el futuro se necesita lógica de servidor
> (pagos de cuotas, correos masivos…) se añaden *Edge Functions* de Supabase o se migra a Vercel/Netlify.

### Modelo de datos (primera versión)

- **perfiles**: `id` (= usuario), nombre, institución, laboratorio, ciudad, email de contacto, rol (`socio`, `admin`), aprobado (sí/no)
- **laboratorios**: `id`, nombre, institución, dirección, ciudad, comunidad autónoma, web, responsable (`perfil`)
- **maquinas**: `id`, laboratorio, tipo (universal, fatiga, impacto, dureza, fluencia, DMA, tribómetro, DIC/óptica…), fabricante, modelo, capacidad (kN), rango de temperatura, normas (ISO/ASTM), descripción, foto, disponibilidad para servicios externos, fecha de alta
- **Reglas de seguridad**: lectura pública del catálogo; alta/edición/borrado solo por el propietario o un administrador.

---

## 2. Fases

### Fase 0 — Puesta en marcha ✅ (hecho en esta sesión)
- Repositorio en GitHub + publicación automática con GitHub Pages.
- Esqueleto de la web: inicio, catálogo (con datos de ejemplo), acceso de socios (maqueta).
- Este plan de desarrollo.

### Fase 1 — Web institucional
- Identidad visual: logo, colores, tipografía.
- Páginas: Inicio, Quiénes somos (junta directiva, estatutos), Actividades / Congresos, Noticias, Hazte socio, Contacto.
- Diseño adaptado a móvil, accesibilidad básica, SEO (título, descripción, Open Graph).

### Fase 2 — Usuarios y login
- Crear proyecto Supabase (plan gratuito) y conectar las claves públicas a la web.
- Registro, inicio de sesión, recuperación de contraseña, cierre de sesión.
- Perfil de usuario (nombre, institución, laboratorio).
- **Aprobación de socios**: los registros nuevos quedan pendientes hasta que un administrador los valida (evita spam en el catálogo).

### Fase 3 — Catálogo de máquinas
- Panel "Mis máquinas": alta, edición y baja de equipos con formulario guiado.
- Subida de foto y ficha técnica (PDF).
- Catálogo público con buscador y filtros: tipo de ensayo, capacidad, comunidad autónoma, institución, norma.
- Ficha de detalle de cada máquina con contacto del laboratorio.

### Fase 4 — Administración
- Panel de administrador: aprobar socios, moderar fichas, exportar el catálogo a Excel/CSV.
- Estadísticas sencillas (nº de equipos por tipo y región).
- Mapa de laboratorios (Leaflet + OpenStreetMap).

### Fase 5 — Mejoras opcionales
- Solicitud de servicio/ensayo a un laboratorio desde la ficha.
- Versión en inglés.
- Dominio propio y correo institucional.
- Copias de seguridad periódicas de la base de datos.
- Cumplimiento RGPD: política de privacidad, aviso legal, consentimiento de cookies.

---

## 3. Flujo de trabajo para ver los cambios en directo

1. Los cambios se hacen en esta carpeta y se suben con `git push` a la rama `main`.
2. GitHub Pages republica la web automáticamente (≈1 minuto).
3. Se abre la URL pública desde cualquier ordenador o móvil.

---

## 4. Decisiones pendientes

- [ ] Logo y colores corporativos definitivos.
- [ ] ¿Registro abierto con aprobación manual, o solo por invitación?
- [ ] Campos obligatorios de cada máquina (¿lista cerrada de tipos de ensayo?).
- [ ] ¿Se muestra públicamente el email de contacto de cada laboratorio?
- [ ] Dominio propio.
