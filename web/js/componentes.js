// Piezas reutilizables entre páginas.

const ICONO_TIPO = {
  universal: "⚙️", traccion: "↔️", compresion: "⬇️", flexion: "〰️", fatiga: "🔁", fractura: "💥", impacto: "🔨",
  dureza: "💎", fluencia: "🌡️", torsion: "🔄", biaxial: "✚", alta_velocidad: "⚡", dma: "📈", tribologia: "⚪",
  nanoindentacion: "🔬", dic: "📷", extensometria: "📏", emision_acustica: "🔊", termografia: "🔥", ultrasonidos: "📡",
  climatica: "❄️", otro: "🧪",
};

function avisoDemo(contenedor) {
  if (!API.demo) return;
  contenedor.prepend(el("div", { class: "aviso aviso-demo", role: "note" }, t("comun.demo"), " ",
    el("button", {
      type: "button", class: "enlace-boton",
      onclick: () => { if (confirm(t("comun.demoReiniciar") + "?")) { DEMO_SERVIDOR.reiniciar(); location.reload(); } },
    }, t("comun.demoReiniciar"))));
}

// Foto real del equipo o, si no tiene, ilustración de muestra del tipo con el sello "Example".
function imagenMaquina(m, thumb) {
  const url = API.archivo(m, m.foto, thumb);
  if (url) return el("img", { src: url, alt: `${m.fabricante} ${m.modelo}`, loading: "lazy" });
  const caja = el("span", { class: "muestra", title: t("cat.imagenMuestra") });
  caja.innerHTML = ILUSTRACION(m.tipo); // SVG estático propio, sin datos del usuario
  caja.append(el("span", { class: "sello-ejemplo", "aria-hidden": "true" }, "Example"),
    el("span", { class: "oculto-visual" }, t("cat.imagenMuestra")));
  return caja;
}

// Tarjeta compacta del catálogo: toda la tarjeta enlaza a la ficha (enlace del título estirado).
function tarjetaMaquina(m) {
  const lab = m.expand?.laboratorio || {};
  const url = `maquina.html?id=${encodeURIComponent(m.id)}`;
  const temp = temperatura(m);
  const tieneCap = m.capacidad_kn || m.capacidad_texto;
  return el("article", { class: "producto" },
    el("div", { class: "producto-img" }, imagenMaquina(m, "400x300")),
    el("div", { class: "producto-info" },
      m.oculta ? el("span", { class: "etiqueta etiqueta-roja" }, t("panel.oculta")) : null,
      el("h3", { class: "producto-titulo" }, el("a", { href: url }, `${m.fabricante} ${m.modelo}`)),
      el("p", { class: "producto-tipo" }, t("tipo." + m.tipo)),
      tieneCap || temp ? el("p", { class: "producto-specs" },
        tieneCap ? el("span", { class: "producto-cifra" }, capacidad(m)) : null,
        temp ? el("span", { class: "producto-temp" }, "🌡 " + temp) : null) : null,
      m.normas ? el("p", { class: "producto-normas", title: m.normas }, m.normas) : null,
      el("p", { class: "producto-pie" },
        // CIUDAD (ACRÓNIMO); sin acrónimo se usa el nombre del laboratorio.
        el("span", { class: "producto-lab", title: [lab.nombre, lab.institucion].filter(Boolean).join(" — ") },
          lab.ciudad ? el("span", { class: "producto-ciudad" }, lab.ciudad) : null,
          lab.acronimo || lab.nombre ? ` (${lab.acronimo || lab.nombre})` : ""),
        m.servicio_externo ? el("span", { class: "producto-sello", title: t("cat.servicioSi") }, "✔ ", el("span", { class: "sello-texto" }, t("cat.servicioCorto"))) : null)));
}

// Formulario de contacto. destino: { laboratorio, maquina } (vacío = a la asociación).
function formularioContacto(destino = {}, asuntoInicial = "") {
  const estado = el("div", { "aria-live": "polite" });
  const campo = (id, clave, attrs = {}, tag = "input") => [
    el("label", { for: id, class: attrs.required ? "obligatorio" : "" }, t(clave)),
    el(tag, { id, name: id, ...attrs }),
  ];
  const form = el("form", { novalidate: false },
    el("p", { class: "ayuda" }, t("contacto.aviso")),
    el("div", { class: "campos" },
      el("div", {}, ...campo("nombre", "contacto.nombre", { required: true, maxlength: 150, autocomplete: "name" })),
      el("div", {}, ...campo("email", "contacto.email", { type: "email", required: true, autocomplete: "email" })),
      el("div", {}, ...campo("institucion", "contacto.institucion", { maxlength: 200, autocomplete: "organization" })),
      el("div", {}, ...campo("telefono", "contacto.telefono", { type: "tel", maxlength: 30, autocomplete: "tel" })),
      el("div", { class: "campo-ancho" }, ...campo("asunto", "contacto.asunto", { required: true, maxlength: 200, value: asuntoInicial })),
      el("div", { class: "campo-ancho" }, ...campo("texto", "contacto.texto", { required: true, maxlength: 5000 }, "textarea"))),
    // Campo trampa antispam: invisible para personas.
    el("div", { class: "trampa", "aria-hidden": "true" },
      el("label", { for: "web_hp" }, "Web"), el("input", { id: "web_hp", name: "web_hp", tabindex: "-1", autocomplete: "off" })),
    el("label", { class: "check" }, el("input", { type: "checkbox", name: "acepta_privacidad", required: true }),
      el("span", {}, t("contacto.privacidad"), " (", el("a", { href: "privacidad.html", target: "_blank" }, t("pie.privacidad")), ")")),
    el("div", { class: "botones" }, el("button", { class: "boton", type: "submit" }, t("comun.enviar"))),
    estado);

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (!API.disponible) return aviso(estado, t("comun.sinServidor"), "demo");
    const boton = form.querySelector("button[type=submit]");
    boton.disabled = true;
    const fd = new FormData(form);
    const datos = Object.fromEntries(fd.entries());
    datos.acepta_privacidad = fd.has("acepta_privacidad");
    if (destino.laboratorio) datos.laboratorio = destino.laboratorio;
    if (destino.maquina) datos.maquina = destino.maquina;
    try {
      await API.crear("mensajes", datos);
      form.reset();
      aviso(estado, t("contacto.enviado"), "ok");
    } catch (e) {
      aviso(estado, mensajeError(e), "error");
    } finally {
      boton.disabled = false;
    }
  });
  return form;
}

// Carga Leaflet (mapas) bajo demanda desde CDN.
function cargarLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  return new Promise((ok, ko) => {
    const css = el("link", { rel: "stylesheet", href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
      integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=", crossorigin: "" });
    const js = el("script", { src: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
      integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=", crossorigin: "" });
    js.onload = () => ok(window.L);
    js.onerror = ko;
    document.head.append(css, js);
  });
}

function mapaBase(L, contenedor, opciones = {}) {
  const mapa = L.map(contenedor, { scrollWheelZoom: false, ...opciones }).setView([40.2, -3.6], 5);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mapa);
  return mapa;
}

const tieneUbicacion = (lab) => lab?.ubicacion && (lab.ubicacion.lat || lab.ubicacion.lon);

// Pestañas accesibles: [{id, clave, pintar(contenedor)}]
function pestanas(contenedor, lista, inicial) {
  const barra = el("div", { class: "pestanas", role: "tablist" });
  const panel = el("div", { role: "tabpanel" });
  const botones = {};
  async function abrir(id) {
    for (const [k, b] of Object.entries(botones)) b.setAttribute("aria-selected", String(k === id));
    history.replaceState(null, "", "#" + id);
    panel.replaceChildren(el("p", { class: "texto-gris" }, t("comun.cargando")));
    const p = lista.find((x) => x.id === id);
    try { await p.pintar(panel); } catch (e) { aviso(panel, mensajeError(e), "error"); }
  }
  for (const p of lista) {
    botones[p.id] = el("button", { type: "button", role: "tab", "aria-selected": "false", onclick: () => abrir(p.id) },
      t(p.clave), p.contador ? el("span", { class: "contador" }, p.contador) : null);
    barra.append(botones[p.id]);
  }
  contenedor.replaceChildren(barra, panel);
  const desdeHash = location.hash.slice(1);
  abrir(lista.some((p) => p.id === desdeHash) ? desdeHash : inicial || lista[0].id);
  return { abrir };
}

// Construye un FormData con los campos de un formulario, incluyendo casillas desmarcadas como false.
function datosFormulario(form) {
  const fd = new FormData();
  for (const campo of form.elements) {
    if (!campo.name || campo.disabled) continue;
    if (campo.type === "checkbox") fd.append(campo.name, campo.checked ? "true" : "false");
    else if (campo.type === "file") { if (campo.files.length) fd.append(campo.name, campo.files[0]); }
    else fd.append(campo.name, campo.value);
  }
  return fd;
}
