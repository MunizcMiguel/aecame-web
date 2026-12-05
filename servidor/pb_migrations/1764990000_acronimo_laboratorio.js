/// <reference path="../pb_data/types.d.ts" />
// Añade el acrónimo del laboratorio (se muestra en las tarjetas del catálogo: CIUDAD (ACRÓNIMO)).

migrate((app) => {
  const c = app.findCollectionByNameOrId("laboratorios")
  c.fields.addAt(1, new TextField({ name: "acronimo", max: 20 }))
  app.save(c)
}, (app) => {
  const c = app.findCollectionByNameOrId("laboratorios")
  c.fields.removeByName("acronimo")
  app.save(c)
})
