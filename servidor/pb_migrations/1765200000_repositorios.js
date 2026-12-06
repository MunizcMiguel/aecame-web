/// <reference path="../pb_data/types.d.ts" />
// Repositorios de datos de ensayo: bases de datos estructuradas (rellenadas con las plantillas
// de la web) o archivos en otro formato, que cualquiera puede consultar y descargar.

const ADMIN = '@request.auth.rol = "admin"'
const PLANTILLAS = ["traccion", "compresion", "flexion", "impacto", "dureza", "fatiga", "fractura", "fluencia", "general"]
const LICENCIAS = ["cc_by", "cc_by_sa", "cc_by_nc", "cc0", "consultar"]

migrate((app) => {
  const users = app.findCollectionByNameOrId("users")
  const laboratorios = app.findCollectionByNameOrId("laboratorios")

  // El laboratorio es opcional; si se indica, tiene que ser uno del propio socio.
  const labPropio = '(@request.body.laboratorio:isset = false || @request.body.laboratorio = "" || @request.body.laboratorio.responsable = @request.auth.id)'
  const sinPrivilegios = "@request.body.oculto:isset = false"
  const autorAprobado = "@request.auth.aprobado = true && autor = @request.auth.id"

  const repositorios = new Collection({
    type: "base",
    name: "repositorios",
    listRule: `oculto = false || autor = @request.auth.id || ${ADMIN}`,
    viewRule: `oculto = false || autor = @request.auth.id || ${ADMIN}`,
    createRule: `${autorAprobado} && ${sinPrivilegios} && ${labPropio}`,
    updateRule: `(${autorAprobado} && ${sinPrivilegios} && @request.body.autor:isset = false && ${labPropio}) || ${ADMIN}`,
    deleteRule: `autor = @request.auth.id || ${ADMIN}`,
    fields: [
      { name: "titulo", type: "text", required: true, max: 200, presentable: true },
      { name: "titulo_en", type: "text", max: 200 },
      { name: "descripcion", type: "text", max: 5000 },
      { name: "descripcion_en", type: "text", max: 5000 },
      // Vacío = archivo en otro formato (solo descarga); si no, plantilla con la que se rellenaron los datos.
      { name: "plantilla", type: "select", maxSelect: 1, values: PLANTILLAS },
      { name: "datos", type: "json", maxSize: 15 * 1024 * 1024 },
      { name: "n_registros", type: "number", onlyInt: true, min: 0 },
      { name: "materiales", type: "text", max: 3000 },
      { name: "archivo", type: "file", maxSelect: 1, maxSize: 50 * 1024 * 1024 },
      { name: "licencia", type: "select", maxSelect: 1, values: LICENCIAS },
      { name: "referencia", type: "text", max: 500 },
      { name: "laboratorio", type: "relation", maxSelect: 1, cascadeDelete: false, collectionId: laboratorios.id },
      { name: "autor", type: "relation", required: true, maxSelect: 1, cascadeDelete: true, collectionId: users.id },
      // Copia pública del nombre del autor (la colección de usuarios no es pública).
      { name: "autor_nombre", type: "text", max: 150 },
      { name: "autor_institucion", type: "text", max: 200 },
      { name: "oculto", type: "bool" },
      { name: "created", type: "autodate", onCreate: true, onUpdate: false },
      { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
    ],
    indexes: [
      "CREATE INDEX idx_rep_autor ON repositorios (autor)",
      "CREATE INDEX idx_rep_plantilla ON repositorios (plantilla)",
    ],
  })
  app.save(repositorios)
}, (app) => {
  app.delete(app.findCollectionByNameOrId("repositorios"))
})
