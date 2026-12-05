// Cabecera, pie de página y utilidades comunes a todas las páginas.

// Crea un elemento: el("a", {href: "x", class: "y"}, "texto", otroNodo)
function el(tag, attrs = {}, ...hijos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "dataset") Object.assign(n.dataset, v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const h of hijos.flat()) {
    if (h === undefined || h === null || h === false) continue;
    n.append(h instanceof Node ? h : String(h));
  }
  return n;
}

const $ = (sel, raiz = document) => raiz.querySelector(sel);
const parametro = (nombre) => new URLSearchParams(location.search).get(nombre);

function aviso(contenedor, texto, tipo = "info") {
  contenedor.replaceChildren(el("div", { class: `aviso aviso-${tipo}`, role: tipo === "error" ? "alert" : "status" }, texto));
}

function mensajeError(e) {
  return `${t("comun.error")}: ${e instanceof API.ErrorAPI ? e.detalle() : e.message}`;
}

function fecha(iso, conHora = false) {
  if (!iso) return "";
  const d = new Date(iso.replace(" ", "T"));
  const opc = { day: "numeric", month: "long", year: "numeric" };
  if (conHora) Object.assign(opc, { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString(idioma() === "es" ? "es-ES" : "en-GB", opc);
}

// Texto con saltos de línea → párrafos (sin interpretar HTML).
function parrafos(texto) {
  return String(texto || "").split(/\n{2,}/).filter((p) => p.trim()).map((p) => el("p", { class: "con-saltos" }, p.trim()));
}

function capacidad(m) {
  const partes = [];
  if (m.capacidad_kn) partes.push(`${m.capacidad_kn.toLocaleString(idioma())} kN`);
  if (m.capacidad_texto) partes.push(m.capacidad_texto);
  return partes.join(" · ") || "—";
}

function temperatura(m) {
  // La API guarda 0 en los números vacíos: 0 se trata como "sin dato".
  const min = m.temp_min || null, max = m.temp_max || null;
  if (min === null && max === null) return "";
  const es = idioma() === "es";
  if (min === null) return `${es ? "hasta" : "up to"} ${max} °C`;
  if (max === null) return `${es ? "desde" : "from"} ${min} °C`;
  return `${min} °C … ${max} °C`;
}

const AECAME = {
  listo: null,
};

(function montarPagina() {
  const pagina = document.body.dataset.pagina || "";
  const enlaces = [
    ["index.html", "nav.inicio", "inicio"],
    ["asociacion.html", "nav.asociacion", "asociacion"],
    ["actividades.html", "nav.actividades", "actividades"],
    ["catalogo.html", "nav.catalogo", "catalogo"],
    ["mapa.html", "nav.mapa", "mapa"],
    ["socios.html", "nav.socios", "socios"],
    ["contacto.html", "nav.contacto", "contacto"],
  ];

  const zonaUsuario = el("div", { class: "zona-usuario" });
  const lang = idioma();
  const selectorIdioma = el("div", { class: "idiomas", role: "group", "aria-label": "Idioma / Language" },
    el("button", { type: "button", class: lang === "es" ? "activo" : "", "aria-pressed": String(lang === "es"), onclick: () => cambiarIdioma("es") }, "ES"),
    el("button", { type: "button", class: lang === "en" ? "activo" : "", "aria-pressed": String(lang === "en"), onclick: () => cambiarIdioma("en") }, "EN"),
  );

  const menu = el("ul", { id: "menu-principal" },
    enlaces.map(([href, clave, id]) => el("li", {},
      el("a", { href, class: pagina === id ? "activo" : "", "aria-current": pagina === id ? "page" : undefined }, t(clave)))));

  const botonMenu = el("button", { type: "button", class: "boton-menu", "aria-expanded": "false", "aria-controls": "menu-principal" },
    el("span", { "aria-hidden": "true" }, "☰"), " ", t("nav.menu"));
  botonMenu.addEventListener("click", () => {
    const abierto = document.body.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });

  const cabecera = el("header", { class: "cabecera" },
    el("div", { class: "contenedor" },
      el("a", { href: "index.html", class: "logo", "aria-label": "AECAME – " + t("nav.inicio") },
        el("span", { class: "logo-marca", "aria-hidden": "true" }, "Æ"),
        el("span", {}, "AECA", el("b", {}, "ME"))),
      botonMenu,
      el("nav", { "aria-label": t("nav.menu") }, menu),
      el("div", { class: "cabecera-derecha" }, selectorIdioma, zonaUsuario)));

  const pie = el("footer", { class: "pie" },
    el("div", { class: "contenedor" },
      el("div", {},
        el("strong", {}, "AECAME"), el("br"), t("pie.nombre")),
      el("ul", { class: "pie-enlaces" },
        el("li", {}, el("a", { href: "contacto.html" }, t("nav.contacto"))),
        el("li", {}, el("a", { href: "privacidad.html" }, t("pie.privacidad"))),
        el("li", {}, el("a", { href: "aviso-legal.html" }, t("pie.legal")))),
      el("div", { class: "pie-copy" }, `© ${new Date().getFullYear()} AECAME`)));

  const saltar = el("a", { href: "#contenido", class: "saltar" }, lang === "es" ? "Saltar al contenido" : "Skip to content");
  document.body.prepend(saltar, cabecera);
  document.body.append(pie);
  const main = $("main");
  if (main && !main.id) main.id = "contenido";
  aplicarTextos();

  function pintarUsuario() {
    const u = API.usuario;
    zonaUsuario.replaceChildren();
    if (!u) {
      zonaUsuario.append(el("a", { href: "login.html", class: "boton boton-peq" + (pagina === "login" ? " activo" : "") }, t("nav.acceso")));
      return;
    }
    if (API.esAdmin) zonaUsuario.append(el("a", { href: "admin.html", class: "enlace-usuario" }, t("nav.admin")));
    zonaUsuario.append(
      el("a", { href: "panel.html", class: "enlace-usuario" }, t("nav.panel")),
      el("button", { type: "button", class: "boton boton-peq boton-claro", onclick: () => { API.salir(); location.href = "index.html"; } }, t("nav.salir")));
  }

  pintarUsuario();
  AECAME.listo = API.refrescar().then(pintarUsuario).catch(() => {});
})();
