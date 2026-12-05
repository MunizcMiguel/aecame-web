/// <reference path="../pb_data/types.d.ts" />
// Esquema de datos de la web AECAME (PocketBase >= 0.40).

const ADMIN = '@request.auth.rol = "admin"'

const TIPOS_ENSAYO = [
  "universal", "traccion", "compresion", "flexion", "fatiga", "fractura", "impacto",
  "dureza", "fluencia", "torsion", "biaxial", "alta_velocidad", "dma", "tribologia",
  "nanoindentacion", "dic", "extensometria", "emision_acustica", "termografia",
  "ultrasonidos", "climatica", "otro",
]

const COMUNIDADES = [
  "andalucia", "aragon", "asturias", "baleares", "canarias", "cantabria",
  "castilla_la_mancha", "castilla_y_leon", "cataluna", "ceuta", "extremadura", "galicia",
  "la_rioja", "madrid", "melilla", "murcia", "navarra", "pais_vasco", "valencia",
]

const fechas = [
  { name: "created", type: "autodate", onCreate: true, onUpdate: false },
  { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
]

migrate((app) => {
  // ---------- usuarios ----------
  const users = app.findCollectionByNameOrId("users")
  users.fields.add(new TextField({ name: "institucion", max: 200 }))
  users.fields.add(new TextField({ name: "cargo", max: 200 }))
  users.fields.add(new BoolField({ name: "aprobado" }))
  users.fields.add(new SelectField({ name: "rol", maxSelect: 1, values: ["socio", "admin"] }))
  users.fields.add(new SelectField({ name: "idioma", maxSelect: 1, values: ["es", "en"] }))
  const propio = "id = @request.auth.id"
  const sinPrivilegios = "@request.body.aprobado:isset = false && @request.body.rol:isset = false"
  users.listRule = `${propio} || ${ADMIN}`
  users.viewRule = `${propio} || ${ADMIN}`
  users.createRule = sinPrivilegios
  users.updateRule = `(${propio} && ${sinPrivilegios}) || ${ADMIN}`
  users.deleteRule = `${propio} || ${ADMIN}`
  users.manageRule = ADMIN
  app.save(users)

  // ---------- laboratorios ----------
  const esResponsable = '@request.auth.aprobado = true && responsable = @request.auth.id'
  const laboratorios = new Collection({
    type: "base",
    name: "laboratorios",
    listRule: "",
    viewRule: "",
    createRule: esResponsable,
    updateRule: `(${esResponsable} && (@request.body.responsable:isset = false || @request.body.responsable = @request.auth.id)) || ${ADMIN}`,
    deleteRule: `responsable = @request.auth.id || ${ADMIN}`,
    fields: [
      { name: "nombre", type: "text", required: true, max: 200, presentable: true },
      { name: "institucion", type: "text", required: true, max: 200 },
      { name: "departamento", type: "text", max: 200 },
      { name: "direccion", type: "text", max: 300 },
      { name: "ciudad", type: "text", required: true, max: 100 },
      { name: "comunidad", type: "select", required: true, maxSelect: 1, values: COMUNIDADES },
      { name: "web", type: "url" },
      { name: "ubicacion", type: "geoPoint" },
      { name: "descripcion", type: "text", max: 3000 },
      { name: "descripcion_en", type: "text", max: 3000 },
      { name: "responsable", type: "relation", required: true, maxSelect: 1, cascadeDelete: true, collectionId: users.id },
      ...fechas,
    ],
    indexes: ["CREATE INDEX idx_lab_responsable ON laboratorios (responsable)"],
  })
  app.save(laboratorios)

  // ---------- máquinas ----------
  const duenoMaquina = '@request.auth.aprobado = true && laboratorio.responsable = @request.auth.id'
  const maquinas = new Collection({
    type: "base",
    name: "maquinas",
    listRule: `oculta = false || laboratorio.responsable = @request.auth.id || ${ADMIN}`,
    viewRule: `oculta = false || laboratorio.responsable = @request.auth.id || ${ADMIN}`,
    createRule: `${duenoMaquina} && @request.body.oculta:isset = false`,
    updateRule: `(${duenoMaquina} && @request.body.oculta:isset = false && (@request.body.laboratorio:isset = false || @request.body.laboratorio.responsable = @request.auth.id)) || ${ADMIN}`,
    deleteRule: `laboratorio.responsable = @request.auth.id || ${ADMIN}`,
    fields: [
      { name: "laboratorio", type: "relation", required: true, maxSelect: 1, cascadeDelete: true, collectionId: laboratorios.id },
      { name: "tipo", type: "select", required: true, maxSelect: 1, values: TIPOS_ENSAYO },
      { name: "fabricante", type: "text", required: true, max: 100, presentable: true },
      { name: "modelo", type: "text", required: true, max: 100, presentable: true },
      { name: "anio", type: "number", onlyInt: true, min: 1900, max: 2100 },
      { name: "capacidad_kn", type: "number", min: 0 },
      { name: "capacidad_texto", type: "text", max: 100 },
      { name: "temp_min", type: "number" },
      { name: "temp_max", type: "number" },
      { name: "normas", type: "text", max: 500 },
      { name: "descripcion", type: "text", max: 3000 },
      { name: "descripcion_en", type: "text", max: 3000 },
      { name: "foto", type: "file", maxSelect: 1, maxSize: 5 * 1024 * 1024, mimeTypes: ["image/jpeg", "image/png", "image/webp"], thumbs: ["400x300"] },
      { name: "ficha", type: "file", maxSelect: 1, maxSize: 10 * 1024 * 1024, mimeTypes: ["application/pdf"] },
      { name: "servicio_externo", type: "bool" },
      { name: "oculta", type: "bool" },
      ...fechas,
    ],
    indexes: [
      "CREATE INDEX idx_maq_laboratorio ON maquinas (laboratorio)",
      "CREATE INDEX idx_maq_tipo ON maquinas (tipo)",
    ],
  })
  app.save(maquinas)

  // ---------- mensajes (formulario de contacto) ----------
  // Sin laboratorio = mensaje dirigido a la asociación (lo leen los administradores).
  const destinatario = `(laboratorio != "" && laboratorio.responsable = @request.auth.id) || (laboratorio = "" && ${ADMIN})`
  const mensajes = new Collection({
    type: "base",
    name: "mensajes",
    listRule: destinatario,
    viewRule: destinatario,
    createRule: "@request.body.leido:isset = false",
    updateRule: destinatario,
    deleteRule: destinatario,
    fields: [
      { name: "laboratorio", type: "relation", maxSelect: 1, cascadeDelete: true, collectionId: laboratorios.id },
      { name: "maquina", type: "relation", maxSelect: 1, cascadeDelete: false, collectionId: maquinas.id },
      { name: "nombre", type: "text", required: true, max: 150 },
      { name: "email", type: "email", required: true },
      { name: "institucion", type: "text", max: 200 },
      { name: "telefono", type: "text", max: 30 },
      { name: "asunto", type: "text", required: true, max: 200 },
      { name: "texto", type: "text", required: true, max: 5000 },
      { name: "acepta_privacidad", type: "bool", required: true },
      { name: "leido", type: "bool" },
      ...fechas,
    ],
  })
  app.save(mensajes)

  // ---------- noticias y eventos ----------
  const noticias = new Collection({
    type: "base",
    name: "noticias",
    listRule: `publicada = true || ${ADMIN}`,
    viewRule: `publicada = true || ${ADMIN}`,
    createRule: ADMIN,
    updateRule: ADMIN,
    deleteRule: ADMIN,
    fields: [
      { name: "tipo", type: "select", required: true, maxSelect: 1, values: ["noticia", "evento"] },
      { name: "titulo", type: "text", required: true, max: 200, presentable: true },
      { name: "titulo_en", type: "text", max: 200 },
      { name: "resumen", type: "text", max: 500 },
      { name: "resumen_en", type: "text", max: 500 },
      { name: "cuerpo", type: "text", max: 20000 },
      { name: "cuerpo_en", type: "text", max: 20000 },
      { name: "fecha", type: "date", required: true },
      { name: "lugar", type: "text", max: 200 },
      { name: "enlace", type: "url" },
      { name: "imagen", type: "file", maxSelect: 1, maxSize: 5 * 1024 * 1024, mimeTypes: ["image/jpeg", "image/png", "image/webp"], thumbs: ["800x450"] },
      { name: "publicada", type: "bool" },
      ...fechas,
    ],
  })
  app.save(noticias)

  // ---------- ajustes generales ----------
  const s = app.settings()
  s.meta.appName = "AECAME"
  s.rateLimits.enabled = true
  s.rateLimits.rules.push(
    { label: "mensajes:create", audience: "", duration: 600, maxRequests: 5 },
    { label: "users:create", audience: "@guest", duration: 3600, maxRequests: 20 },
  )
  app.save(s)
}, (app) => {
  for (const n of ["noticias", "mensajes", "maquinas", "laboratorios"]) {
    app.delete(app.findCollectionByNameOrId(n))
  }
  const users = app.findCollectionByNameOrId("users")
  for (const f of ["institucion", "cargo", "aprobado", "rol", "idioma"]) users.fields.removeByName(f)
  app.save(users)
})
