/// <reference path="../pb_data/types.d.ts" />
// Utilidades compartidas por los hooks (cargadas con require dentro de cada hook).

module.exports = {
  esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
  },

  // URL pública de la web (variable de entorno AECAME_WEB_URL, o la Application URL de PocketBase).
  urlWeb(app, pagina) {
    const base = ($os.getenv("AECAME_WEB_URL") || app.settings().meta.appURL || "").replace(/\/+$/, "")
    return base ? `${base}/${pagina}` : pagina
  },

  emailsAdmins(app) {
    return app.findRecordsByFilter("users", 'rol = "admin"', "", 50, 0).map((r) => r.email())
  },

  enviar(app, para, asunto, html, responderA) {
    const lista = (para || []).filter(Boolean)
    if (!lista.length) return
    const meta = app.settings().meta
    if (!app.settings().smtp.enabled) {
      app.logger().info("AECAME: SMTP no configurado, email no enviado", "asunto", asunto)
      return
    }
    try {
      const msg = new MailerMessage({
        from: { address: meta.senderAddress, name: meta.senderName },
        to: lista.map((a) => ({ address: a })),
        subject: asunto,
        html: html,
      })
      if (responderA) msg.headers = { "Reply-To": responderA }
      app.newMailClient().send(msg)
    } catch (err) {
      app.logger().error("AECAME: fallo al enviar email", "asunto", asunto, "error", String(err))
    }
  },

  // Recalcula n_registros y materiales de un repositorio con datos estructurados.
  resumirRepositorio(record) {
    let filas = null
    try { filas = JSON.parse(record.getString("datos") || "null") } catch (_) { filas = null }
    if (!Array.isArray(filas)) {
      if (record.getString("plantilla")) throw new BadRequestError("Los datos no tienen el formato de la plantilla.")
      record.set("datos", null)
      return
    }
    if (filas.length > 200000) throw new BadRequestError("Demasiadas filas (máximo 200.000).")
    const vistos = {}
    const materiales = []
    for (const f of filas) {
      if (!f || typeof f !== "object" || Array.isArray(f)) throw new BadRequestError("Fila de datos no válida.")
      const m = String(f.material || "").trim()
      if (m && !vistos[m.toLowerCase()]) { vistos[m.toLowerCase()] = true; materiales.push(m) }
    }
    record.set("n_registros", filas.length)
    record.set("materiales", materiales.join("; ").slice(0, 3000))
  },
}
