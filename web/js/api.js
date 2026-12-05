// Cliente mínimo para la API REST de PocketBase.

const API = (() => {
  const cfg = window.AECAME_CONFIG || {};
  const enDemo = location.hostname.endsWith("github.io") || location.protocol === "file:";
  const base = (cfg.apiUrl || (enDemo ? "" : location.origin)).replace(/\/+$/, "");
  // Sin servidor (demostración): las peticiones las atiende DEMO_SERVIDOR (demo.js) dentro del navegador.
  const demo = !base && typeof window !== "undefined";
  const CLAVE = "aecame_auth";

  let auth = null;
  try { auth = JSON.parse(localStorage.getItem(CLAVE)); } catch { auth = null; }

  function guardarAuth(a) {
    auth = a;
    if (a) localStorage.setItem(CLAVE, JSON.stringify(a));
    else localStorage.removeItem(CLAVE);
  }

  class ErrorAPI extends Error {
    constructor(status, datos) {
      super(datos?.message || `Error ${status}`);
      this.status = status;
      this.datos = datos?.data || {};
    }
    // Primer mensaje de validación de campo, si lo hay.
    detalle() {
      const campos = Object.entries(this.datos);
      if (!campos.length) return this.message;
      return campos.map(([c, e]) => `${c}: ${e.message}`).join(" · ");
    }
  }

  async function peticion(ruta, { method = "GET", body, query } = {}) {
    if (demo) {
      if (typeof DEMO_SERVIDOR === "undefined") throw new ErrorAPI(0, { message: t("comun.sinServidor") });
      try {
        return await DEMO_SERVIDOR.peticion(ruta, { method, body, query: query || {} }, auth);
      } catch (e) {
        if (e.status === 401 && auth) guardarAuth(null);
        throw e instanceof ErrorAPI ? e : new ErrorAPI(e.status || 500, e.datos || { message: String(e.message || e) });
      }
    }
    const url = new URL(base + ruta);
    if (query) Object.entries(query).forEach(([k, v]) => v !== undefined && v !== "" && url.searchParams.set(k, v));
    const headers = {};
    if (auth?.token) headers.Authorization = auth.token;
    let cuerpo = body;
    if (body && !(body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
      cuerpo = JSON.stringify(body);
    }
    const r = await fetch(url, { method, headers, body: cuerpo });
    if (r.status === 204) return null;
    const datos = await r.json().catch(() => ({}));
    if (!r.ok) {
      if (r.status === 401 && auth) guardarAuth(null);
      throw new ErrorAPI(r.status, datos);
    }
    return datos;
  }

  // Escapa un valor para usarlo dentro de un filtro de PocketBase entre comillas dobles.
  const q = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  return {
    disponible: !!base || demo,
    demo,
    base,
    q,
    ErrorAPI,
    get usuario() { return auth?.record || null; },
    get esAdmin() { return auth?.record?.rol === "admin"; },

    lista(col, opciones = {}) {
      return peticion(`/api/collections/${col}/records`, { query: { perPage: 50, ...opciones } });
    },
    async todos(col, opciones = {}) {
      const out = [];
      for (let page = 1; ; page++) {
        const r = await this.lista(col, { ...opciones, page, perPage: 200, skipTotal: 1 });
        out.push(...r.items);
        if (r.items.length < 200) return out;
      }
    },
    uno(col, id, opciones = {}) {
      return peticion(`/api/collections/${col}/records/${encodeURIComponent(id)}`, { query: opciones });
    },
    crear(col, datos, opciones = {}) {
      return peticion(`/api/collections/${col}/records`, { method: "POST", body: datos, query: opciones });
    },
    actualizar(col, id, datos, opciones = {}) {
      return peticion(`/api/collections/${col}/records/${encodeURIComponent(id)}`, { method: "PATCH", body: datos, query: opciones });
    },
    borrar(col, id) {
      return peticion(`/api/collections/${col}/records/${encodeURIComponent(id)}`, { method: "DELETE" });
    },

    async entrar(email, password) {
      const r = await peticion("/api/collections/users/auth-with-password", { method: "POST", body: { identity: email, password } });
      guardarAuth(r);
      return r.record;
    },
    async refrescar() {
      if (!auth?.token || !(base || demo)) return null;
      try {
        guardarAuth(await peticion("/api/collections/users/auth-refresh", { method: "POST" }));
      } catch (e) {
        if (e.status === 401 || e.status === 403 || e.status === 404) guardarAuth(null);
      }
      return this.usuario;
    },
    actualizarUsuarioLocal(record) {
      if (auth) guardarAuth({ ...auth, record });
    },
    salir() { guardarAuth(null); },
    recuperar(email) {
      return peticion("/api/collections/users/request-password-reset", { method: "POST", body: { email } });
    },

    archivo(registro, nombre, thumb) {
      if (nombre && String(nombre).startsWith("data:")) return nombre; // archivo subido en la demostración
      if (!nombre || !base) return "";
      const url = `${base}/api/files/${registro.collectionId}/${registro.id}/${encodeURIComponent(nombre)}`;
      return thumb ? `${url}?thumb=${thumb}` : url;
    },
  };
})();
