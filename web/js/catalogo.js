// Catálogo con barra lateral de filtros, recuento por filtro y orden, al estilo de las tiendas en línea.
// Se cargan todos los equipos una vez (un catálogo de asociación tiene cientos, no millones) y se filtra en el navegador.

(async () => {
  const POR_PAGINA = 24;
  const RANGOS = [
    { id: "0-10", min: 0, max: 10 }, { id: "10-50", min: 10, max: 50 }, { id: "50-100", min: 50, max: 100 },
    { id: "100-250", min: 100, max: 250 }, { id: "250-1000", min: 250, max: 1000 }, { id: "1000-", min: 1000, max: Infinity },
  ];
  // Por defecto, los últimos equipos añadidos primero.
  const ORDENES = {
    recientes: (a, b) => cmpFecha(a, b),
    destacados: (a, b) => (b.servicio_externo - a.servicio_externo) || (!!b.foto - !!a.foto) || cmpFecha(a, b),
    capDesc: (a, b) => (b.capacidad_kn || 0) - (a.capacidad_kn || 0),
    capAsc: (a, b) => (a.capacidad_kn || Infinity) - (b.capacidad_kn || Infinity),
    fabricante: (a, b) => `${a.fabricante} ${a.modelo}`.localeCompare(`${b.fabricante} ${b.modelo}`, idioma()),
  };
  function cmpFecha(a, b) { return String(b.created || "").localeCompare(String(a.created || "")); }

  const sinAcentos = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const textoRango = (r) => r.max === Infinity ? t("cat.desde", { x: r.min }) : r.min === 0 ? t("cat.hasta", { x: r.max }) : t("cat.entre", { x: r.min, y: r.max });

  // ----- Estado (se refleja en la URL para poder compartir búsquedas) -----
  const url = new URLSearchParams(location.search);
  const lista = (k) => (url.get(k) ? url.get(k).split(",").filter(Boolean) : []);
  const estado = {
    q: url.get("q") || "",
    tipo: new Set(lista("tipo")), ccaa: new Set(lista("ccaa")), fab: new Set(lista("fab")),
    cap: url.get("cap") || "", serv: url.get("serv") === "1",
    orden: ORDENES[url.get("orden")] ? url.get("orden") : "recientes",
    vista: ["lista", "mapa"].includes(url.get("vista")) ? url.get("vista") : "rejilla",
    pagina: Number(url.get("p")) || 1,
  };
  const abiertas = new Set(); // facetas con "Ver más" desplegado

  function guardarURL() {
    const p = new URLSearchParams();
    if (estado.q) p.set("q", estado.q);
    for (const k of ["tipo", "ccaa", "fab"]) if (estado[k].size) p.set(k, [...estado[k]].join(","));
    if (estado.cap) p.set("cap", estado.cap);
    if (estado.serv) p.set("serv", "1");
    if (estado.orden !== "recientes") p.set("orden", estado.orden);
    if (estado.vista !== "rejilla") p.set("vista", estado.vista);
    if (estado.pagina > 1) p.set("p", estado.pagina);
    const qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  // ----- Datos -----
  const resultado = $("#lista");
  avisoDemo($("#avisos"));
  let todos;
  try {
    todos = API.disponible ? await API.todos("maquinas", { sort: "-created", expand: "laboratorio" }) : DEMO.maquinas;
  } catch (e) {
    return aviso(resultado, mensajeError(e), "error");
  }
  // Texto de búsqueda precalculado por equipo.
  for (const m of todos) {
    const l = m.expand?.laboratorio || {};
    m._texto = sinAcentos([m.fabricante, m.modelo, m.normas, m.descripcion, m.descripcion_en, m.capacidad_texto,
      t("tipo." + m.tipo), l.nombre, l.acronimo, l.institucion, l.ciudad, t("ccaa." + l.comunidad)].join(" "));
    m._ccaa = l.comunidad || "";
  }

  // Aplica todos los filtros salvo el indicado (para calcular el recuento de cada faceta).
  function filtrar(excepto) {
    const palabras = sinAcentos(estado.q).split(/\s+/).filter(Boolean);
    const rango = RANGOS.find((r) => r.id === estado.cap);
    return todos.filter((m) =>
      palabras.every((p) => m._texto.includes(p)) &&
      (excepto === "tipo" || !estado.tipo.size || estado.tipo.has(m.tipo)) &&
      (excepto === "ccaa" || !estado.ccaa.size || estado.ccaa.has(m._ccaa)) &&
      (excepto === "fab" || !estado.fab.size || estado.fab.has(m.fabricante)) &&
      (excepto === "serv" || !estado.serv || m.servicio_externo) &&
      (excepto === "cap" || !rango || (m.capacidad_kn > 0 && m.capacidad_kn >= rango.min && m.capacidad_kn < rango.max)));
  }

  function contar(items, clave) {
    const c = new Map();
    for (const m of items) c.set(clave(m), (c.get(clave(m)) || 0) + 1);
    return c;
  }

  // ----- Barra lateral -----
  function faceta(id, titulo, opciones, seleccion, etiquetaDe) {
    const visibles = abiertas.has(id) ? opciones : opciones.slice(0, 7);
    const grupo = el("fieldset", { class: "faceta" },
      el("legend", {}, titulo),
      el("ul", {}, visibles.map(([valor, n]) => el("li", {},
        el("label", { class: "check" + (n ? "" : " sin-resultados") },
          el("input", {
            type: "checkbox", checked: seleccion.has(valor), disabled: !n && !seleccion.has(valor),
            onchange: (ev) => { ev.target.checked ? seleccion.add(valor) : seleccion.delete(valor); cambiar(); },
          }),
          el("span", {}, etiquetaDe(valor), " ", el("span", { class: "recuento" }, `(${n})`)))))));
    if (opciones.length > 7) {
      grupo.append(el("button", {
        type: "button", class: "enlace-boton",
        onclick: () => { abiertas.has(id) ? abiertas.delete(id) : abiertas.add(id); pintarFacetas(); },
      }, abiertas.has(id) ? "▴ " + t("cat.verMenos") : "▾ " + t("cat.verMas")));
    }
    return grupo;
  }

  function pintarFacetas() {
    const ordenar = (mapa, seleccion, etiqueta) => {
      for (const v of seleccion) if (!mapa.has(v)) mapa.set(v, 0);
      return [...mapa.entries()].filter(([v]) => v).sort((a, b) => b[1] - a[1] || etiqueta(a[0]).localeCompare(etiqueta(b[0]), idioma()));
    };
    const etTipo = (v) => t("tipo." + v), etCcaa = (v) => t("ccaa." + v), etFab = (v) => v;
    const nServ = filtrar("serv").filter((m) => m.servicio_externo).length;
    const baseCap = filtrar("cap");

    $("#facetas-contenido").replaceChildren(
      el("fieldset", { class: "faceta" },
        el("legend", {}, t("cat.servicio")),
        el("label", { class: "check" },
          el("input", { type: "checkbox", checked: estado.serv, onchange: (ev) => { estado.serv = ev.target.checked; cambiar(); } }),
          el("span", {}, el("span", { class: "producto-sello", style: "display:inline" }, "✔ "), t("comun.si"), " ", el("span", { class: "recuento" }, `(${nServ})`)))),
      faceta("tipo", t("cat.tipo"), ordenar(contar(filtrar("tipo"), (m) => m.tipo), estado.tipo, etTipo), estado.tipo, etTipo),
      el("fieldset", { class: "faceta" },
        el("legend", {}, t("cat.rangoCap")),
        el("ul", { class: "rangos" },
          el("li", {}, el("button", { type: "button", class: "enlace-boton" + (estado.cap ? "" : " activo"), onclick: () => { estado.cap = ""; cambiar(); } }, t("cat.cualquiera"))),
          RANGOS.map((r) => {
            const n = baseCap.filter((m) => m.capacidad_kn > 0 && m.capacidad_kn >= r.min && m.capacidad_kn < r.max).length;
            return el("li", {}, el("button", {
              type: "button", class: "enlace-boton" + (estado.cap === r.id ? " activo" : ""), disabled: !n && estado.cap !== r.id,
              "aria-pressed": String(estado.cap === r.id), onclick: () => { estado.cap = estado.cap === r.id ? "" : r.id; cambiar(); },
            }, textoRango(r), " ", el("span", { class: "recuento" }, `(${n})`)));
          }))),
      faceta("ccaa", t("cat.comunidad"), ordenar(contar(filtrar("ccaa"), (m) => m._ccaa), estado.ccaa, etCcaa), estado.ccaa, etCcaa),
      faceta("fab", t("cat.fabricante"), ordenar(contar(filtrar("fab"), (m) => m.fabricante), estado.fab, etFab), estado.fab, etFab));
  }

  // ----- Resultados -----
  function hayFiltros() {
    return estado.q || estado.tipo.size || estado.ccaa.size || estado.fab.size || estado.cap || estado.serv;
  }

  function chips() {
    const quitar = (fn) => () => { fn(); cambiar(); };
    const c = [];
    if (estado.q) c.push([`“${estado.q}”`, quitar(() => { estado.q = ""; $("#buscar").value = ""; })]);
    if (estado.serv) c.push([t("cat.servicio"), quitar(() => { estado.serv = false; })]);
    estado.tipo.forEach((v) => c.push([t("tipo." + v), quitar(() => estado.tipo.delete(v))]));
    if (estado.cap) c.push([textoRango(RANGOS.find((r) => r.id === estado.cap)), quitar(() => { estado.cap = ""; })]);
    estado.ccaa.forEach((v) => c.push([t("ccaa." + v), quitar(() => estado.ccaa.delete(v))]));
    estado.fab.forEach((v) => c.push([v, quitar(() => estado.fab.delete(v))]));
    if (!c.length) return null;
    return el("div", { class: "chips" },
      c.map(([texto, fn]) => el("button", { type: "button", class: "chip", onclick: fn, "aria-label": `${texto} ✕` }, texto, el("span", { "aria-hidden": "true" }, " ✕"))),
      el("button", { type: "button", class: "enlace-boton", onclick: borrarTodo }, t("cat.borrarFiltros")));
  }

  function borrarTodo() {
    Object.assign(estado, { q: "", cap: "", serv: false });
    estado.tipo.clear(); estado.ccaa.clear(); estado.fab.clear();
    $("#buscar").value = "";
    cambiar();
  }

  function pintarResultados() {
    const items = filtrar().sort(ORDENES[estado.orden]);
    const total = items.length;
    const paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
    estado.pagina = Math.min(estado.pagina, paginas);
    const desde = (estado.pagina - 1) * POR_PAGINA;
    const pagina = items.slice(desde, desde + POR_PAGINA);

    const resumen = $("#resumen");
    resumen.replaceChildren(...[
      !hayFiltros() && estado.orden === "recientes" ? el("strong", { class: "resumen-titulo" }, t("cat.ultimos")) : null,
      total === 1 ? t("cat.mostrandoUno") : t("cat.mostrando", { a: total ? desde + 1 : 0, b: desde + pagina.length, n: total }),
      estado.q ? el("span", {}, ` ${t("cat.para")} `, el("strong", { class: "termino" }, `“${estado.q}”`)) : null,
    ].filter(Boolean));

    $("#chips").replaceChildren(chips() || "");
    const enMapa = estado.vista === "mapa";
    document.body.classList.toggle("vista-mapa", enMapa);
    $("#cat-cuerpo").classList.toggle("con-mapa", enMapa);
    $("#mapa-cat-caja").hidden = !enMapa;
    resultado.className = "productos productos-" + (enMapa ? "lista" : estado.vista);
    const tarjeta = (m) => {
      const a = tarjetaMaquina(m);
      a.dataset.lab = m.laboratorio;
      a.addEventListener("mouseenter", () => resaltarPin(m.laboratorio, true));
      a.addEventListener("mouseleave", () => resaltarPin(m.laboratorio, false));
      a.addEventListener("focusin", () => resaltarPin(m.laboratorio, true));
      a.addEventListener("focusout", () => resaltarPin(m.laboratorio, false));
      return a;
    };
    if (enMapa) pintarMapa(items);
    resultado.replaceChildren(...(pagina.length ? pagina.map(tarjeta) : [
      el("div", { class: "sin-resultados-caja" },
        el("p", { class: "h-sin" }, t("cat.sinResultados")),
        el("p", { class: "texto-gris" }, t("cat.prueba")),
        hayFiltros() ? el("button", { type: "button", class: "boton boton-borde", onclick: borrarTodo }, t("cat.borrarFiltros")) : null)]));

    const nav = $("#paginas");
    nav.replaceChildren();
    if (paginas > 1) {
      const ir = (p) => () => { estado.pagina = p; actualizar(); $("#resumen").scrollIntoView({ behavior: "smooth" }); };
      nav.append(el("button", { type: "button", class: "pag", disabled: estado.pagina <= 1, onclick: ir(estado.pagina - 1) }, "‹ " + t("comun.anterior")));
      for (let p = 1; p <= paginas; p++) {
        if (p === 1 || p === paginas || Math.abs(p - estado.pagina) <= 1) {
          nav.append(el("button", { type: "button", class: "pag" + (p === estado.pagina ? " activo" : ""), "aria-current": p === estado.pagina ? "page" : undefined, onclick: ir(p) }, p));
        } else if (Math.abs(p - estado.pagina) === 2) nav.append(el("span", { class: "pag-puntos" }, "…"));
      }
      nav.append(el("button", { type: "button", class: "pag", disabled: estado.pagina >= paginas, onclick: ir(estado.pagina + 1) }, t("comun.siguiente") + " ›"));
    }
    $("#contador-filtros").textContent = hayFiltros() ? ` (${total})` : "";
  }

  // ----- Vista en mapa (al estilo de los buscadores de alojamiento): una etiqueta por laboratorio -----
  let mapa, capa, ultimaClave = "";
  const pines = new Map(); // id de laboratorio -> marcador
  function resaltarPin(labId, si) {
    const p = pines.get(labId);
    if (!p) return;
    p.getElement()?.classList.toggle("activo", si);
    p.setZIndexOffset(si ? 1000 : 0);
  }
  function resaltarTarjetas(labId, si) {
    resultado.querySelectorAll(".producto").forEach((c) => c.classList.toggle("resaltado", si && c.dataset.lab === labId));
  }

  async function pintarMapa(items) {
    let L;
    try { L = await cargarLeaflet(); } catch { return aviso($("#mapa-cat"), t("comun.error"), "error"); }
    if (estado.vista !== "mapa") return;
    if (!mapa) {
      mapa = mapaBase(L, $("#mapa-cat"));
      capa = L.featureGroup().addTo(mapa);
    }
    mapa.invalidateSize();
    // Agrupa los equipos filtrados por laboratorio.
    const grupos = new Map();
    let sinUbicacion = 0;
    for (const m of items) {
      const lab = m.expand?.laboratorio;
      if (!tieneUbicacion(lab)) { sinUbicacion++; continue; }
      if (!grupos.has(lab.id)) grupos.set(lab.id, { lab, equipos: [] });
      grupos.get(lab.id).equipos.push(m);
    }
    capa.clearLayers();
    pines.clear();
    for (const { lab, equipos } of grupos.values()) {
      const n = equipos.length;
      const icono = L.divIcon({
        className: "pin-cat-ancla", iconSize: null, popupAnchor: [0, -30],
        html: `<span class="pin-cat"><span class="pin-cat-lab"></span><span class="pin-cat-n">${n}</span></span>`,
      });
      const pin = L.marker([lab.ubicacion.lat, lab.ubicacion.lon], {
        icon: icono, title: `${lab.nombre} — ${n === 1 ? t("cat.unEquipo") : t("cat.nEquipos", { n })}`, riseOnHover: true,
      });
      pin.on("add", () => { pin.getElement().querySelector(".pin-cat-lab").textContent = lab.acronimo || lab.ciudad || lab.nombre; });
      const urlLab = `laboratorio.html?id=${encodeURIComponent(lab.id)}`;
      pin.bindPopup(() => el("div", { class: "popup-cat" },
        el("strong", {}, lab.nombre),
        el("div", { class: "texto-gris" }, [lab.ciudad, lab.institucion].filter(Boolean).join(" · ")),
        el("ul", {}, equipos.slice(0, 6).map((m) => el("li", {},
          el("a", { href: `maquina.html?id=${encodeURIComponent(m.id)}` }, `${m.fabricante} ${m.modelo}`),
          el("span", { class: "texto-gris" }, " · " + t("tipo." + m.tipo))))),
        el("a", { href: urlLab, class: "popup-cat-todos" }, n > 6 ? `${t("cat.verTodosLab")} (${n}) ›` : t("cat.verTodosLab") + " ›")), { maxWidth: 280 });
      pin.on("mouseover", () => resaltarTarjetas(lab.id, true));
      pin.on("mouseout", () => resaltarTarjetas(lab.id, false));
      pin.on("click", () => {
        const primera = resultado.querySelector(`.producto[data-lab="${CSS.escape(lab.id)}"]`);
        if (primera && matchMedia("(min-width: 861px)").matches) primera.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      capa.addLayer(pin);
      pines.set(lab.id, pin);
    }
    const nota = $("#mapa-nota");
    nota.hidden = !sinUbicacion;
    nota.textContent = sinUbicacion ? t("cat.sinUbicacion", { n: sinUbicacion }) : "";
    // Reencuadra solo cuando cambia el conjunto de laboratorios (no al pasar de página).
    const clave = [...grupos.keys()].sort().join(",");
    if (clave !== ultimaClave) {
      ultimaClave = clave;
      if (grupos.size) mapa.fitBounds(capa.getBounds(), { padding: [40, 40], maxZoom: 11 });
      else mapa.setView([40.2, -3.6], 5);
    }
  }

  function actualizar() {
    guardarURL();
    pintarFacetas();
    pintarResultados();
  }
  function cambiar() { estado.pagina = 1; actualizar(); }

  // ----- Controles de la barra superior -----
  const orden = $("#orden");
  for (const k of Object.keys(ORDENES)) orden.add(new Option(t("orden." + k), k));
  orden.value = estado.orden;
  orden.addEventListener("change", () => { estado.orden = orden.value; cambiar(); });

  const buscar = $("#buscar");
  buscar.value = estado.q;
  $("#form-buscar").addEventListener("submit", (ev) => { ev.preventDefault(); estado.q = buscar.value.trim(); cambiar(); });
  let espera;
  buscar.addEventListener("input", () => { clearTimeout(espera); espera = setTimeout(() => { estado.q = buscar.value.trim(); cambiar(); }, 300); });

  document.querySelectorAll("[data-vista]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.vista === estado.vista));
    b.addEventListener("click", () => {
      estado.vista = b.dataset.vista;
      document.querySelectorAll("[data-vista]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      actualizar();
    });
  });

  $("#boton-filtros").addEventListener("click", () => {
    const abierto = document.body.classList.toggle("filtros-abiertos");
    $("#boton-filtros").setAttribute("aria-expanded", String(abierto));
  });

  actualizar();
})();
