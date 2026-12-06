// Repositorios de datos de ensayo: plantillas, lectura y escritura de CSV/Excel, validación,
// resúmenes por material y formulario de subida. Lo usan repositorios.html, repositorio.html y el panel.

const LICENCIAS = ["cc_by", "cc_by_sa", "cc_by_nc", "cc0", "consultar"];

// Columnas de las plantillas. c: nombre de la columna (cabecera del fichero), tipo: "num" | "texto",
// obl: obligatoria, prop: propiedad medida (aparece en los resúmenes), ej: valor de la fila de ejemplo.
const COLS_COMUNES = [
  { c: "probeta", es: "Identificador de la probeta", en: "Specimen ID", tipo: "texto", ej: "P-01" },
  { c: "material", es: "Material (designación comercial o normalizada)", en: "Material (trade or standard designation)", tipo: "texto", obl: true },
  { c: "familia", es: "Familia: acero, aluminio, titanio, polímero, composite, cerámica, hormigón, madera…", en: "Family: steel, aluminium, titanium, polymer, composite, ceramic, concrete, wood…", tipo: "texto" },
  { c: "condicion", es: "Estado, tratamiento o proceso de fabricación", en: "Condition, heat treatment or manufacturing process", tipo: "texto" },
  { c: "orientacion", es: "Orientación de la probeta (L, T, S, 0°, 90°…)", en: "Specimen orientation (L, T, S, 0°, 90°…)", tipo: "texto", ej: "L" },
  { c: "norma", es: "Norma de ensayo", en: "Test standard", tipo: "texto" },
  { c: "temperatura_c", es: "Temperatura de ensayo", en: "Test temperature", unidad: "°C", tipo: "num", ej: 20 },
];
const COL_OBS = { c: "observaciones", es: "Observaciones", en: "Remarks", tipo: "texto", ej: "" };

const PLANTILLAS = [
  {
    id: "traccion", icono: "↔️", es: "Tracción", en: "Tensile",
    ej: { material: "S355J2", familia: "acero", condicion: "laminado en caliente", norma: "ISO 6892-1" },
    cols: [
      { c: "rp02_mpa", es: "Límite elástico Rp0,2", en: "Yield strength Rp0.2", unidad: "MPa", tipo: "num", prop: true, ej: 385 },
      { c: "rm_mpa", es: "Resistencia a tracción Rm", en: "Tensile strength Rm", unidad: "MPa", tipo: "num", prop: true, ej: 545 },
      { c: "a_pct", es: "Alargamiento a rotura A", en: "Elongation after fracture A", unidad: "%", tipo: "num", prop: true, ej: 24.5 },
      { c: "z_pct", es: "Estricción Z", en: "Reduction of area Z", unidad: "%", tipo: "num", prop: true, ej: 63 },
      { c: "e_gpa", es: "Módulo elástico E", en: "Young's modulus E", unidad: "GPa", tipo: "num", prop: true, ej: 206 },
      { c: "velocidad_s1", es: "Velocidad de deformación", en: "Strain rate", unidad: "s⁻¹", tipo: "num", ej: 0.00025 },
    ],
  },
  {
    id: "compresion", icono: "⬇️", es: "Compresión", en: "Compression",
    ej: { material: "C30/37", familia: "hormigón", condicion: "28 días", orientacion: "", norma: "EN 12390-3" },
    cols: [
      { c: "rc_mpa", es: "Resistencia a compresión", en: "Compressive strength", unidad: "MPa", tipo: "num", prop: true, ej: 38.4 },
      { c: "rp02c_mpa", es: "Límite elástico a compresión", en: "Compressive yield strength", unidad: "MPa", tipo: "num", prop: true, ej: "" },
      { c: "e_gpa", es: "Módulo elástico E", en: "Young's modulus E", unidad: "GPa", tipo: "num", prop: true, ej: 33 },
      { c: "deformacion_rotura_pct", es: "Deformación a rotura", en: "Strain at failure", unidad: "%", tipo: "num", prop: true, ej: 0.35 },
    ],
  },
  {
    id: "flexion", icono: "〰️", es: "Flexión", en: "Bending",
    ej: { material: "PA6 GF30", familia: "polímero reforzado", condicion: "seco (DAM)", orientacion: "0°", norma: "ISO 178" },
    cols: [
      { c: "configuracion", es: "Configuración (3 puntos, 4 puntos)", en: "Set-up (3-point, 4-point)", tipo: "texto", ej: "3 puntos" },
      { c: "resistencia_mpa", es: "Resistencia a flexión", en: "Flexural strength", unidad: "MPa", tipo: "num", prop: true, ej: 260 },
      { c: "modulo_gpa", es: "Módulo de flexión", en: "Flexural modulus", unidad: "GPa", tipo: "num", prop: true, ej: 8.6 },
      { c: "deformacion_rotura_pct", es: "Deformación a rotura", en: "Strain at break", unidad: "%", tipo: "num", prop: true, ej: 3.4 },
    ],
  },
  {
    id: "impacto", icono: "🔨", es: "Impacto (Charpy, Izod)", en: "Impact (Charpy, Izod)",
    ej: { material: "S355J2", familia: "acero", condicion: "laminado en caliente", norma: "ISO 148-1", temperatura_c: -20 },
    cols: [
      { c: "entalla", es: "Tipo de entalla (V, U, sin entalla)", en: "Notch type (V, U, unnotched)", tipo: "texto", ej: "V" },
      { c: "energia_j", es: "Energía absorbida KV/KU", en: "Absorbed energy KV/KU", unidad: "J", tipo: "num", obl: true, prop: true, ej: 92 },
      { c: "expansion_lateral_mm", es: "Expansión lateral", en: "Lateral expansion", unidad: "mm", tipo: "num", prop: true, ej: 1.15 },
      { c: "fractura_ductil_pct", es: "Fractura dúctil (área)", en: "Shear fracture area", unidad: "%", tipo: "num", prop: true, ej: 70 },
    ],
  },
  {
    id: "dureza", icono: "💎", es: "Dureza", en: "Hardness",
    ej: { material: "AA 6061-T6", familia: "aluminio", condicion: "T6", orientacion: "", norma: "ISO 6507-1" },
    cols: [
      { c: "escala", es: "Escala (HV10, HRC, HBW 2,5/62,5…)", en: "Scale (HV10, HRC, HBW 2.5/62.5…)", tipo: "texto", obl: true, ej: "HV10" },
      { c: "dureza", es: "Dureza", en: "Hardness", unidad: "según escala", unidad_en: "per scale", tipo: "num", obl: true, prop: true, unidadDe: "escala", ej: 107 },
    ],
  },
  {
    id: "fatiga", icono: "🔁", es: "Fatiga", en: "Fatigue",
    ej: { material: "Ti-6Al-4V", familia: "titanio", condicion: "recocido", norma: "ASTM E466" },
    cols: [
      { c: "control", es: "Control (carga, deformación)", en: "Control mode (load, strain)", tipo: "texto", ej: "carga" },
      { c: "r", es: "Relación de cargas R", en: "Load ratio R", tipo: "num", ej: -1 },
      { c: "frecuencia_hz", es: "Frecuencia", en: "Frequency", unidad: "Hz", tipo: "num", ej: 20 },
      { c: "amplitud_tension_mpa", es: "Amplitud de tensión", en: "Stress amplitude", unidad: "MPa", tipo: "num", prop: true, ej: 500 },
      { c: "amplitud_deformacion_pct", es: "Amplitud de deformación", en: "Strain amplitude", unidad: "%", tipo: "num", prop: true, ej: "" },
      { c: "ciclos", es: "Ciclos hasta rotura (o hasta parar)", en: "Cycles to failure (or to stop)", tipo: "num", obl: true, prop: true, ej: 1250000 },
      { c: "runout", es: "¿Sin rotura (runout)? sí / no", en: "Run-out? yes / no", tipo: "texto", ej: "no" },
    ],
  },
  {
    id: "fractura", icono: "💥", es: "Mecánica de la fractura", en: "Fracture mechanics",
    ej: { material: "AA 7075-T651", familia: "aluminio", condicion: "T651", orientacion: "L-T", norma: "ASTM E399" },
    cols: [
      { c: "metodo", es: "Método (KIc, JIc, CTOD, curva R)", en: "Method (KIc, JIc, CTOD, R-curve)", tipo: "texto", ej: "KIc" },
      { c: "espesor_mm", es: "Espesor de la probeta", en: "Specimen thickness", unidad: "mm", tipo: "num", ej: 25 },
      { c: "kic_mpa_m05", es: "Tenacidad KIc / KQ", en: "Toughness KIc / KQ", unidad: "MPa·√m", tipo: "num", prop: true, ej: 27.5 },
      { c: "jic_kj_m2", es: "JIc", en: "JIc", unidad: "kJ/m²", tipo: "num", prop: true, ej: "" },
      { c: "ctod_mm", es: "CTOD", en: "CTOD", unidad: "mm", tipo: "num", prop: true, ej: "" },
      { c: "valido", es: "¿Resultado válido según la norma? sí / no", en: "Valid per standard? yes / no", tipo: "texto", ej: "sí" },
    ],
  },
  {
    id: "fluencia", icono: "🌡️", es: "Fluencia", en: "Creep",
    ej: { material: "P91", familia: "acero", condicion: "normalizado y revenido", norma: "ISO 204", temperatura_c: 600 },
    cols: [
      { c: "tension_mpa", es: "Tensión aplicada", en: "Applied stress", unidad: "MPa", tipo: "num", obl: true, prop: true, ej: 150 },
      { c: "tiempo_rotura_h", es: "Tiempo hasta rotura", en: "Time to rupture", unidad: "h", tipo: "num", prop: true, ej: 1520 },
      { c: "deformacion_rotura_pct", es: "Deformación a rotura", en: "Strain at rupture", unidad: "%", tipo: "num", prop: true, ej: 18 },
      { c: "velocidad_minima_h", es: "Velocidad mínima de fluencia", en: "Minimum creep rate", unidad: "1/h", tipo: "num", prop: true, ej: 0.000021 },
    ],
  },
  {
    id: "general", icono: "🧪", es: "Otros ensayos (formato general)", en: "Other tests (general format)",
    ej: { material: "Ti-6Al-4V", familia: "titanio", condicion: "fabricación aditiva (L-PBF)", orientacion: "", norma: "ISO 14577-1" },
    cols: [
      { c: "ensayo", es: "Tipo de ensayo", en: "Test type", tipo: "texto", obl: true, ej: "nanoindentación" },
      { c: "propiedad", es: "Propiedad medida", en: "Measured property", tipo: "texto", obl: true, ej: "Módulo reducido Er" },
      { c: "valor", es: "Valor", en: "Value", tipo: "num", obl: true, prop: true, unidadDe: "unidad", nombreDe: "propiedad", ej: 121 },
      { c: "unidad", es: "Unidad", en: "Unit", tipo: "texto", obl: true, ej: "GPa" },
    ],
  },
];

const plantilla = (id) => PLANTILLAS.find((p) => p.id === id);
const columnas = (p) => [...COLS_COMUNES, ...p.cols, COL_OBS];
const nombrePlantilla = (id) => { const p = plantilla(id); return p ? (idioma() === "en" ? p.en : p.es) : t("rep.otroFormato"); };
const textoCol = (col) => (idioma() === "en" ? col.en : col.es);
const unidadCol = (col) => (idioma() === "en" && col.unidad_en) || col.unidad || "";

// Texto sin tildes ni mayúsculas, para comparar búsquedas.
const normalizar = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const claveCabecera = (s) => normalizar(s).replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");

// ---------- números ----------
function leerNumero(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : NaN;
  let s = String(v ?? "").trim().replace(/\s/g, "").replace(/−/g, "-");
  if (!s) return null;
  if (s.includes(",") && s.includes(".")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (s.includes(",")) s = s.replace(",", ".");
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? Number(s) : NaN;
}
const formatoNumero = (n, max = 4) => (n === null || n === undefined || n === "" ? "" :
  Number(n).toLocaleString(idioma() === "en" ? "en-GB" : "es-ES", { maximumSignificantDigits: Math.max(max, 1), useGrouping: false }));

// ---------- CSV ----------
// Separador según idioma (Excel en español usa «;» y coma decimal); al leer se detecta solo.
const separadorCSV = () => (idioma() === "en" ? "," : ";");

function leerCSV(texto) {
  texto = texto.replace(/^﻿/, "");
  // La cabecera es la primera línea que no es comentario (los comentarios pueden ir entre comillas).
  const primera = texto.split(/\r?\n/).find((l) => l.trim() && !l.trim().replace(/^"/, "").startsWith("#")) || "";
  const cuenta = (c) => primera.split(c).length;
  const sep = [";", "\t", ","].reduce((a, b) => (cuenta(b) > cuenta(a) ? b : a), ",");
  const filas = [];
  let fila = [], celda = "", comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i];
    if (comillas) {
      if (ch === '"' && texto[i + 1] === '"') { celda += '"'; i++; }
      else if (ch === '"') comillas = false;
      else celda += ch;
    } else if (ch === '"' && celda === "") comillas = true;
    else if (ch === sep) { fila.push(celda); celda = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && texto[i + 1] === "\n") i++;
      fila.push(celda); filas.push(fila); fila = []; celda = "";
    } else celda += ch;
  }
  if (celda !== "" || fila.length) { fila.push(celda); filas.push(fila); }
  return filas;
}

function escribirCSV(matriz) {
  const sep = separadorCSV();
  const decimalComa = sep === ";";
  const celda = (v) => {
    if (v === null || v === undefined) return "";
    let s = String(v);
    if (typeof v === "number" && decimalComa) s = s.replace(".", ",");
    // Evita que un texto aportado por otro usuario se abra en Excel como fórmula.
    if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[";,\t\r\n]/.test(s) || s.trim() !== s ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + matriz.map((f) => f.map(celda).join(sep)).join("\r\n") + "\r\n";
}

function descargar(nombre, contenido, tipo = "text/csv;charset=utf-8") {
  const url = URL.createObjectURL(contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo }));
  const a = el("a", { href: url, download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const nombreFichero = (s) => normalizar(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "datos";

// ---------- Excel (SheetJS, cargado solo cuando hace falta) ----------
function cargarXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((ok, ko) => {
    const js = el("script", {
      src: "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js",
      integrity: "sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT", crossorigin: "anonymous",
    });
    js.onload = () => ok(window.XLSX);
    js.onerror = () => ko(new Error(t("rep.errorExcel")));
    document.head.append(js);
  });
}

// hojas: [{ nombre, filas: [[...]], anchos: [n...] }]
async function descargarExcel(nombre, hojas) {
  const X = await cargarXLSX();
  const libro = X.utils.book_new();
  for (const h of hojas) {
    const hoja = X.utils.aoa_to_sheet(h.filas);
    if (h.anchos) hoja["!cols"] = h.anchos.map((w) => ({ wch: w }));
    X.utils.book_append_sheet(libro, hoja, h.nombre.slice(0, 31));
  }
  X.writeFile(libro, nombre, { compression: true });
}

// Lee un fichero subido (CSV o Excel) y devuelve una matriz de celdas.
async function leerFichero(fichero) {
  if (/\.(csv|txt|tsv)$/i.test(fichero.name)) return leerCSV(await fichero.text());
  if (!/\.(xlsx|xlsm|xls|ods)$/i.test(fichero.name)) throw new Error(t("rep.formatoNoValido"));
  const X = await cargarXLSX();
  const libro = X.read(await fichero.arrayBuffer());
  const nombreHoja = libro.SheetNames.find((n) => /^(datos|data)$/i.test(n)) || libro.SheetNames[0];
  return X.utils.sheet_to_json(libro.Sheets[nombreHoja], { header: 1, raw: true, defval: "", blankrows: false });
}

// ---------- plantillas ----------
function filaEjemplo(p) {
  const ej = { ...Object.fromEntries(columnas(p).map((c) => [c.c, c.ej ?? ""])), ...p.ej, probeta: "#ejemplo" };
  return columnas(p).map((c) => ej[c.c] ?? "");
}

function instrucciones(p) {
  return [
    `AECAME · ${t("rep.plantilla")}: ${nombrePlantilla(p.id)} (v1)`,
    t("rep.instr1"), t("rep.instr2"), t("rep.instr3"), t("rep.instr4"),
  ];
}

function descargarPlantillaCSV(p) {
  const cols = columnas(p);
  const comentarios = instrucciones(p).map((l) => ["# " + l]);
  descargar(`aecame-plantilla-${p.id}.csv`, escribirCSV([...comentarios, cols.map((c) => c.c), filaEjemplo(p)]));
}

async function descargarPlantillaExcel(p) {
  const cols = columnas(p);
  const tabla = [[t("rep.columna"), t("rep.descripcionCol"), t("rep.unidad"), t("rep.tipoDato"), t("rep.obligatoria")],
    ...cols.map((c) => [c.c, textoCol(c), unidadCol(c), c.tipo === "num" ? t("rep.numero") : t("rep.texto"), c.obl ? t("comun.si") : ""])];
  await descargarExcel(`aecame-plantilla-${p.id}.xlsx`, [
    { nombre: idioma() === "en" ? "Data" : "Datos", filas: [cols.map((c) => c.c), filaEjemplo(p)], anchos: cols.map((c) => Math.max(12, c.c.length + 2)) },
    { nombre: idioma() === "en" ? "Instructions" : "Instrucciones", filas: [...instrucciones(p).map((l) => [l]), [], ...tabla], anchos: [26, 70, 14, 10, 12] },
  ]);
}

// ---------- validación ----------
// Convierte la matriz leída en filas de datos de la plantilla. Devuelve { filas, errores, avisos }.
function validarFilas(matriz, p) {
  const cols = columnas(p);
  const porClave = new Map(cols.map((c) => [c.c, c]));
  const errores = [], avisos = [], filas = [];
  const vacia = (f) => !f || f.every((v) => String(v ?? "").trim() === "");
  const comentario = (f) => String(f.find((v) => String(v ?? "").trim() !== "") ?? "").trim().startsWith("#");

  let i = 0;
  while (i < matriz.length && (vacia(matriz[i]) || comentario(matriz[i]))) i++;
  if (i >= matriz.length) return { filas, errores: [t("rep.sinCabecera")], avisos };
  const cabecera = matriz[i].map((h) => {
    const k = claveCabecera(h);
    return porClave.has(k) ? k : (cols.find((c) => claveCabecera(c.es) === k || claveCabecera(c.en) === k)?.c || k);
  });
  const desconocidas = cabecera.filter((k, j) => k && !porClave.has(k) && String(matriz[i][j]).trim());
  if (desconocidas.length) avisos.push(t("rep.colsDesconocidas", { x: desconocidas.join(", ") }));
  const faltan = cols.filter((c) => c.obl && !cabecera.includes(c.c));
  if (faltan.length) return { filas, errores: [t("rep.faltanCols", { x: faltan.map((c) => c.c).join(", ") })], avisos };

  for (let n = i + 1; n < matriz.length; n++) {
    const f = matriz[n];
    if (vacia(f) || comentario(f)) continue;
    const fila = {};
    cabecera.forEach((k, j) => {
      const col = porClave.get(k);
      if (!col) return;
      const crudo = f[j];
      if (String(crudo ?? "").trim() === "") return;
      if (col.tipo === "num") {
        const v = leerNumero(crudo);
        if (Number.isNaN(v)) errores.push(t("rep.noNumero", { fila: n + 1, col: k, v: String(crudo).slice(0, 30) }));
        else fila[k] = v;
      } else fila[k] = String(crudo).trim().slice(0, 300);
    });
    for (const c of cols) if (c.obl && (fila[c.c] === undefined || fila[c.c] === "")) errores.push(t("rep.falta", { fila: n + 1, col: c.c }));
    filas.push(fila);
    if (errores.length > 50) { errores.push("…"); break; }
  }
  if (!filas.length && !errores.length) errores.push(t("rep.sinFilas"));
  return { filas, errores, avisos };
}

const materialesDe = (filas) => {
  const vistos = new Map();
  for (const f of filas) { const m = String(f.material || "").trim(); if (m && !vistos.has(m.toLowerCase())) vistos.set(m.toLowerCase(), m); }
  return [...vistos.values()];
};

// ---------- resúmenes ----------
// Agrupa por material, ensayo y propiedad: n, mínimo, media, máximo y rango de temperaturas.
function resumirFilas(lista) {
  // lista: [{ rep, filas }]
  const grupos = new Map();
  for (const { rep, filas } of lista) {
    const p = plantilla(rep.plantilla);
    if (!p) continue;
    for (const f of filas) {
      for (const col of p.cols.filter((c) => c.prop)) {
        const v = f[col.c];
        if (typeof v !== "number") continue;
        const nombreProp = col.nombreDe ? f[col.nombreDe] || textoCol(col) : textoCol(col);
        const unidad = col.unidadDe ? f[col.unidadDe] || "" : unidadCol(col);
        const material = String(f.material || "—").trim();
        const clave = [normalizar(material), p.id, normalizar(nombreProp), unidad].join("|");
        let g = grupos.get(clave);
        if (!g) grupos.set(clave, g = { material, plantilla: p.id, propiedad: nombreProp, unidad, valores: [], temps: [], reps: new Map() });
        g.valores.push(v);
        if (typeof f.temperatura_c === "number") g.temps.push(f.temperatura_c);
        g.reps.set(rep.id, rep);
      }
    }
  }
  return [...grupos.values()].map((g) => ({
    ...g,
    n: g.valores.length,
    min: Math.min(...g.valores),
    max: Math.max(...g.valores),
    media: g.valores.reduce((a, b) => a + b, 0) / g.valores.length,
    tMin: g.temps.length ? Math.min(...g.temps) : null,
    tMax: g.temps.length ? Math.max(...g.temps) : null,
  })).sort((a, b) => a.material.localeCompare(b.material, "es", { numeric: true }) || a.plantilla.localeCompare(b.plantilla) || a.propiedad.localeCompare(b.propiedad));
}

function tablaResumen(grupos, { conRepos = true } = {}) {
  const rango = (a, b) => (a === null ? "—" : a === b ? formatoNumero(a) : `${formatoNumero(a)} … ${formatoNumero(b)}`);
  return el("div", { class: "tabla-scroll" }, el("table", { class: "tabla tabla-rep" },
    el("thead", {}, el("tr", {}, ["rep.material", "rep.ensayo", "rep.propiedad", "rep.n", "rep.min", "rep.media", "rep.max", "rep.temperatura", conRepos ? "rep.fuentes" : null]
      .filter(Boolean).map((k) => el("th", { scope: "col", class: ["rep.n", "rep.min", "rep.media", "rep.max"].includes(k) ? "num" : "" }, t(k))))),
    el("tbody", {}, grupos.map((g) => el("tr", {},
      el("td", {}, el("strong", {}, g.material)),
      el("td", {}, nombrePlantilla(g.plantilla)),
      el("td", {}, g.propiedad, g.unidad ? el("span", { class: "texto-gris" }, ` (${g.unidad})`) : null),
      el("td", { class: "num" }, g.n),
      el("td", { class: "num" }, formatoNumero(g.min)),
      el("td", { class: "num" }, formatoNumero(g.media)),
      el("td", { class: "num" }, formatoNumero(g.max)),
      el("td", {}, g.tMin === null ? "—" : rango(g.tMin, g.tMax) + " °C"),
      conRepos ? el("td", {}, [...g.reps.values()].flatMap((r, i) => [i ? ", " : "", el("a", { href: `repositorio.html?id=${encodeURIComponent(r.id)}` }, tc(r, "titulo"))])) : null)))));
}

// ---------- exportación ----------
// Tabla larga con las filas de varios repositorios: columnas de información + columnas de las plantillas.
function matrizExport(lista) {
  const orden = [];
  const vistas = new Set();
  for (const { rep } of lista) for (const c of columnas(plantilla(rep.plantilla))) if (!vistas.has(c.c)) { vistas.add(c.c); orden.push(c.c); }
  const info = ["repositorio", "ensayo", "licencia", "fuente"];
  const filas = [[...info, ...orden]];
  for (const { rep, filas: datos } of lista) {
    const meta = [tc(rep, "titulo"), rep.plantilla, rep.licencia || "", urlRepositorio(rep)];
    for (const f of datos) filas.push([...meta, ...orden.map((k) => f[k] ?? "")]);
  }
  return filas;
}
const urlRepositorio = (rep) => new URL(`repositorio.html?id=${encodeURIComponent(rep.id)}`, location.href).href;

function hojaInfo(lista) {
  return {
    nombre: idioma() === "en" ? "Sources" : "Fuentes",
    filas: [[t("rep.tituloCampo"), t("rep.ensayo"), t("rep.n"), t("rep.autor"), t("cat.laboratorio"), t("rep.licencia"), t("rep.referencia"), "URL"],
      ...lista.map(({ rep, filas }) => [tc(rep, "titulo"), nombrePlantilla(rep.plantilla), filas.length, [rep.autor_nombre, rep.autor_institucion].filter(Boolean).join(", "),
        rep.expand?.laboratorio?.nombre || "", t("lic." + (rep.licencia || "consultar")), rep.referencia || "", urlRepositorio(rep)])],
    anchos: [40, 22, 8, 30, 30, 22, 30, 50],
  };
}

async function exportar(lista, formato, nombre) {
  if (formato === "csv") return descargar(`${nombre}.csv`, escribirCSV(matrizExport(lista)));
  if (formato === "json") {
    return descargar(`${nombre}.json`, JSON.stringify(lista.map(({ rep, filas }) => ({
      titulo: rep.titulo, ensayo: rep.plantilla, autor: rep.autor_nombre, institucion: rep.autor_institucion,
      laboratorio: rep.expand?.laboratorio?.nombre || "", licencia: rep.licencia, referencia: rep.referencia, url: urlRepositorio(rep), datos: filas,
    })), null, 2), "application/json");
  }
  // Excel: una hoja por tipo de ensayo y una hoja con las fuentes.
  const porTipo = new Map();
  for (const x of lista) { if (!porTipo.has(x.rep.plantilla)) porTipo.set(x.rep.plantilla, []); porTipo.get(x.rep.plantilla).push(x); }
  const hojas = [...porTipo.entries()].map(([id, l]) => ({ nombre: nombrePlantilla(id).replace(/[\\/?*[\]:]/g, " "), filas: matrizExport(l) }));
  await descargarExcel(`${nombre}.xlsx`, [...hojas, hojaInfo(lista)]);
}

function botonesDescarga(alPedir, nombre) {
  const accion = (formato, texto) => el("button", {
    type: "button", class: "boton boton-borde boton-peq",
    onclick: async (ev) => {
      ev.currentTarget.disabled = true;
      const b = ev.currentTarget;
      try { await exportar(await alPedir(), formato, nombre()); } catch (e) { alert(mensajeError(e)); } finally { b.disabled = false; }
    },
  }, texto);
  return el("div", { class: "botones descargas" }, accion("xlsx", "⬇ Excel"), accion("csv", "⬇ CSV"), accion("json", "⬇ JSON"));
}

// ---------- lectura de la API ----------
const CAMPOS_LISTA = "id,collectionId,collectionName,titulo,titulo_en,descripcion,descripcion_en,plantilla,n_registros,materiales,archivo,licencia,referencia,laboratorio,autor,autor_nombre,autor_institucion,oculto,created,updated,expand.laboratorio.id,expand.laboratorio.nombre,expand.laboratorio.acronimo,expand.laboratorio.ciudad";

function listarRepositorios(filtro) {
  return API.todos("repositorios", { sort: "-created", expand: "laboratorio", fields: CAMPOS_LISTA, filter: filtro });
}

// Carga los datos (filas) de varios repositorios estructurados.
async function cargarDatos(reps) {
  const conDatos = reps.filter((r) => r.plantilla && r.n_registros);
  const porId = new Map();
  for (let i = 0; i < conDatos.length; i += 25) {
    const trozo = conDatos.slice(i, i + 25);
    const r = await API.todos("repositorios", { filter: trozo.map((x) => `id = "${API.q(x.id)}"`).join(" || "), fields: "id,datos" });
    r.forEach((x) => porId.set(x.id, Array.isArray(x.datos) ? x.datos : []));
  }
  return conDatos.map((rep) => ({ rep, filas: porId.get(rep.id) || [] }));
}

// ---------- formulario de subida / edición ----------
function formularioRepositorio(rep, labs, alGuardar) {
  rep = rep || {};
  const editando = !!rep.id;
  const estado = el("div", { "aria-live": "polite" });
  const vista = el("div", { class: "vista-previa", "aria-live": "polite" });
  let leido = null; // { filas, errores, avisos }

  const selPlantilla = el("select", { id: "c-plantilla", name: "plantilla", disabled: editando && !!rep.plantilla && rep.n_registros > 0 },
    PLANTILLAS.map((p) => new Option(`${p.icono} ${idioma() === "en" ? p.en : p.es}`, p.id)), new Option("📦 " + t("rep.otroFormato"), ""));
  selPlantilla.value = editando ? rep.plantilla || "" : "traccion";
  const selLab = el("select", { id: "c-laboratorio", name: "laboratorio" }, new Option("—", ""), labs.map((l) => new Option(l.nombre, l.id)));
  selLab.value = rep.laboratorio || "";
  const selLic = el("select", { id: "c-licencia", name: "licencia" }, LICENCIAS.map((l) => new Option(t("lic." + l), l)));
  selLic.value = rep.licencia || "cc_by";
  const fichero = el("input", { type: "file", id: "c-fichero", name: "fichero" });
  const ayudaFichero = el("p", { class: "ayuda" });
  const enlacesPlantilla = el("p", { class: "ayuda" });
  const modo = el("fieldset", { class: "modo-datos", hidden: true },
    el("legend", {}, t("rep.queHacer")),
    el("label", { class: "check" }, el("input", { type: "radio", name: "modo", value: "anadir", checked: true }), t("rep.anadir")),
    el("label", { class: "check" }, el("input", { type: "radio", name: "modo", value: "sustituir" }), t("rep.sustituir")));
  const campoMateriales = campo("materiales", "rep.materialesCampo", { maxlength: 3000, value: rep.materiales || "", placeholder: t("rep.materialesPh"), ancho: true });

  const form = el("form", {},
    el("div", { class: "campos" },
      campo("titulo", "rep.tituloCampo", { required: true, maxlength: 200, value: rep.titulo || "", ancho: true }),
      campo("titulo_en", "rep.tituloEn", { maxlength: 200, value: rep.titulo_en || "", ancho: true }),
      el("div", {}, el("label", { for: "c-plantilla", class: "obligatorio" }, t("rep.tipoDatos")), selPlantilla),
      el("div", {}, el("label", { for: "c-laboratorio" }, t("cat.laboratorio")), selLab),
      el("div", { class: "campo-ancho" }, el("label", { for: "c-fichero" }, t("rep.fichero")), fichero, ayudaFichero, enlacesPlantilla, modo),
      campoMateriales,
      el("div", {}, el("label", { for: "c-licencia" }, t("rep.licencia")), selLic),
      campo("referencia", "rep.referencia", { maxlength: 500, value: rep.referencia || "", placeholder: t("rep.referenciaPh") }),
      campo("descripcion", "rep.descripcionCampo", { maxlength: 5000, ancho: true, rows: 4, placeholder: t("rep.descripcionPh") }, "textarea", [rep.descripcion || ""]),
      campo("descripcion_en", "panel.descripcionEn", { maxlength: 5000, ancho: true, rows: 3 }, "textarea", [rep.descripcion_en || ""])),
    vista, estado);
  const dlg = abrirDialogo(editando ? `${t("comun.editar")}: ${rep.titulo}` : t("rep.subir"), form);
  form.append(botonesForm(dlg));
  const botonGuardar = form.querySelector("button[type=submit]");

  function actualizar() {
    const p = plantilla(selPlantilla.value);
    campoMateriales.hidden = !!p;
    fichero.accept = p ? ".xlsx,.xls,.ods,.csv" : "";
    fichero.required = !editando;
    ayudaFichero.textContent = p ? t("rep.ficheroAyuda") : t("rep.ficheroOtro");
    enlacesPlantilla.replaceChildren(...(p ? [t("rep.descargaPlantilla") + " ",
      el("button", { type: "button", class: "enlace-boton", onclick: () => descargarPlantillaExcel(p).catch((e) => alert(e.message)) }, "Excel"), " · ",
      el("button", { type: "button", class: "enlace-boton", onclick: () => descargarPlantillaCSV(p) }, "CSV")] : []));
    modo.hidden = !(editando && p && rep.n_registros > 0 && fichero.files.length);
    botonGuardar.disabled = !!(p && leido?.errores.length);
  }

  async function leer() {
    leido = null;
    vista.replaceChildren();
    const p = plantilla(selPlantilla.value);
    const f = fichero.files[0];
    if (f && p) {
      vista.replaceChildren(el("p", { class: "texto-gris" }, t("comun.cargando")));
      try {
        leido = validarFilas(await leerFichero(f), p);
      } catch (e) {
        leido = { filas: [], errores: [e.message], avisos: [] };
      }
      pintarVista(p);
    }
    actualizar();
  }

  function pintarVista(p) {
    const { filas, errores, avisos } = leido;
    const cols = columnas(p).filter((c) => filas.some((f) => f[c.c] !== undefined));
    vista.replaceChildren(
      errores.length
        ? el("div", { class: "aviso aviso-error", role: "alert" }, el("strong", {}, t("rep.hayErrores")), el("ul", {}, errores.slice(0, 15).map((e) => el("li", {}, e))))
        : el("div", { class: "aviso aviso-ok" }, t("rep.leidas", { n: filas.length, m: materialesDe(filas).length })),
      avisos.length ? el("div", { class: "aviso" }, avisos.join(" · ")) : null,
      !errores.length && filas.length ? el("div", { class: "tabla-scroll" }, el("table", { class: "tabla tabla-compacta" },
        el("thead", {}, el("tr", {}, cols.map((c) => el("th", { title: textoCol(c) }, c.c)))),
        el("tbody", {}, filas.slice(0, 5).map((f) => el("tr", {}, cols.map((c) => el("td", {}, typeof f[c.c] === "number" ? formatoNumero(f[c.c], 6) : f[c.c] ?? "")))))))
        : null,
      !errores.length && filas.length > 5 ? el("p", { class: "ayuda" }, t("rep.yMas", { n: filas.length - 5 })) : null);
  }

  selPlantilla.addEventListener("change", leer);
  fichero.addEventListener("change", leer);
  actualizar();

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const p = plantilla(selPlantilla.value);
    const d = Object.fromEntries(new FormData(form).entries());
    const meta = {
      titulo: d.titulo.trim(), titulo_en: d.titulo_en.trim(), descripcion: d.descripcion, descripcion_en: d.descripcion_en,
      laboratorio: d.laboratorio, licencia: d.licencia, referencia: d.referencia.trim(),
    };
    enviarFormulario(form, estado, async () => {
      if (p) {
        if (fichero.files.length && (!leido || leido.errores.length)) throw new Error(t("rep.hayErrores"));
        const cuerpo = { ...meta };
        if (!editando || !rep.n_registros) cuerpo.plantilla = p.id;
        if (leido) {
          let filas = leido.filas;
          if (editando && rep.n_registros && form.elements.modo.value === "anadir") {
            const actual = await API.uno("repositorios", rep.id, { fields: "id,datos" });
            filas = [...(Array.isArray(actual.datos) ? actual.datos : []), ...filas];
          }
          Object.assign(cuerpo, { datos: filas, n_registros: filas.length, materiales: materialesDe(filas).join("; ").slice(0, 3000) });
        }
        if (!editando) cuerpo.autor = API.usuario.id;
        return editando ? API.actualizar("repositorios", rep.id, cuerpo) : API.crear("repositorios", cuerpo);
      }
      const fd = new FormData();
      for (const [k, v] of Object.entries(meta)) fd.append(k, v);
      fd.append("materiales", d.materiales.trim());
      fd.append("plantilla", "");
      if (fichero.files.length) fd.append("archivo", fichero.files[0]);
      if (!editando) fd.append("autor", API.usuario.id);
      return editando ? API.actualizar("repositorios", rep.id, fd) : API.crear("repositorios", fd);
    }, async (r) => { dlg.close(); await alGuardar(r); });
  });
}

// Fila compacta de un repositorio para listados.
function itemRepositorio(r, acciones) {
  const lab = r.expand?.laboratorio;
  const mats = String(r.materiales || "").split(";").map((s) => s.trim()).filter(Boolean);
  const p = plantilla(r.plantilla);
  return el("article", { class: "item item-rep" },
    el("div", { class: "rep-icono", "aria-hidden": "true" }, p ? p.icono : "📦"),
    el("div", { class: "info" },
      el("h3", { class: "rep-titulo" }, el("a", { href: `repositorio.html?id=${encodeURIComponent(r.id)}` }, tc(r, "titulo"))),
      r.oculto ? el("span", { class: "etiqueta etiqueta-roja" }, t("panel.oculta")) : null,
      el("p", { class: "dato" },
        el("span", { class: "etiqueta" }, nombrePlantilla(r.plantilla)), " ",
        p ? t(r.n_registros === 1 ? "rep.unRegistro" : "rep.nRegistros", { n: r.n_registros || 0 }) : (r.archivo ? "📎 " + t("rep.archivo") : ""),
        " · ", [r.autor_nombre, lab ? lab.acronimo || lab.nombre : r.autor_institucion].filter(Boolean).join(" · "),
        " · ", fecha(r.created)),
      mats.length ? el("p", { class: "rep-materiales" }, mats.slice(0, 8).map((m) => el("span", { class: "chip-mat" }, m)), mats.length > 8 ? ` +${mats.length - 8}` : "") : null),
    acciones ? el("div", { class: "botones" }, acciones) : null);
}
