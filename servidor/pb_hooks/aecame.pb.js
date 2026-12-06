/// <reference path="../pb_data/types.d.ts" />
// Lógica de servidor de AECAME: antispam del formulario de contacto y avisos por email.
// Los avisos solo se envían si el SMTP está configurado en el panel de PocketBase
// (Settings → Mail settings). Si falla el envío, se registra en el log y no se bloquea nada.

// Normaliza mensajes: antispam (campo trampa) y laboratorio coherente con la máquina.
onRecordCreateRequest((e) => {
  const body = e.requestInfo().body || {}
  if (body.web_hp) {
    throw new BadRequestError("Solicitud rechazada.")
  }
  const maquinaId = e.record.getString("maquina")
  if (maquinaId) {
    const maquina = e.app.findRecordById("maquinas", maquinaId)
    e.record.set("laboratorio", maquina.getString("laboratorio"))
  }
  e.record.set("leido", false)
  e.next()
}, "mensajes")

// Aviso por email al destinatario de un mensaje nuevo.
onRecordAfterCreateSuccess((e) => {
  const utils = require(`${__hooks}/utils.js`)
  const m = e.record
  let destinatarios = []
  let laboratorio = ""
  const labId = m.getString("laboratorio")
  if (labId) {
    const lab = e.app.findRecordById("laboratorios", labId)
    laboratorio = lab.getString("nombre")
    const resp = e.app.findRecordById("users", lab.getString("responsable"))
    destinatarios = [resp.email()]
  } else {
    destinatarios = utils.emailsAdmins(e.app)
  }
  let maquina = ""
  if (m.getString("maquina")) {
    const q = e.app.findRecordById("maquinas", m.getString("maquina"))
    maquina = `${q.getString("fabricante")} ${q.getString("modelo")}`
  }
  const filas = [
    ["De", `${utils.esc(m.getString("nombre"))} &lt;${utils.esc(m.getString("email"))}&gt;`],
    ["Institución", utils.esc(m.getString("institucion"))],
    ["Teléfono", utils.esc(m.getString("telefono"))],
    ["Laboratorio", utils.esc(laboratorio)],
    ["Equipo", utils.esc(maquina)],
  ].filter((f) => f[1])
  const html = `<p>Has recibido una nueva solicitud a través de la web de AECAME.</p>
    <table>${filas.map((f) => `<tr><td><b>${f[0]}:</b></td><td>${f[1]}</td></tr>`).join("")}</table>
    <h3>${utils.esc(m.getString("asunto"))}</h3>
    <p style="white-space:pre-wrap">${utils.esc(m.getString("texto"))}</p>
    <p>Puedes responder directamente a este correo o verlo en tu panel: ${utils.urlWeb(e.app, "panel.html")}</p>`
  utils.enviar(e.app, destinatarios, `[AECAME] ${m.getString("asunto")}`, html, m.getString("email"))
  e.next()
}, "mensajes")

// Aviso a los administradores cuando alguien se registra.
onRecordAfterCreateSuccess((e) => {
  const utils = require(`${__hooks}/utils.js`)
  const u = e.record
  const html = `<p>Nuevo registro pendiente de aprobación en la web de AECAME:</p>
    <p><b>${utils.esc(u.getString("name"))}</b> (${utils.esc(u.email())})<br>
    ${utils.esc(u.getString("institucion"))} · ${utils.esc(u.getString("cargo"))}</p>
    <p>Apruébalo desde el panel de administración: ${utils.urlWeb(e.app, "admin.html")}</p>`
  utils.enviar(e.app, utils.emailsAdmins(e.app), "[AECAME] Nuevo socio pendiente de aprobación", html)
  e.next()
}, "users")

// Aviso al usuario cuando un administrador aprueba su cuenta.
onRecordAfterUpdateSuccess((e) => {
  const utils = require(`${__hooks}/utils.js`)
  const antes = e.record.original().getBool("aprobado")
  if (!antes && e.record.getBool("aprobado")) {
    const html = `<p>Hola ${utils.esc(e.record.getString("name"))},</p>
      <p>Tu cuenta en la web de AECAME ha sido aprobada. Ya puedes dar de alta tu laboratorio
      y sus equipos en el catálogo: ${utils.urlWeb(e.app, "panel.html")}</p>
      <hr><p><i>Your AECAME account has been approved. You can now add your laboratory and its equipment.</i></p>`
    utils.enviar(e.app, [e.record.email()], "[AECAME] Cuenta aprobada / Account approved", html)
  }
  e.next()
}, "users")

// Repositorios de datos: el autor lo fija el servidor (con su nombre público) y el resumen
// (número de registros y lista de materiales) se recalcula a partir de los datos.
onRecordCreateRequest((e) => {
  const utils = require(`${__hooks}/utils.js`)
  if (e.auth && !e.hasSuperuserAuth()) {
    e.record.set("autor", e.auth.id)
    e.record.set("autor_nombre", e.auth.getString("name"))
    e.record.set("autor_institucion", e.auth.getString("institucion"))
  }
  utils.resumirRepositorio(e.record)
  e.next()
}, "repositorios")

onRecordUpdateRequest((e) => {
  const utils = require(`${__hooks}/utils.js`)
  utils.resumirRepositorio(e.record)
  e.next()
}, "repositorios")
