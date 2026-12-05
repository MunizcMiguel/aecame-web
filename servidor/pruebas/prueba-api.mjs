// Pruebas de reglas de acceso de la API AECAME contra PocketBase local.
import { readFileSync } from "node:fs";
const BASE = process.argv[2];
const [SU_EMAIL, SU_PASS] = process.argv.slice(3);
let ok = 0, ko = 0;
const check = (cond, msg) => { if (cond) { ok++; console.log("  OK  ", msg); } else { ko++; console.log("  FALLO", msg); } };

async function req(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (token) headers.Authorization = token;
  let b = body;
  if (body && !(body instanceof FormData)) { headers["Content-Type"] = "application/json"; b = JSON.stringify(body); }
  const r = await fetch(BASE + path, { method, headers, body: b });
  const j = r.status === 204 ? null : await r.json().catch(() => null);
  return { status: r.status, j };
}
const rnd = () => Math.random().toString(36).slice(2, 10);
const su = (await req("/api/collections/_superusers/auth-with-password", { method: "POST", body: { identity: SU_EMAIL, password: SU_PASS } })).j.token;

async function nuevoUsuario(nombre) {
  const email = `${nombre}-${rnd()}@aecame.test`, password = "Prueba-" + rnd();
  const r = await req("/api/collections/users/records", { method: "POST", body: { email, password, passwordConfirm: password, name: nombre, institucion: "Univ. prueba" } });
  await new Promise((ok) => setTimeout(ok, 3500)); // límite por defecto de PocketBase para *:auth
  const a = await req("/api/collections/users/auth-with-password", { method: "POST", body: { identity: email, password } });
  return { id: r.j.id, token: a.j.token, email };
}

console.log("Registro");
const malo = await req("/api/collections/users/records", { method: "POST", body: { email: `x-${rnd()}@aecame.test`, password: "Prueba-123456", passwordConfirm: "Prueba-123456", aprobado: true } });
check(malo.status === 400, "no se puede auto-aprobar al registrarse");
const A = await nuevoUsuario("ana"), C = await nuevoUsuario("carlos"), ADM = await nuevoUsuario("admin");
check(!!A.token, "registro + login de usuario");

console.log("Aprobación");
const labDatos = { nombre: "Lab A", institucion: "Univ", ciudad: "Oviedo", comunidad: "asturias", ubicacion: { lat: 43.36, lon: -5.85 } };
let r = await req("/api/collections/laboratorios/records", { method: "POST", token: A.token, body: { ...labDatos, responsable: A.id } });
check(r.status >= 400, "usuario no aprobado no puede crear laboratorio");
r = await req(`/api/collections/users/records/${A.id}`, { method: "PATCH", token: A.token, body: { aprobado: true } });
check(r.status >= 400, "usuario no puede aprobarse a sí mismo");
r = await req(`/api/collections/users/records/${A.id}`, { method: "PATCH", token: A.token, body: { rol: "admin" } });
check(r.status >= 400, "usuario no puede hacerse admin");
await req(`/api/collections/users/records/${ADM.id}`, { method: "PATCH", token: su, body: { rol: "admin", aprobado: true } });
r = await req(`/api/collections/users/records/${A.id}`, { method: "PATCH", token: ADM.token, body: { aprobado: true } });
check(r.status === 200 && r.j.aprobado === true, "admin de la web aprueba a un socio");
await req(`/api/collections/users/records/${C.id}`, { method: "PATCH", token: ADM.token, body: { aprobado: true } });
r = await req("/api/collections/users/records", { token: A.token });
check(r.j.items.length === 1, "un socio solo ve su propio usuario");
r = await req("/api/collections/users/records", { token: ADM.token });
check(r.j.items.length >= 3 && r.j.items.every((u) => u.email), "admin ve todos los usuarios con email");
r = await req("/api/collections/users/records");
check(r.j.items?.length === 0 || r.status >= 400, "anónimo no ve usuarios");

console.log("Laboratorios y equipos");
r = await req("/api/collections/laboratorios/records", { method: "POST", token: A.token, body: { ...labDatos, responsable: C.id } });
check(r.status >= 400, "no se puede crear un laboratorio a nombre de otro");
const labA = (await req("/api/collections/laboratorios/records", { method: "POST", token: A.token, body: { ...labDatos, responsable: A.id } })).j;
check(!!labA?.id && labA.ubicacion.lat === 43.36, "socio aprobado crea laboratorio con ubicación");
const labC = (await req("/api/collections/laboratorios/records", { method: "POST", token: C.token, body: { ...labDatos, nombre: "Lab C", responsable: C.id } })).j;

const fd = new FormData();
for (const [k, v] of Object.entries({ laboratorio: labA.id, tipo: "fatiga", fabricante: "Fab", modelo: "M1", capacidad_kn: "250", temp_min: "", anio: "", servicio_externo: "true" })) fd.append(k, v);
fd.append("foto", new Blob([readFileSync(process.argv[5])], { type: "image/png" }), "foto.png");
const mA = (await req("/api/collections/maquinas/records", { method: "POST", token: A.token, body: fd })).j;
check(!!mA?.id && mA.foto && mA.capacidad_kn === 250, "crea equipo con foto (multipart) y campos numéricos vacíos");
r = await req("/api/collections/maquinas/records", { method: "POST", token: C.token, body: { laboratorio: labA.id, tipo: "otro", fabricante: "X", modelo: "Y" } });
check(r.status >= 400, "no se puede añadir equipo a un laboratorio ajeno");
r = await req("/api/collections/maquinas/records", { method: "POST", token: A.token, body: { laboratorio: labA.id, tipo: "otro", fabricante: "X", modelo: "Y", oculta: true } });
check(r.status >= 400, "el socio no puede tocar el campo de moderación");
r = await req(`/api/collections/maquinas/records/${mA.id}`, { method: "PATCH", token: C.token, body: { modelo: "hack" } });
check(r.status >= 400, "no se puede editar un equipo ajeno");
const mC = (await req("/api/collections/maquinas/records", { method: "POST", token: C.token, body: { laboratorio: labC.id, tipo: "dureza", fabricante: "F", modelo: "C1" } })).j;
r = await req(`/api/collections/maquinas/records/${mC.id}`, { method: "PATCH", token: C.token, body: { laboratorio: labA.id } });
check(r.status >= 400, "no se puede mover un equipo propio a un laboratorio ajeno");
r = await req(`/api/collections/maquinas/records/${mA.id}`, { method: "PATCH", token: A.token, body: { foto: "" } });
check(r.status === 200 && !r.j.foto, "se puede quitar la foto");

console.log("Moderación");
await req(`/api/collections/maquinas/records/${mC.id}`, { method: "PATCH", token: ADM.token, body: { oculta: true } });
r = await req(`/api/collections/maquinas/records/${mC.id}`);
check(r.status === 404, "equipo oculto invisible al público");
r = await req(`/api/collections/maquinas/records/${mC.id}`, { token: C.token });
check(r.status === 200, "su responsable sí lo ve");
r = await req(`/api/collections/maquinas/records?filter=${encodeURIComponent('laboratorio.comunidad = "asturias" && capacidad_kn >= 100')}&expand=laboratorio`);
check(r.j.items.length === 1 && r.j.items[0].expand.laboratorio.nombre === "Lab A", "filtro del catálogo por comunidad y capacidad");

console.log("Mensajes");
r = await req("/api/collections/mensajes/records", { method: "POST", body: { maquina: mA.id, nombre: "Ext", email: "ext@aecame.test", asunto: "Hola", texto: "Texto", acepta_privacidad: true, web_hp: "spam" } });
check(r.status === 400, "campo trampa antispam rechaza el mensaje");
r = await req("/api/collections/mensajes/records", { method: "POST", body: { maquina: mA.id, laboratorio: labC.id, nombre: "Ext", email: "ext@aecame.test", asunto: "Hola", texto: "Texto", acepta_privacidad: true } });
check(r.status === 200, "anónimo envía mensaje sobre un equipo");
r = await req("/api/collections/mensajes/records", { method: "POST", body: { nombre: "Ext", email: "ext@aecame.test", asunto: "Sin privacidad", texto: "x", acepta_privacidad: false } });
check(r.status === 400, "sin aceptar privacidad se rechaza");
await req("/api/collections/mensajes/records", { method: "POST", body: { nombre: "Ext", email: "ext@aecame.test", asunto: "A la junta", texto: "x", acepta_privacidad: true } });
r = await req("/api/collections/mensajes/records", { token: A.token });
check(r.j.items.length === 1 && r.j.items[0].laboratorio === labA.id, "el laboratorio se fija desde el equipo y le llega a su responsable");
r = await req("/api/collections/mensajes/records", { token: C.token });
check(r.j.items.length === 0, "otro socio no ve mensajes ajenos");
r = await req("/api/collections/mensajes/records", { token: ADM.token });
check(r.j.items.length === 1 && r.j.items[0].laboratorio === "", "admin solo ve mensajes a la asociación");
r = await req("/api/collections/mensajes/records");
check(r.j.items?.length === 0 || r.status >= 400, "anónimo no lee mensajes");

console.log("Noticias");
r = await req("/api/collections/noticias/records", { method: "POST", token: A.token, body: { tipo: "noticia", titulo: "x", fecha: new Date().toISOString() } });
check(r.status >= 400, "socio no publica noticias");
const n = (await req("/api/collections/noticias/records", { method: "POST", token: ADM.token, body: { tipo: "evento", titulo: "Jornada", fecha: new Date(Date.now() + 864e6).toISOString(), publicada: false } })).j;
r = await req(`/api/collections/noticias/records/${n.id}`);
check(r.status === 404, "borrador de noticia no visible al público");

console.log(`\n${ok} OK, ${ko} fallos`);
console.log(JSON.stringify({ A: A.email, C: C.email, ADM: ADM.email }));
process.exit(ko ? 1 : 0);
