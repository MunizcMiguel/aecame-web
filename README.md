# Web AECAME

Web de la **Asociación Española de Caracterización Mecánica Experimental**: web institucional bilingüe
y catálogo colaborativo de equipos de ensayo mecánico con acceso para socios.

- Vista previa (modo demostración): <https://munizcmiguel.github.io/aecame-web/>
- Plan de desarrollo: [PLAN.md](PLAN.md)
- Instalación y puesta en producción: [DESPLIEGUE.md](DESPLIEGUE.md)

## Estructura

```
web/                 Web (HTML/CSS/JS, sin compilación)
  js/config.js       URL del servidor y email de contacto
  js/i18n.js         Textos de la interfaz en español e inglés
servidor/
  pb_migrations/     Esquema de la base de datos y reglas de seguridad (PocketBase)
  pb_hooks/          Antispam y avisos por email
  pruebas/           Pruebas automáticas de las reglas de seguridad
  iniciar.ps1        Arranque en local (Windows)
.github/workflows/   Publicación automática en GitHub Pages
```
