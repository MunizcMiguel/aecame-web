// Panel del socio: perfil, laboratorios, equipos y mensajes recibidos.

(async () => {
  if (document.body.dataset.pagina !== "panel") return; // admin.html reutiliza pintarMensajes
  if (!API.disponible) {
    aviso($("#pestanas"), t("comun.sinServidor"), "demo");
    return;
  }
  await AECAME.listo;
  const yo = API.usuario;
  if (!yo) {
    location.replace("login.html?volver=panel.html");
    return;
  }
  const yoId = API.q(yo.id);
  if (!yo.aprobado) $("#avisos").append(el("div", { class: "aviso aviso-pendiente", role: "status" }, t("panel.pendiente")));

  const misLabs = () => API.todos("laboratorios", { filter: `responsable = "${yoId}"`, sort: "nombre" });
  const filtroMensajes = `laboratorio.responsable = "${yoId}"`;
  let noLeidos = 0;
  try {
    noLeidos = (await API.lista("mensajes", { filter: `${filtroMensajes} && leido = false`, perPage: 1 })).totalItems;
  } catch { /* sin mensajes */ }

  const botonBorrar = (col, id, alBorrar) => el("button", {
    class: "boton boton-borde boton-peq", type: "button",
    onclick: async () => {
      if (!confirm(t("comun.confirmarBorrar"))) return;
      try { await API.borrar(col, id); await alBorrar(); } catch (e) { alert(mensajeError(e)); }
    },
  }, t("comun.borrar"));

  // ----- Perfil -----
  async function pintarPerfil(panel) {
    const u = API.usuario;
    const estado = el("div", { "aria-live": "polite" });
    const selIdioma = el("select", { id: "c-idioma", name: "idioma" }, new Option("Español", "es"), new Option("English", "en"));
    selIdioma.value = u.idioma || idioma();
    const form = el("form", { class: "tarjeta" },
      el("h2", {}, t("panel.perfil")),
      el("p", { class: "dato" }, `${t("auth.email")}: `, el("strong", {}, u.email)),
      el("div", { class: "campos" },
        campo("name", "auth.nombre", { required: true, maxlength: 150, value: u.name || "" }),
        campo("institucion", "auth.institucion", { maxlength: 200, value: u.institucion || "" }),
        campo("cargo", "auth.cargo", { maxlength: 200, value: u.cargo || "" }),
        el("div", {}, el("label", { for: "c-idioma" }, "Idioma / Language"), selIdioma)),
      el("div", { class: "botones" }, el("button", { class: "boton", type: "submit" }, t("comun.guardar"))),
      estado);
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      enviarFormulario(form, estado, () => API.actualizar("users", u.id, d), (r) => {
        API.actualizarUsuarioLocal(r);
        aviso(estado, t("comun.guardado"), "ok");
      });
    });

    const estadoPass = el("div", { "aria-live": "polite" });
    const formPass = el("form", { class: "tarjeta", style: "margin-top:20px" },
      el("h2", {}, t("panel.cambiarPass")),
      el("input", { type: "text", name: "username", value: u.email, autocomplete: "username", hidden: true }),
      el("div", { class: "campos" },
        campo("oldPassword", "panel.passActual", { type: "password", required: true, autocomplete: "current-password" }),
        campo("password", "panel.passNueva", { type: "password", required: true, minlength: 8, autocomplete: "new-password" }),
        campo("passwordConfirm", "auth.pass2", { type: "password", required: true, minlength: 8, autocomplete: "new-password" })),
      el("div", { class: "botones" }, el("button", { class: "boton", type: "submit" }, t("comun.guardar"))),
      estadoPass);
    formPass.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(formPass).entries());
      delete d.username;
      if (d.password !== d.passwordConfirm) return aviso(estadoPass, t("auth.passDistinta"), "error");
      enviarFormulario(formPass, estadoPass, () => API.actualizar("users", u.id, d), async () => {
        await API.entrar(u.email, d.password); // el cambio de contraseña invalida la sesión anterior
        formPass.reset();
        aviso(estadoPass, t("comun.guardado"), "ok");
      });
    });

    const zonaBorrar = el("div", { class: "tarjeta", style: "margin-top:20px" },
      el("h2", {}, t("panel.borrarCuenta")),
      el("button", {
        class: "boton boton-peligro", type: "button",
        onclick: async () => {
          if (!confirm(t("panel.borrarCuentaConf"))) return;
          try { await API.borrar("users", u.id); API.salir(); location.href = "./"; } catch (e) { alert(mensajeError(e)); }
        },
      }, t("panel.borrarCuenta")));
    panel.replaceChildren(form, formPass, zonaBorrar);
  }

  // ----- Laboratorios -----
  async function pintarLabs(panel) {
    const labs = await misLabs();
    const recargar = () => pintarLabs(panel);
    panel.replaceChildren(
      el("div", { class: "botones", style: "margin-bottom:16px" },
        el("button", { class: "boton", type: "button", disabled: !yo.aprobado, onclick: () => formularioLaboratorio(null, recargar) }, "+ " + t("panel.nuevoLab"))),
      el("div", { class: "lista-items" },
        labs.length ? labs.map((l) => el("div", { class: "item" },
          el("div", { class: "info" },
            el("strong", {}, el("a", { href: `laboratorio.html?id=${l.id}` }, l.nombre)),
            el("p", { class: "dato" }, `${l.institucion} · ${l.ciudad} (${t("ccaa." + l.comunidad)})`)),
          el("div", { class: "botones" },
            el("button", { class: "boton boton-borde boton-peq", type: "button", disabled: !yo.aprobado, onclick: () => formularioLaboratorio(l, recargar) }, t("comun.editar")),
            botonBorrar("laboratorios", l.id, recargar))))
          : el("p", { class: "texto-gris" }, t("comun.vacio"))));
  }

  // ----- Equipos -----
  async function pintarEquipos(panel) {
    const [labs, maquinas] = await Promise.all([
      misLabs(),
      API.todos("maquinas", { filter: `laboratorio.responsable = "${yoId}"`, sort: "-created", expand: "laboratorio" }),
    ]);
    const recargar = () => pintarEquipos(panel);
    const puedeCrear = yo.aprobado && labs.length > 0;
    panel.replaceChildren(
      el("div", { class: "botones", style: "margin-bottom:16px" },
        el("button", { class: "boton", type: "button", disabled: !puedeCrear, onclick: () => formularioMaquina(null, labs, recargar) }, "+ " + t("panel.nuevoEquipo")),
        yo.aprobado && !labs.length ? el("span", { class: "texto-gris" }, t("panel.sinLabs")) : null),
      el("div", { class: "lista-items" },
        maquinas.length ? maquinas.map((m) => el("div", { class: "item" },
          el("div", { class: "miniatura" }, imagenMaquina(m, "400x300")),
          el("div", { class: "info" },
            el("strong", {}, el("a", { href: `maquina.html?id=${m.id}` }, `${m.fabricante} ${m.modelo}`)),
            m.oculta ? el("span", { class: "etiqueta etiqueta-roja", style: "margin-left:8px" }, t("panel.oculta")) : null,
            el("p", { class: "dato" }, `${t("tipo." + m.tipo)} · ${capacidad(m)} · ${m.expand?.laboratorio?.nombre || ""}`)),
          el("div", { class: "botones" },
            el("button", { class: "boton boton-borde boton-peq", type: "button", disabled: !yo.aprobado, onclick: () => formularioMaquina(m, labs, recargar) }, t("comun.editar")),
            botonBorrar("maquinas", m.id, recargar))))
          : el("p", { class: "texto-gris" }, t("comun.vacio"))));
  }

  // ----- Repositorios de datos -----
  async function pintarDatos(panel) {
    const [labs, reps] = await Promise.all([misLabs(), listarRepositorios(`autor = "${yoId}"`)]);
    const recargar = () => pintarDatos(panel);
    panel.replaceChildren(
      el("div", { class: "botones", style: "margin-bottom:16px" },
        el("button", { class: "boton", type: "button", disabled: !yo.aprobado, onclick: () => formularioRepositorio(null, labs, recargar) }, "+ " + t("rep.subir")),
        el("a", { class: "boton boton-borde", href: "repositorios.html#plantillas" }, t("rep.plantillas"))),
      el("div", { class: "lista-items" },
        reps.length ? reps.map((r) => itemRepositorio(r, [
          el("button", { class: "boton boton-borde boton-peq", type: "button", disabled: !yo.aprobado, onclick: () => formularioRepositorio(r, labs, recargar) }, t("comun.editar")),
          botonBorrar("repositorios", r.id, recargar)]))
          : el("p", { class: "texto-gris" }, t("comun.vacio"))));
  }

  // ----- Mensajes -----
  await pintarPestanas();

  async function pintarPestanas() {
    pestanas($("#pestanas"), [
      { id: "perfil", clave: "panel.perfil", pintar: pintarPerfil },
      { id: "laboratorios", clave: "panel.labs", pintar: pintarLabs },
      { id: "equipos", clave: "panel.equipos", pintar: pintarEquipos },
      { id: "datos", clave: "panel.datos", pintar: pintarDatos },
      { id: "mensajes", clave: "panel.mensajes", contador: noLeidos || null, pintar: (p) => pintarMensajes(p, filtroMensajes) },
    ], yo.aprobado ? "equipos" : "perfil");
  }
})();

// Bandeja de mensajes (también la usa la administración).
async function pintarMensajes(panel, filtro) {
  const mensajes = await API.todos("mensajes", { filter: filtro, sort: "-created", expand: "maquina,laboratorio" });
  if (!mensajes.length) return panel.replaceChildren(el("p", { class: "texto-gris" }, t("panel.sinMensajes")));
  panel.replaceChildren(el("div", { class: "lista-items" }, mensajes.map((m) => {
    const tarjeta = el("article", { class: "mensaje" + (m.leido ? "" : " no-leido") });
    const maq = m.expand?.maquina;
    const asunto = `Re: ${m.asunto}`;
    tarjeta.append(
      el("header", {},
        el("div", {},
          el("strong", {}, m.asunto), " ",
          m.leido ? null : el("span", { class: "etiqueta etiqueta-naranja" }, t("panel.nuevo")),
          el("p", { class: "dato" }, `${t("panel.de")}: ${m.nombre} <${m.email}>`, m.institucion ? ` · ${m.institucion}` : "", m.telefono ? ` · ☎ ${m.telefono}` : ""),
          maq ? el("p", { class: "dato" }, "⚙️ ", el("a", { href: `maquina.html?id=${maq.id}` }, `${maq.fabricante} ${maq.modelo}`)) : null),
        el("span", { class: "dato" }, fecha(m.created, true))),
      el("p", { class: "con-saltos" }, m.texto),
      el("div", { class: "botones" },
        el("a", { class: "boton boton-peq", href: `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(asunto)}` }, "✉️ " + t("panel.responder")),
        m.leido ? null : el("button", {
          class: "boton boton-borde boton-peq", type: "button",
          onclick: async () => { await API.actualizar("mensajes", m.id, { leido: true }); pintarMensajes(panel, filtro); },
        }, t("panel.marcarLeido")),
        el("button", {
          class: "boton boton-borde boton-peq", type: "button",
          onclick: async () => { if (confirm(t("comun.confirmarBorrar"))) { await API.borrar("mensajes", m.id); pintarMensajes(panel, filtro); } },
        }, t("comun.borrar"))));
    return tarjeta;
  })));
}
