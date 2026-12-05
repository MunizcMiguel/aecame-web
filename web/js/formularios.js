// Formularios de edición (laboratorio, equipo, noticia) compartidos por el panel y la administración.

function abrirDialogo(titulo, contenido) {
  const dlg = el("dialog", { "aria-label": titulo },
    el("div", { class: "dialogo-cuerpo" }, el("h2", {}, titulo), contenido));
  dlg.addEventListener("close", () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
  return dlg;
}

function campo(nombre, clave, attrs = {}, tag = "input", hijos = []) {
  return el("div", { class: attrs.ancho ? "campo-ancho" : "" },
    el("label", { for: "c-" + nombre, class: attrs.required ? "obligatorio" : "" }, t(clave)),
    el(tag, { id: "c-" + nombre, name: nombre, ...attrs, ancho: undefined }, ...hijos),
    attrs.ayuda ? el("p", { class: "ayuda" }, attrs.ayuda) : null);
}

function botonesForm(dlg) {
  return el("div", { class: "botones" },
    el("button", { class: "boton", type: "submit" }, t("comun.guardar")),
    el("button", { class: "boton boton-borde", type: "button", onclick: () => dlg.close() }, t("comun.cancelar")));
}

function selectCon(nombre, clave, valores, prefijo, actual, attrs = {}) {
  const s = el("select", { id: "c-" + nombre, name: nombre, ...attrs });
  if (!attrs.required) s.add(new Option("—", ""));
  opcionesSelect(s, valores, prefijo);
  s.value = actual || "";
  return el("div", {}, el("label", { for: "c-" + nombre, class: attrs.required ? "obligatorio" : "" }, t(clave)), s);
}

// Guarda con manejo de errores; onOk se ejecuta tras guardar.
async function enviarFormulario(form, estado, accion, onOk) {
  const boton = form.querySelector("button[type=submit]");
  boton.disabled = true;
  try {
    const r = await accion();
    if (onOk) await onOk(r);
  } catch (e) {
    aviso(estado, mensajeError(e), "error");
    estado.scrollIntoView({ block: "nearest" });
  } finally {
    boton.disabled = false;
  }
}

// ----- Laboratorio -----
function formularioLaboratorio(lab, alGuardar) {
  lab = lab || {};
  const estado = el("div", { "aria-live": "polite" });
  const mapaDiv = el("div", { class: "mapa-peq" });
  const lat = el("input", { type: "hidden", name: "lat", value: lab.ubicacion?.lat || "" });
  const lon = el("input", { type: "hidden", name: "lon", value: lab.ubicacion?.lon || "" });
  const textoPos = el("p", { class: "ayuda" });
  const pintarPos = () => { textoPos.textContent = lat.value ? `${(+lat.value).toFixed(5)}, ${(+lon.value).toFixed(5)}` : "—"; };
  pintarPos();

  const form = el("form", {},
    el("div", { class: "campos" },
      campo("nombre", "panel.nombreLab", { required: true, maxlength: 200, value: lab.nombre || "" }),
      campo("acronimo", "panel.acronimo", { required: true, maxlength: 20, placeholder: t("panel.acronimoPh"), value: lab.acronimo || "" }),
      campo("institucion", "cat.institucion", { required: true, maxlength: 200, value: lab.institucion || "" }),
      campo("departamento", "panel.departamento", { maxlength: 200, value: lab.departamento || "" }),
      campo("web", "cat.web", { type: "url", placeholder: "https://", value: lab.web || "" }),
      campo("direccion", "cat.direccion", { maxlength: 300, value: lab.direccion || "", ancho: true }),
      campo("ciudad", "panel.ciudad", { required: true, maxlength: 100, value: lab.ciudad || "" }),
      selectCon("comunidad", "cat.comunidad", COMUNIDADES, "ccaa.", lab.comunidad, { required: true }),
      campo("descripcion", "panel.descripcion", { maxlength: 3000, ancho: true }, "textarea", [lab.descripcion || ""]),
      campo("descripcion_en", "panel.descripcionEn", { maxlength: 3000, ancho: true }, "textarea", [lab.descripcion_en || ""])),
    el("label", {}, t("panel.ubicacion")), mapaDiv, textoPos, lat, lon,
    estado);
  const dlg = abrirDialogo(lab.id ? t("comun.editar") + ": " + lab.nombre : t("panel.nuevoLab"), form);
  form.append(botonesForm(dlg));

  cargarLeaflet().then((L) => {
    const mapa = mapaBase(L, mapaDiv);
    let marcador = null;
    const poner = (pos) => {
      if (marcador) marcador.setLatLng(pos); else marcador = L.marker(pos, { draggable: true }).addTo(mapa);
      marcador.on("dragend", () => { const p = marcador.getLatLng(); lat.value = p.lat; lon.value = p.lng; pintarPos(); });
    };
    if (lat.value) { poner([+lat.value, +lon.value]); mapa.setView([+lat.value, +lon.value], 13); }
    mapa.on("click", (e) => { lat.value = e.latlng.lat; lon.value = e.latlng.lng; poner(e.latlng); pintarPos(); });
    setTimeout(() => mapa.invalidateSize(), 100);
  }).catch(() => { mapaDiv.textContent = "No se pudo cargar el mapa."; });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const datos = {
      nombre: d.nombre, acronimo: d.acronimo.trim(), institucion: d.institucion, departamento: d.departamento, web: d.web, direccion: d.direccion,
      ciudad: d.ciudad, comunidad: d.comunidad, descripcion: d.descripcion, descripcion_en: d.descripcion_en,
      ubicacion: d.lat ? { lat: Number(d.lat), lon: Number(d.lon) } : { lat: 0, lon: 0 },
    };
    enviarFormulario(form, estado, () => {
      if (lab.id) return API.actualizar("laboratorios", lab.id, datos);
      return API.crear("laboratorios", { ...datos, responsable: API.usuario.id });
    }, async () => { dlg.close(); await alGuardar(); });
  });
}

// ----- Equipo -----
function formularioMaquina(m, labs, alGuardar, { admin = false } = {}) {
  m = m || {};
  const estado = el("div", { "aria-live": "polite" });
  const quitar = (nombre, archivo) => archivo
    ? el("label", { class: "check" }, el("input", { type: "checkbox", name: `quitar_${nombre}` }), `✕ ${archivo}`)
    : null;
  const selLab = el("select", { id: "c-laboratorio", name: "laboratorio", required: true },
    labs.map((l) => new Option(l.nombre, l.id)));
  selLab.value = m.laboratorio || labs[0]?.id || "";

  const form = el("form", {},
    el("div", { class: "campos" },
      el("div", {}, el("label", { for: "c-laboratorio", class: "obligatorio" }, t("cat.laboratorio")), selLab),
      selectCon("tipo", "cat.tipo", TIPOS, "tipo.", m.tipo, { required: true }),
      campo("fabricante", "panel.fabricante", { required: true, maxlength: 100, value: m.fabricante || "" }),
      campo("modelo", "panel.modelo", { required: true, maxlength: 100, value: m.modelo || "" }),
      campo("capacidad_kn", "panel.capKn", { type: "number", min: 0, step: "any", value: m.capacidad_kn || "" }),
      campo("capacidad_texto", "panel.capTexto", { maxlength: 100, value: m.capacidad_texto || "" }),
      campo("temp_min", "panel.tempMin", { type: "number", step: "any", value: m.temp_min || "" }),
      campo("temp_max", "panel.tempMax", { type: "number", step: "any", value: m.temp_max || "" }),
      campo("anio", "cat.anio", { type: "number", min: 1900, max: 2100, step: 1, value: m.anio || "" }),
      campo("normas", "cat.normas", { maxlength: 500, placeholder: t("panel.normasPh"), value: m.normas || "" }),
      campo("descripcion", "panel.descripcion", { maxlength: 3000, ancho: true }, "textarea", [m.descripcion || ""]),
      campo("descripcion_en", "panel.descripcionEn", { maxlength: 3000, ancho: true }, "textarea", [m.descripcion_en || ""]),
      el("div", {}, campo("foto", "panel.foto", { type: "file", accept: "image/jpeg,image/png,image/webp" }), quitar("foto", m.foto)),
      el("div", {}, campo("ficha", "panel.fichaPdf", { type: "file", accept: "application/pdf" }), quitar("ficha", m.ficha))),
    el("label", { class: "check", style: "margin-top:16px" },
      el("input", { type: "checkbox", name: "servicio_externo", checked: !!m.servicio_externo }), t("cat.servicioSi")),
    admin ? el("label", { class: "check" }, el("input", { type: "checkbox", name: "oculta", checked: !!m.oculta }), t("panel.oculta")) : null,
    estado);
  const dlg = abrirDialogo(m.id ? `${t("comun.editar")}: ${m.fabricante} ${m.modelo}` : t("panel.nuevoEquipo"), form);
  form.append(botonesForm(dlg));

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const fd = new FormData();
    for (const c of form.elements) {
      if (!c.name || c.name.startsWith("quitar_")) continue;
      if (c.type === "checkbox") fd.append(c.name, c.checked ? "true" : "false");
      else if (c.type === "file") { if (c.files.length) fd.append(c.name, c.files[0]); }
      else fd.append(c.name, c.value);
    }
    for (const nombre of ["foto", "ficha"]) {
      const q = form.elements[`quitar_${nombre}`];
      if (q?.checked && !fd.has(nombre)) fd.append(nombre, "");
    }
    enviarFormulario(form, estado, () => (m.id ? API.actualizar("maquinas", m.id, fd) : API.crear("maquinas", fd)),
      async () => { dlg.close(); await alGuardar(); });
  });
}

// ----- Noticia / evento (solo administradores) -----
function formularioNoticia(n, alGuardar) {
  n = n || { tipo: "noticia", fecha: new Date().toISOString() };
  const estado = el("div", { "aria-live": "polite" });
  // datetime-local trabaja en hora local; la API guarda en UTC.
  const d = new Date((n.fecha || "").replace(" ", "T"));
  const fechaLocal = isNaN(d) ? "" : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  const selTipo = el("select", { id: "c-tipo", name: "tipo", required: true },
    new Option(t("admin.noticia"), "noticia"), new Option(t("admin.evento"), "evento"));
  selTipo.value = n.tipo;
  const form = el("form", {},
    el("div", { class: "campos" },
      el("div", {}, el("label", { for: "c-tipo", class: "obligatorio" }, t("cat.tipo")), selTipo),
      campo("fecha", "admin.fecha", { type: "datetime-local", required: true, value: fechaLocal }),
      campo("titulo", "admin.titular", { required: true, maxlength: 200, value: n.titulo || "", ancho: true }),
      campo("titulo_en", "admin.tituloEn", { maxlength: 200, value: n.titulo_en || "", ancho: true }),
      campo("resumen", "admin.resumen", { maxlength: 500, ancho: true }, "textarea", [n.resumen || ""]),
      campo("resumen_en", "admin.resumenEn", { maxlength: 500, ancho: true }, "textarea", [n.resumen_en || ""]),
      campo("cuerpo", "admin.cuerpo", { maxlength: 20000, ancho: true, rows: 10 }, "textarea", [n.cuerpo || ""]),
      campo("cuerpo_en", "admin.cuerpoEn", { maxlength: 20000, ancho: true, rows: 10 }, "textarea", [n.cuerpo_en || ""]),
      campo("lugar", "admin.lugar", { maxlength: 200, value: n.lugar || "" }),
      campo("enlace", "admin.enlace", { type: "url", placeholder: "https://", value: n.enlace || "" }),
      campo("imagen", "admin.imagen", { type: "file", accept: "image/jpeg,image/png,image/webp" })),
    el("label", { class: "check", style: "margin-top:16px" },
      el("input", { type: "checkbox", name: "publicada", checked: !!n.publicada }), t("admin.publicada")),
    estado);
  const dlg = abrirDialogo(n.id ? t("comun.editar") : t("comun.nuevo"), form);
  form.append(botonesForm(dlg));
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const fd = datosFormulario(form);
    fd.set("fecha", new Date(form.elements.fecha.value).toISOString());
    enviarFormulario(form, estado, () => (n.id ? API.actualizar("noticias", n.id, fd) : API.crear("noticias", fd)),
      async () => { dlg.close(); await alGuardar(); });
  });
}
