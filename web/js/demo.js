// Datos de ejemplo para el modo demostración (cuando no hay servidor conectado).
// Imitan la forma de los registros que devuelve la API.

const DEMO = (() => {
  const labs = [
    { id: "lab1", nombre: "Laboratorio de ejemplo A", acronimo: "LEA", institucion: "Universidad de ejemplo", departamento: "Ciencia de Materiales", ciudad: "Gijón", comunidad: "asturias", web: "", ubicacion: { lat: 43.5235, lon: -5.6247 }, descripcion: "Laboratorio ficticio para la demostración del catálogo." },
    { id: "lab2", nombre: "Laboratorio de ejemplo B", acronimo: "LEB", institucion: "Centro tecnológico de ejemplo", departamento: "", ciudad: "Madrid", comunidad: "madrid", web: "", ubicacion: { lat: 40.4168, lon: -3.7038 }, descripcion: "Laboratorio ficticio para la demostración del catálogo." },
    { id: "lab3", nombre: "Laboratorio de ejemplo C", acronimo: "LEC", institucion: "Universidad de ejemplo", departamento: "Ingeniería Mecánica", ciudad: "Barcelona", comunidad: "cataluna", web: "", ubicacion: { lat: 41.3874, lon: 2.1686 }, descripcion: "Laboratorio ficticio para la demostración del catálogo." },
    { id: "lab4", nombre: "Laboratorio de ejemplo D", acronimo: "LED", institucion: "Empresa de ejemplo", departamento: "", ciudad: "Sevilla", comunidad: "andalucia", web: "", ubicacion: { lat: 37.3891, lon: -5.9845 }, descripcion: "Laboratorio ficticio para la demostración del catálogo." },
  ];
  const m = (id, lab, tipo, fabricante, modelo, extra) => ({
    id, laboratorio: lab, tipo, fabricante, modelo, capacidad_kn: 0, capacidad_texto: "", normas: "",
    temp_min: null, temp_max: null, anio: null, descripcion: "Equipo ficticio para la demostración.", servicio_externo: false, foto: "", ficha: "",
    expand: { laboratorio: labs.find((l) => l.id === lab) }, ...extra,
  });
  const maquinas = [
    m("m1", "lab1", "universal", "A", "UTM-100", { capacidad_kn: 100, normas: "ISO 6892-1, ASTM E8", temp_min: -70, temp_max: 350, servicio_externo: true }),
    m("m2", "lab2", "fatiga", "B", "Servo-250", { capacidad_kn: 250, normas: "ASTM E466, ISO 1099" }),
    m("m3", "lab3", "impacto", "C", "Pendulum-450", { capacidad_texto: "450 J", normas: "ISO 148-1", servicio_externo: true }),
    m("m4", "lab1", "dureza", "D", "HV-Auto", { capacidad_texto: "HV 0,01 – HV 10", normas: "ISO 6507" }),
    m("m5", "lab4", "fluencia", "E", "Creep-30", { capacidad_kn: 30, temp_max: 1000, normas: "ISO 204" }),
    m("m6", "lab2", "dic", "F", "DIC-3D", { capacidad_texto: "3D, 12 MP" }),
    m("m7", "lab3", "alta_velocidad", "G", "SHPB-20", { capacidad_texto: "hasta 10⁴ s⁻¹" }),
    m("m8", "lab4", "tribologia", "H", "Pin-on-disc", { capacidad_texto: "50 N", temp_max: 800, servicio_externo: true }),
    m("m9", "lab2", "universal", "A", "UTM-600", { capacidad_kn: 600, normas: "ISO 6892-1, ISO 7500-1", servicio_externo: true }),
    m("m10", "lab3", "universal", "I", "Electro-5", { capacidad_kn: 5, normas: "ISO 527, ASTM D638" }),
    m("m11", "lab1", "fatiga", "B", "Servo-50", { capacidad_kn: 50, temp_min: -40, temp_max: 250, normas: "ASTM E606" }),
    m("m12", "lab4", "fractura", "B", "Servo-100", { capacidad_kn: 100, normas: "ASTM E399, ISO 12135", servicio_externo: true }),
    m("m13", "lab2", "nanoindentacion", "J", "Nano-HT", { capacidad_texto: "500 mN", temp_max: 500 }),
    m("m14", "lab3", "dma", "K", "DMA-1", { capacidad_texto: "18 N", temp_min: -150, temp_max: 600, normas: "ISO 6721" }),
    m("m15", "lab1", "impacto", "C", "Drop-Tower", { capacidad_texto: "1800 J", normas: "ISO 6603-2", servicio_externo: true }),
    m("m16", "lab4", "torsion", "L", "Tor-500", { capacidad_texto: "500 N·m" }),
    m("m17", "lab2", "climatica", "M", "Cámara -70/+350", { temp_min: -70, temp_max: 350 }),
    m("m18", "lab3", "biaxial", "B", "Planar-4", { capacidad_kn: 100, servicio_externo: true }),
  ];
  // Fechas de alta ficticias: m1 es el más reciente.
  maquinas.forEach((x, i) => { x.created = new Date(Date.now() - i * 3 * 864e5).toISOString().replace("T", " "); });
  const hoy = new Date();
  const enDias = (d) => new Date(hoy.getTime() + d * 864e5).toISOString().replace("T", " ");
  const noticias = [
    { id: "n1", tipo: "evento", titulo: "Jornada anual de la asociación (ejemplo)", titulo_en: "Annual association meeting (example)", resumen: "Evento ficticio de demostración.", resumen_en: "Demo event.", fecha: enDias(40), lugar: "Por determinar", cuerpo: "Texto de ejemplo.", imagen: "" },
    { id: "n2", tipo: "noticia", titulo: "Nace la web de AECAME (ejemplo)", titulo_en: "AECAME website launched (example)", resumen: "Noticia ficticia de demostración.", resumen_en: "Demo news item.", fecha: enDias(-3), cuerpo: "Texto de ejemplo.", imagen: "" },
  ];

  function filtrarMaquinas({ texto = "", tipo = "", comunidad = "", capMin = 0, servicio = false, laboratorio = "" }) {
    const q = texto.trim().toLowerCase();
    return maquinas.filter((x) =>
      (!tipo || x.tipo === tipo) &&
      (!comunidad || x.expand.laboratorio.comunidad === comunidad) &&
      (!capMin || x.capacidad_kn >= capMin) &&
      (!servicio || x.servicio_externo) &&
      (!laboratorio || x.laboratorio === laboratorio) &&
      (!q || [x.fabricante, x.modelo, x.normas, t("tipo." + x.tipo), x.expand.laboratorio.nombre, x.expand.laboratorio.institucion, x.expand.laboratorio.ciudad].join(" ").toLowerCase().includes(q)));
  }

  return { labs, maquinas, noticias, filtrarMaquinas };
})();

// ---------------------------------------------------------------------------
// Servidor simulado para la demostración (GitHub Pages, sin PocketBase).
// Imita las rutas de la API de PocketBase que usa la web, con los datos guardados
// solo en el navegador (localStorage). Acceso de prueba: usuario "admin", contraseña "admin".
// Nunca se usa cuando hay un servidor real: api.js solo lo llama en modo demo.
// ---------------------------------------------------------------------------
const DEMO_SERVIDOR = (() => {
  const CLAVE = "aecame_demo_db";
  const VERSION = 2;
  const RELACIONES = {
    maquinas: { laboratorio: "laboratorios" },
    laboratorios: { responsable: "users" },
    mensajes: { laboratorio: "laboratorios", maquina: "maquinas" },
    repositorios: { laboratorio: "laboratorios", autor: "users" },
  };
  const NUMERICOS = new Set(["anio", "capacidad_kn", "temp_min", "temp_max", "n_registros"]);
  const ahora = (offsetDias = 0) => new Date(Date.now() + offsetDias * 864e5).toISOString().replace("T", " ");
  const nuevoId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-5);

  function semilla() {
    const reg = (col, r) => ({ collectionId: col, collectionName: col, created: r.created || ahora(-30), updated: r.created || ahora(-30), ...r });
    const users = [
      { id: "udemo1", email: "admin", password: "admin", name: "Usuario de prueba", institucion: "Universidad de ejemplo", cargo: "Responsable de laboratorio", aprobado: true, rol: "admin", idioma: "es", verified: true },
      { id: "udemo2", email: "socio@ejemplo.es", password: "x", name: "Socio de ejemplo", institucion: "Centro tecnológico de ejemplo", cargo: "Técnico", aprobado: true, rol: "socio", idioma: "es", verified: true },
      { id: "udemo3", email: "pendiente@ejemplo.es", password: "x", name: "Solicitud pendiente (ejemplo)", institucion: "Empresa de ejemplo", cargo: "Ingeniera de ensayos", aprobado: false, rol: "socio", idioma: "es", verified: true, created: ahora(-1) },
    ].map((u) => reg("users", u));
    const propietario = { lab1: "udemo1", lab3: "udemo1", lab2: "udemo2", lab4: "udemo2" };
    const laboratorios = DEMO.labs.map((l) => reg("laboratorios", { departamento: "", direccion: "", descripcion_en: "", ...l, responsable: propietario[l.id] }));
    const maquinas = DEMO.maquinas.map(({ expand, ...m }) => reg("maquinas", { capacidad_texto: "", descripcion_en: "", oculta: false, ...m }));
    const mensajes = [
      { id: "msg1", laboratorio: "lab1", maquina: "m1", nombre: "Ana Ejemplo", email: "ana@ejemplo.es", institucion: "Empresa de ejemplo", telefono: "", asunto: "A UTM-100", texto: "Hola, nos interesaría hacer unos ensayos de tracción a -40 °C. ¿Tendríais disponibilidad el mes que viene?", acepta_privacidad: true, leido: false, created: ahora(-1) },
      { id: "msg2", laboratorio: "lab3", maquina: "m3", nombre: "Luis Ejemplo", email: "luis@ejemplo.es", institucion: "Universidad de ejemplo", telefono: "600 000 000", asunto: "C Pendulum-450", texto: "Buenos días, ¿podríais pasarnos tarifa para 20 probetas Charpy?", acepta_privacidad: true, leido: true, created: ahora(-6) },
      { id: "msg3", laboratorio: "", maquina: "", nombre: "Marta Ejemplo", email: "marta@ejemplo.es", institucion: "", telefono: "", asunto: "Información para asociarse", texto: "Quería saber la cuota anual para un laboratorio universitario.", acepta_privacidad: true, leido: false, created: ahora(-2) },
    ].map((m) => reg("mensajes", m));
    const noticias = DEMO.noticias.map((n) => reg("noticias", { publicada: true, lugar: "", enlace: "", cuerpo_en: "", ...n }));
    const repositorios = repositoriosEjemplo().map((r) => reg("repositorios", resumir(r)));
    return { version: VERSION, users, laboratorios, maquinas, mensajes, noticias, repositorios };
  }

  // Repositorios de datos ficticios (valores inventados, solo para la demostración).
  function repositoriosEjemplo() {
    const comun = { descripcion_en: "", titulo_en: "", referencia: "", archivo: "", oculto: false, licencia: "cc_by" };
    const traccion = [];
    [[20, 392, 548, 25.5, 64, 207], [20, 385, 541, 24.1, 63, 205], [20, 398, 552, 26.0, 65, 209], [-40, 431, 596, 23.2, 61, 211], [-40, 425, 589, 22.8, 60, 210], [300, 291, 512, 21.4, 58, 186], [300, 284, 505, 22.0, 59, 184]]
      .forEach(([T, rp, rm, a, z, e], i) => traccion.push({ probeta: `T-${i + 1}`, material: "S355J2", familia: "acero", condicion: "laminado en caliente", orientacion: "L", norma: "ISO 6892-1", temperatura_c: T, rp02_mpa: rp, rm_mpa: rm, a_pct: a, z_pct: z, e_gpa: e }));
    [[20, 281, 312, 12.5, 69], [20, 276, 309, 13.1, 68.5], [20, 285, 316, 12.2, 69.3]]
      .forEach(([T, rp, rm, a, e], i) => traccion.push({ probeta: `A-${i + 1}`, material: "AA 6061-T6", familia: "aluminio", condicion: "T6", orientacion: "L", norma: "ISO 6892-1", temperatura_c: T, rp02_mpa: rp, rm_mpa: rm, a_pct: a, e_gpa: e }));
    const charpy = [];
    [[-60, 18], [-60, 24], [-40, 41], [-40, 47], [-20, 88], [-20, 95], [0, 132], [0, 128], [20, 151], [20, 157]]
      .forEach(([T, kv], i) => charpy.push({ probeta: `C-${i + 1}`, material: "S355J2", familia: "acero", condicion: "laminado en caliente", orientacion: "L-T", norma: "ISO 148-1", temperatura_c: T, entalla: "V", energia_j: kv }));
    const dureza = [];
    [["AA 6061-T6", "T6", [106, 108, 104, 107]], ["AA 7075-T6", "T6", [175, 178, 172]], ["AA 2024-T3", "T3", [137, 140, 135]]]
      .forEach(([m, c, vals]) => vals.forEach((v, i) => dureza.push({ probeta: `${m.slice(3, 7)}-${i + 1}`, material: m, familia: "aluminio", condicion: c, norma: "ISO 6507-1", temperatura_c: 20, escala: "HV10", dureza: v })));
    return [
      { ...comun, id: "rep1", titulo: "Tracción de S355J2 y AA 6061-T6 a varias temperaturas (ejemplo)", titulo_en: "Tensile tests on S355J2 and AA 6061-T6 at several temperatures (example)",
        descripcion: "Datos ficticios para la demostración de los repositorios. Probetas cilíndricas de 8 mm de diámetro mecanizadas de chapa de 20 mm.", plantilla: "traccion", datos: traccion,
        laboratorio: "lab1", autor: "udemo1", autor_nombre: "Usuario de prueba", autor_institucion: "Universidad de ejemplo", created: ahora(-12) },
      { ...comun, id: "rep2", titulo: "Curva de transición Charpy del S355J2 (ejemplo)", descripcion: "Datos ficticios para la demostración. Probetas Charpy V normalizadas de 10 × 10 mm.",
        plantilla: "impacto", datos: charpy, laboratorio: "lab3", autor: "udemo1", autor_nombre: "Usuario de prueba", autor_institucion: "Universidad de ejemplo", referencia: "10.0000/ejemplo.2026.001", created: ahora(-5) },
      { ...comun, id: "rep3", titulo: "Dureza Vickers de aleaciones de aluminio (ejemplo)", descripcion: "Datos ficticios para la demostración.", plantilla: "dureza", datos: dureza,
        laboratorio: "lab2", autor: "udemo2", autor_nombre: "Socio de ejemplo", autor_institucion: "Centro tecnológico de ejemplo", licencia: "cc0", created: ahora(-2) },
    ];
  }

  // Igual que el servidor real: número de registros y lista de materiales a partir de los datos.
  function resumir(r) {
    if (!Array.isArray(r.datos)) { r.datos = null; return r; }
    const vistos = new Map();
    for (const f of r.datos) { const m = String(f.material || "").trim(); if (m && !vistos.has(m.toLowerCase())) vistos.set(m.toLowerCase(), m); }
    r.n_registros = r.datos.length;
    r.materiales = [...vistos.values()].join("; ");
    return r;
  }

  let db;
  function cargar() {
    if (db) return db;
    try { db = JSON.parse(localStorage.getItem(CLAVE)); } catch { db = null; }
    if (!db || db.version !== VERSION) { db = semilla(); guardar(); }
    return db;
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(db)); } catch { /* sin espacio: los cambios duran hasta recargar */ }
  }
  function reiniciar() { db = semilla(); guardar(); }

  const error = (status, message, data = {}) => ({ status, datos: { message, data } });
  const sinPassword = ({ password, ...u }) => u;
  const buscar = (col, id) => cargar()[col]?.find((r) => r.id === id);

  // Valor de un campo, siguiendo relaciones ("laboratorio.responsable").
  function valor(col, r, ruta) {
    const [campo, ...resto] = ruta.split(".");
    if (!resto.length) return r[campo];
    const destino = RELACIONES[col]?.[campo];
    const rel = destino && buscar(destino, r[campo]);
    return rel ? valor(destino, rel, resto.join(".")) : undefined;
  }

  // Filtros sencillos de PocketBase: a = "x" && b != true || c ~ "y" (sin paréntesis).
  function cumple(col, r, filtro) {
    if (!filtro) return true;
    return filtro.split("||").some((o) => o.split("&&").every((cond) => {
      const m = cond.trim().match(/^([\w.]+)\s*(!=|>=|<=|=|~|>|<)\s*(.+)$/);
      if (!m) return true;
      const [, ruta, op, crudo] = m;
      let v = crudo.trim();
      if (v.startsWith('"')) v = JSON.parse(v);
      else if (v === "true" || v === "false") v = v === "true";
      else if (v === "null") v = "";
      else v = Number(v);
      let x = valor(col, r, ruta);
      if (x === undefined || x === null) x = typeof v === "boolean" ? false : typeof v === "number" ? 0 : "";
      switch (op) {
        case "=": return x === v || String(x) === String(v);
        case "!=": return !(x === v || String(x) === String(v));
        case "~": return String(x).toLowerCase().includes(String(v).toLowerCase());
        case ">": return x > v;
        case "<": return x < v;
        case ">=": return x >= v;
        case "<=": return x <= v;
      }
      return true;
    }));
  }

  function ordenar(col, items, sort) {
    if (!sort) return items;
    const claves = sort.split(",").map((s) => s.trim()).filter(Boolean)
      .map((s) => (s.startsWith("-") ? [s.slice(1), -1] : [s.replace(/^\+/, ""), 1]));
    return items.sort((a, b) => {
      for (const [ruta, dir] of claves) {
        const x = valor(col, a, ruta) ?? "", y = valor(col, b, ruta) ?? "";
        const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "es");
        if (c) return c * dir;
      }
      return 0;
    });
  }

  function expandir(col, r, expand) {
    const copia = col === "users" ? sinPassword(r) : { ...r };
    if (!expand) return copia;
    copia.expand = {};
    for (const campo of expand.split(",").map((s) => s.trim())) {
      const destino = RELACIONES[col]?.[campo];
      const rel = destino && buscar(destino, r[campo]);
      if (rel) copia.expand[campo] = destino === "users" ? sinPassword(rel) : { ...rel };
    }
    return copia;
  }

  // Normas de acceso mínimas para que la demo se comporte como el servidor real.
  function visible(col, r, yo) {
    if (col === "maquinas" && r.oculta) return !!yo && (yo.rol === "admin" || valor(col, r, "laboratorio.responsable") === yo.id);
    if (col === "noticias" && !r.publicada) return yo?.rol === "admin";
    if (col === "mensajes") return !!yo && (yo.rol === "admin" || (!!r.laboratorio && valor(col, r, "laboratorio.responsable") === yo.id));
    if (col === "users") return !!yo && (yo.rol === "admin" || r.id === yo.id);
    if (col === "repositorios" && r.oculto) return !!yo && (yo.rol === "admin" || r.autor === yo.id);
    return true;
  }

  async function aDatos(body) {
    if (!(body instanceof FormData)) return { ...(body || {}) };
    const d = {};
    for (const [k, v] of body.entries()) {
      if (v instanceof File) {
        // Se guarda como data URL; las imágenes grandes pueden no caber en localStorage.
        d[k] = await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(v); });
      } else d[k] = v;
    }
    return d;
  }
  function tipar(d) {
    for (const [k, v] of Object.entries(d)) {
      if (k === "datos" && typeof v === "string") d[k] = v ? JSON.parse(v) : null;
      else if (v === "true" || v === "false") d[k] = v === "true";
      else if (NUMERICOS.has(k)) d[k] = v === "" || v === null ? null : Number(v);
    }
    return d;
  }

  async function peticion(ruta, { method = "GET", body, query = {} } = {}, auth) {
    const datos = cargar();
    const yo = auth?.record?.id && buscar("users", auth.record.id);
    let m;

    if (ruta === "/api/collections/users/auth-with-password") {
      const usuario = datos.users.find((x) => x.email.toLowerCase() === String(body.identity || "").toLowerCase() && x.password === body.password);
      if (!usuario) throw error(400, "Failed to authenticate.");
      return { token: "demo-" + usuario.id, record: sinPassword(usuario) };
    }
    if (ruta === "/api/collections/users/auth-refresh") {
      if (!yo) throw error(401, "Sesión no válida.");
      return { token: auth.token, record: sinPassword(yo) };
    }
    if (ruta === "/api/collections/users/request-password-reset") return null;

    if ((m = ruta.match(/^\/api\/collections\/(\w+)\/records(?:\/([^/]+))?$/))) {
      const col = m[1], id = m[2] && decodeURIComponent(m[2]);
      const lista = datos[col];
      if (!lista) throw error(404, "Colección no encontrada.");

      if (method === "GET" && !id) {
        const items = ordenar(col, lista.filter((r) => visible(col, r, yo) && cumple(col, r, query.filter)), query.sort);
        const perPage = Number(query.perPage) || 30, page = Number(query.page) || 1;
        return {
          page, perPage, totalItems: items.length, totalPages: Math.ceil(items.length / perPage),
          items: items.slice((page - 1) * perPage, page * perPage).map((r) => expandir(col, r, query.expand)),
        };
      }
      const r = id && lista.find((x) => x.id === id);
      if (method === "GET") {
        if (!r || !visible(col, r, yo)) throw error(404, "No encontrado.");
        return expandir(col, r, query.expand);
      }
      if (method === "POST") {
        const d = tipar(await aDatos(body));
        if (col !== "mensajes" && col !== "users" && !yo) throw error(403, "Inicia sesión.");
        if (col === "repositorios") {
          if (!yo.aprobado) throw error(403, "Tu cuenta aún no está aprobada.");
          Object.assign(d, { autor: yo.id, autor_nombre: yo.name || "", autor_institucion: yo.institucion || "", oculto: false });
          resumir(d);
        }
        if (col === "users") {
          if (datos.users.some((x) => x.email.toLowerCase() === String(d.email).toLowerCase()))
            throw error(400, "Failed to create record.", { email: { message: "Ya existe una cuenta con este correo." } });
          delete d.passwordConfirm;
          Object.assign(d, { aprobado: false, rol: "socio", verified: true });
        }
        if (col === "mensajes") {
          delete d.web_hp;
          if (d.maquina) d.laboratorio = buscar("maquinas", d.maquina)?.laboratorio || d.laboratorio || "";
          d.leido = false;
        }
        const nuevo = { collectionId: col, collectionName: col, ...d, id: nuevoId(), created: ahora(), updated: ahora() };
        lista.push(nuevo);
        guardar();
        return expandir(col, nuevo, query.expand);
      }
      if (!r) throw error(404, "No encontrado.");
      if (method === "PATCH") {
        const d = tipar(await aDatos(body));
        delete d.passwordConfirm;
        delete d.oldPassword;
        if (col === "repositorios") {
          if (yo?.rol !== "admin" && r.autor !== yo?.id) throw error(403, "No autorizado.");
          if (yo?.rol !== "admin") { delete d.oculto; delete d.autor; }
        }
        Object.assign(r, d, { updated: ahora() });
        if (col === "repositorios") resumir(r);
        guardar();
        return expandir(col, r, query.expand);
      }
      if (method === "DELETE") {
        lista.splice(lista.indexOf(r), 1);
        if (col === "laboratorios") datos.maquinas = datos.maquinas.filter((x) => x.laboratorio !== r.id);
        guardar();
        return null;
      }
    }
    throw error(404, "Ruta no disponible en la demostración.");
  }

  return { peticion, reiniciar };
})();
