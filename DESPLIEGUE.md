# Guía de despliegue — Web AECAME

La web tiene dos partes:

| Parte | Qué es | Dónde vive |
|---|---|---|
| **Web** (`web/`) | HTML, CSS y JavaScript | GitHub Pages (versión de demostración) y/o el propio servidor |
| **Servidor** (`servidor/`) | PocketBase: usuarios, laboratorios, equipos, mensajes, noticias y ficheros | Servidor propio de la asociación |

Mientras no haya servidor, la versión publicada en GitHub Pages funciona en **modo demostración**
(datos de ejemplo, sin login).

---

## 1. Probar en local (Windows)

1. Descarga PocketBase **v0.40.6** para Windows desde
   <https://github.com/pocketbase/pocketbase/releases> y deja `pocketbase.exe` en `servidor/bin/`.
2. Ejecuta:
   ```powershell
   powershell -ExecutionPolicy Bypass -File servidor\iniciar.ps1
   ```
3. La primera vez, crea el superusuario (cuenta técnica para el panel de PocketBase):
   ```powershell
   servidor\bin\pocketbase.exe superuser upsert TU_EMAIL TU_CONTRASEÑA --dir servidor\pb_data
   ```
4. Abre:
   - Web: <http://127.0.0.1:8090/>
   - Panel técnico de PocketBase: <http://127.0.0.1:8090/_/>

Las migraciones de `servidor/pb_migrations/` crean todas las tablas y reglas de seguridad automáticamente.

### Pruebas automáticas de seguridad
Con el servidor en marcha:
```powershell
node servidor\pruebas\prueba-api.mjs http://127.0.0.1:8090 SUPERUSUARIO_EMAIL SUPERUSUARIO_PASS servidor\pruebas\foto.png
```
Comprueba 29 reglas (aprobación de socios, que nadie edite equipos ajenos, privacidad de mensajes…).
Crea usuarios de prueba: úsalo solo en local, nunca contra el servidor real.

---

## 2. Instalar en el servidor de la asociación (Linux)

Requisitos: un servidor Linux con acceso a Internet y un **dominio** (p. ej. `aecame.es`)
apuntando a su IP. PocketBase consume muy poco: 1 CPU y 1 GB de RAM sobran.

```bash
# 1) Usuario y carpeta
sudo useradd --system --home /opt/aecame --shell /usr/sbin/nologin aecame
sudo mkdir -p /opt/aecame && cd /opt/aecame

# 2) PocketBase (versión fijada; comprobar el checksum publicado en la release)
sudo curl -LO https://github.com/pocketbase/pocketbase/releases/download/v0.40.6/pocketbase_0.40.6_linux_amd64.zip
sudo unzip pocketbase_0.40.6_linux_amd64.zip pocketbase && sudo rm pocketbase_0.40.6_linux_amd64.zip

# 3) Código de la web (este repositorio)
sudo git clone https://github.com/MunizcMiguel/aecame-web.git repo
sudo chown -R aecame:aecame /opt/aecame
```

Servicio `systemd` (`/etc/systemd/system/aecame.service`):

```ini
[Unit]
Description=AECAME (PocketBase)
After=network.target

[Service]
User=aecame
WorkingDirectory=/opt/aecame
Environment=AECAME_WEB_URL=https://aecame.es
ExecStart=/opt/aecame/pocketbase serve aecame.es \
  --dir=/opt/aecame/pb_data \
  --migrationsDir=/opt/aecame/repo/servidor/pb_migrations \
  --hooksDir=/opt/aecame/repo/servidor/pb_hooks \
  --publicDir=/opt/aecame/repo/web
Restart=always
AmbientCapabilities=CAP_NET_BIND_SERVICE

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now aecame
sudo -u aecame /opt/aecame/pocketbase superuser upsert TU_EMAIL TU_CONTRASEÑA --dir /opt/aecame/pb_data
```

Pasar el dominio a `serve` hace que PocketBase obtenga y renueve solo el certificado HTTPS (Let's Encrypt);
los puertos 80 y 443 deben estar abiertos. Si la universidad ya tiene un proxy (nginx/Apache), en su lugar se usa
`serve --http=127.0.0.1:8090` y se redirige el dominio a ese puerto.

**Actualizar la web** tras cambios en GitHub:
```bash
cd /opt/aecame/repo && sudo -u aecame git pull && sudo systemctl restart aecame
```

### Conectar la versión de GitHub Pages al servidor (opcional)
Si se quiere seguir usando GitHub Pages además del dominio propio, pon la URL del servidor en
`web/js/config.js` → `apiUrl: "https://aecame.es"`. PocketBase acepta por defecto peticiones de cualquier
origen; para limitarlo, añade a `ExecStart` la opción `--origins=https://aecame.es,https://munizcmiguel.github.io`.

---

## 3. Configuración en el panel de PocketBase (`https://TU_DOMINIO/_/`)

1. **Settings → Application**: nombre `AECAME`, *Application URL* `https://aecame.es`.
2. **Settings → Mail settings**: activar SMTP (servidor de correo de la universidad, Brevo, Resend, etc.),
   remitente p. ej. `no-responder@aecame.es`. Sin esto no se envían: avisos de mensajes nuevos,
   avisos de registro a la junta, aprobación de cuentas ni recuperación de contraseña.
3. **Primer administrador de la web**: regístrate en la web como socio; luego en el panel
   (*Collections → users*) edita tu usuario y marca `aprobado = true` y `rol = admin`.
   A partir de ahí, el resto de administradores se nombran desde la página **Administración** de la web.
4. **Settings → Backups**: activa copias automáticas diarias (y, si es posible, almacenamiento S3 externo).

## 4. Cosas a revisar antes de abrir al público

- [ ] Textos legales (`privacidad.html`, `aviso-legal.html`) con NIF, domicilio y registro.
- [ ] Junta directiva y documentos en `asociacion.html`.
- [ ] Email de contacto en `web/js/config.js`.
- [ ] Logo definitivo (sustituir `web/img/favicon.svg` y el logo de texto en `web/js/layout.js`).
- [ ] SMTP configurado y probado (recuperar contraseña de una cuenta de prueba).
- [ ] Copias de seguridad activadas.
