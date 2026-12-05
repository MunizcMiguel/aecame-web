// Tarjetas de noticias y eventos.

function tarjetaNoticia(n) {
  const img = API.archivo(n, n.imagen, "800x450");
  const esEvento = n.tipo === "evento";
  return el("a", { href: `noticia.html?id=${encodeURIComponent(n.id)}`, class: "tarjeta tarjeta-enlace" },
    img ? el("div", { class: "tarjeta-img", style: "aspect-ratio:16/9" }, el("img", { src: img, alt: "", loading: "lazy" })) : null,
    el("div", { class: "cuerpo" },
      el("span", { class: "etiqueta " + (esEvento ? "etiqueta-naranja" : "") }, t(esEvento ? "admin.evento" : "admin.noticia")),
      el("p", { class: "noticia-fecha", style: "margin:8px 0 4px" }, fecha(n.fecha), n.lugar ? ` · ${n.lugar}` : ""),
      el("h3", {}, tc(n, "titulo")),
      el("p", { class: "dato" }, tc(n, "resumen"))));
}

function bloqueEvento(n) {
  const d = new Date(n.fecha.replace(" ", "T"));
  return el("a", { href: `noticia.html?id=${encodeURIComponent(n.id)}`, class: "tarjeta tarjeta-enlace", style: "padding:16px" },
    el("div", { class: "evento" },
      el("div", { class: "evento-dia" },
        el("strong", {}, d.getDate()),
        el("span", {}, d.toLocaleDateString(idioma() === "es" ? "es-ES" : "en-GB", { month: "short", year: "numeric" }))),
      el("div", {},
        el("h3", {}, tc(n, "titulo")),
        n.lugar ? el("p", { class: "dato" }, "📍 " + n.lugar) : null,
        el("p", { class: "dato" }, tc(n, "resumen")))));
}
