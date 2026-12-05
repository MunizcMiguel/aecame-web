// Panel de administración de la asociación (usuarios con rol "admin").

(async () => {
  if (!API.disponible) return aviso($("#pestanas"), t("comun.sinServidor"), "demo");
  await AECAME.listo;
  if (!API.usuario) return location.replace("login.html?volver=admin.html");
  if (!API.esAdmin) return aviso($("#pestanas"), t("admin.noAutorizado"), "error");

  const [pendientes, mensajesNuevos] = await Promise.all([
    API.lista("users", { filter: "aprobado = false", perPage: 1 }).then((r) => r.totalItems),
    API.lista("mensajes", { filter: 'laboratorio = "" && leido = false', perPage: 1 }).then((r) => r.totalItems),
  ]);

  const accion = (texto, fn, clase = "boton-borde") => el("button", {
    class: `boton ${clase} boton-peq`, type: "button",
    onclick: async (ev) => {
      ev.target.disabled = true;
      try { await fn(); } catch (e) { alert(mensajeError(e)); ev.target.disabled = false; }
    },
  }, texto);

  // ----- Usuarios -----
  async function pintarUsuarios(panel) {
    const usuarios = await API.todos("users", { sort: "aprobado,-created" });
    const recargar = () => pintarUsuarios(panel);
    const yo = API.usuario.id;
    panel.replaceChildren(el("div", { class: "tabla-scroll" }, el("table", { class: "tabla" },
      el("thead", {}, el("tr", {}, ["auth.nombre", "auth.email", "auth.institucion", "admin.fecha", "comun.ver", ""].map((k) => el("th", { scope: "col" }, k ? t(k) : "")))),
      el("tbody", {}, usuarios.map((u) => el("tr", {},
        el("td", {}, el("strong", {}, u.name || "—"), u.cargo ? el("div", { class: "dato" }, u.cargo) : null),
        el("td", {}, el("a", { href: `mailto:${u.email}` }, u.email)),
        el("td", {}, u.institucion || ""),
        el("td", {}, fecha(u.created)),
        el("td", {},
          u.aprobado ? el("span", { class: "etiqueta etiqueta-verde" }, "✓ " + t("admin.aprobar").toLowerCase())
            : el("span", { class: "etiqueta etiqueta-naranja" }, t("admin.pendientes")),
          u.rol === "admin" ? el("span", { class: "etiqueta", style: "margin-left:4px" }, "admin") : null),
        el("td", {}, el("div", { class: "botones" },
          u.aprobado
            ? (u.id !== yo ? accion(t("admin.revocar"), async () => { await API.actualizar("users", u.id, { aprobado: false }); recargar(); }) : null)
            : accion(t("admin.aprobar"), async () => { await API.actualizar("users", u.id, { aprobado: true }); recargar(); }, ""),
          u.id === yo ? null : (u.rol === "admin"
            ? accion(t("admin.quitarAdmin"), async () => { await API.actualizar("users", u.id, { rol: "socio" }); recargar(); })
            : accion(t("admin.hacerAdmin"), async () => {
              if (confirm(`${t("admin.hacerAdmin")}: ${u.name || u.email}?`)) { await API.actualizar("users", u.id, { rol: "admin", aprobado: true }); recargar(); }
            })),
          u.id === yo ? null : accion(t("comun.borrar"), async () => {
            if (confirm(t("comun.confirmarBorrar"))) { await API.borrar("users", u.id); recargar(); }
          })))))))));
  }

  // ----- Equipos (moderación) -----
  async function pintarEquipos(panel) {
    const [maquinas, labs] = await Promise.all([
      API.todos("maquinas", { sort: "-created", expand: "laboratorio" }),
      API.todos("laboratorios", { sort: "nombre" }),
    ]);
    const recargar = () => pintarEquipos(panel);
    panel.replaceChildren(el("div", { class: "lista-items" }, maquinas.length ? maquinas.map((m) => el("div", { class: "item" },
      el("div", { class: "miniatura" }, imagenMaquina(m, "400x300")),
      el("div", { class: "info" },
        el("strong", {}, el("a", { href: `maquina.html?id=${m.id}` }, `${m.fabricante} ${m.modelo}`)),
        m.oculta ? el("span", { class: "etiqueta etiqueta-roja", style: "margin-left:8px" }, t("panel.oculta")) : null,
        el("p", { class: "dato" }, `${t("tipo." + m.tipo)} · ${m.expand?.laboratorio?.nombre || ""} · ${fecha(m.created)}`)),
      el("div", { class: "botones" },
        accion(m.oculta ? t("admin.mostrar") : t("admin.ocultar"), async () => { await API.actualizar("maquinas", m.id, { oculta: !m.oculta }); recargar(); }),
        accion(t("comun.editar"), async () => formularioMaquina(m, labs, recargar, { admin: true })),
        accion(t("comun.borrar"), async () => { if (confirm(t("comun.confirmarBorrar"))) { await API.borrar("maquinas", m.id); recargar(); } }))))
      : el("p", { class: "texto-gris" }, t("comun.vacio"))));
  }

  // ----- Noticias -----
  async function pintarNoticias(panel) {
    const noticias = await API.todos("noticias", { sort: "-fecha" });
    const recargar = () => pintarNoticias(panel);
    panel.replaceChildren(
      el("div", { class: "botones", style: "margin-bottom:16px" },
        el("button", { class: "boton", type: "button", onclick: () => formularioNoticia(null, recargar) }, "+ " + t("comun.nuevo"))),
      el("div", { class: "lista-items" }, noticias.length ? noticias.map((n) => el("div", { class: "item" },
        el("div", { class: "info" },
          el("span", { class: "etiqueta " + (n.tipo === "evento" ? "etiqueta-naranja" : "") }, t(n.tipo === "evento" ? "admin.evento" : "admin.noticia")),
          n.publicada ? null : el("span", { class: "etiqueta etiqueta-roja", style: "margin-left:6px" }, "✕ " + t("admin.publicada").toLowerCase()),
          el("p", { style: "margin:6px 0 0" }, el("strong", {}, n.titulo)),
          el("p", { class: "dato" }, fecha(n.fecha, true))),
        el("div", { class: "botones" },
          accion(t("comun.editar"), async () => formularioNoticia(n, recargar)),
          accion(t("comun.borrar"), async () => { if (confirm(t("comun.confirmarBorrar"))) { await API.borrar("noticias", n.id); recargar(); } }))))
        : el("p", { class: "texto-gris" }, t("comun.vacio"))));
  }

  // ----- Estadísticas -----
  function barras(titulo, conteo, prefijo) {
    const filas = Object.entries(conteo).sort((a, b) => b[1] - a[1]);
    const max = Math.max(1, ...filas.map((f) => f[1]));
    return el("section", { class: "tarjeta", style: "margin-bottom:20px" },
      el("h2", { style: "font-size:1.2rem" }, titulo),
      filas.length ? el("div", { class: "barras", role: "table", "aria-label": titulo }, filas.map(([k, v]) => {
        const nombre = t(prefijo + k);
        return el("div", { class: "barra", role: "row", title: `${nombre}: ${v}` },
          el("span", { role: "rowheader" }, nombre),
          el("div", { class: "pista", "aria-hidden": "true" }, el("div", { class: "relleno", style: `width:${(v / max) * 100}%` })),
          el("span", { class: "valor", role: "cell" }, v));
      })) : el("p", { class: "texto-gris" }, t("comun.vacio")));
  }

  async function pintarEstadisticas(panel) {
    const [maquinas, labs, usuarios] = await Promise.all([
      API.todos("maquinas", { fields: "tipo" }),
      API.todos("laboratorios", { fields: "comunidad" }),
      API.todos("users", { fields: "aprobado" }),
    ]);
    const contar = (lista, campo) => lista.reduce((acc, x) => ((acc[x[campo]] = (acc[x[campo]] || 0) + 1), acc), {});
    panel.replaceChildren(
      el("div", { class: "cifras", style: "margin:0 0 24px" },
        el("div", { class: "cifra" }, el("strong", {}, usuarios.filter((u) => u.aprobado).length), el("span", {}, t("admin.usuarios"))),
        el("div", { class: "cifra" }, el("strong", {}, labs.length), el("span", {}, t("panel.labs").replace(/^Mis |^My /, ""))),
        el("div", { class: "cifra" }, el("strong", {}, maquinas.length), el("span", {}, t("admin.equipos")))),
      barras(t("admin.porTipo"), contar(maquinas, "tipo"), "tipo."),
      barras(t("admin.porComunidad"), contar(labs, "comunidad"), "ccaa."));
  }

  // ----- Exportar a CSV (Excel en español usa ";" como separador) -----
  function descargarCSV(nombre, cabeceras, filas) {
    const celda = (v) => {
      const s = v === null || v === undefined ? "" : String(v);
      // Evita que Excel interprete textos como fórmulas (los números negativos se dejan tal cual).
      const formula = /^[=+\-@]/.test(s) && isNaN(Number(s));
      return /[";\n\r]/.test(s) || formula ? `"${s.replace(/"/g, '""').replace(/^([=+\-@])/, formula ? "'$1" : "$1")}"` : s;
    };
    const csv = "﻿" + [cabeceras, ...filas].map((f) => f.map(celda).join(";")).join("\r\n");
    const a = el("a", { href: URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), download: nombre });
    document.body.append(a); a.click(); a.remove();
  }

  async function pintarExportar(panel) {
    const hoy = new Date().toISOString().slice(0, 10);
    panel.replaceChildren(el("div", { class: "tarjeta" }, el("div", { class: "botones" },
      accion("⬇ " + t("admin.exportEquipos"), async () => {
        const ms = await API.todos("maquinas", { sort: "laboratorio.nombre,tipo", expand: "laboratorio" });
        descargarCSV(`aecame-equipos-${hoy}.csv`,
          ["Laboratorio", "Acrónimo", "Institución", "Ciudad", "Comunidad", "Tipo", "Fabricante", "Modelo", "Capacidad (kN)", "Capacidad (otras)", "T mín (°C)", "T máx (°C)", "Normas", "Año", "Servicio externo", "Oculta", "Alta"],
          ms.map((m) => { const l = m.expand?.laboratorio || {}; return [l.nombre, l.acronimo, l.institucion, l.ciudad, t("ccaa." + l.comunidad), t("tipo." + m.tipo), m.fabricante, m.modelo, m.capacidad_kn || "", m.capacidad_texto, m.temp_min || "", m.temp_max || "", m.normas, m.anio || "", m.servicio_externo ? "Sí" : "No", m.oculta ? "Sí" : "No", m.created.slice(0, 10)]; }));
      }, ""),
      accion("⬇ " + t("admin.exportUsuarios"), async () => {
        const us = await API.todos("users", { sort: "name" });
        descargarCSV(`aecame-socios-${hoy}.csv`, ["Nombre", "Email", "Institución", "Cargo", "Aprobado", "Rol", "Alta"],
          us.map((u) => [u.name, u.email, u.institucion, u.cargo, u.aprobado ? "Sí" : "No", u.rol || "socio", u.created.slice(0, 10)]));
      }, ""))));
  }

  pestanas($("#pestanas"), [
    { id: "usuarios", clave: "admin.usuarios", contador: pendientes || null, pintar: pintarUsuarios },
    { id: "equipos", clave: "admin.equipos", pintar: pintarEquipos },
    { id: "noticias", clave: "admin.noticias", pintar: pintarNoticias },
    { id: "mensajes", clave: "admin.mensajes", contador: mensajesNuevos || null, pintar: (p) => pintarMensajes(p, 'laboratorio = ""') },
    { id: "estadisticas", clave: "admin.estadisticas", pintar: pintarEstadisticas },
    { id: "exportar", clave: "admin.exportar", pintar: pintarExportar },
  ]);
})();
