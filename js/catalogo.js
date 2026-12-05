// Datos de ejemplo. En la fase 3 se sustituirán por una consulta a Supabase.
const MAQUINAS = [
  { tipo: "Máquina universal", fabricante: "Instron", modelo: "5982", capacidad: "100 kN", laboratorio: "Laboratorio de ejemplo A", ciudad: "Gijón" },
  { tipo: "Fatiga", fabricante: "MTS", modelo: "Landmark 370", capacidad: "250 kN", laboratorio: "Laboratorio de ejemplo B", ciudad: "Madrid" },
  { tipo: "Impacto (Charpy)", fabricante: "Zwick/Roell", modelo: "HIT450P", capacidad: "450 J", laboratorio: "Laboratorio de ejemplo C", ciudad: "Barcelona" },
  { tipo: "Dureza", fabricante: "Struers", modelo: "DuraScan 70", capacidad: "HV 0,01–10", laboratorio: "Laboratorio de ejemplo A", ciudad: "Gijón" },
  { tipo: "Fluencia", fabricante: "ATS", modelo: "2330", capacidad: "30 kN · 1000 °C", laboratorio: "Laboratorio de ejemplo D", ciudad: "Sevilla" },
  { tipo: "Correlación digital de imágenes", fabricante: "GOM", modelo: "ARAMIS 12M", capacidad: "3D", laboratorio: "Laboratorio de ejemplo B", ciudad: "Madrid" },
];

const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");
const tipo = document.getElementById("tipo");
const vacio = document.getElementById("vacio");

[...new Set(MAQUINAS.map(m => m.tipo))].sort().forEach(t => {
  const op = document.createElement("option");
  op.value = op.textContent = t;
  tipo.appendChild(op);
});

function pintar() {
  const q = buscar.value.trim().toLowerCase();
  const filtradas = MAQUINAS.filter(m =>
    (!tipo.value || m.tipo === tipo.value) &&
    (!q || Object.values(m).join(" ").toLowerCase().includes(q))
  );
  lista.replaceChildren(...filtradas.map(m => {
    const div = document.createElement("div");
    div.className = "tarjeta";
    div.innerHTML = `
      <span class="etiqueta"></span>
      <h3></h3>
      <p class="dato"><strong>Capacidad:</strong> <span class="cap"></span></p>
      <p class="dato"><strong>Laboratorio:</strong> <span class="lab"></span></p>`;
    div.querySelector(".etiqueta").textContent = m.tipo;
    div.querySelector("h3").textContent = `${m.fabricante} ${m.modelo}`;
    div.querySelector(".cap").textContent = m.capacidad;
    div.querySelector(".lab").textContent = `${m.laboratorio} (${m.ciudad})`;
    return div;
  }));
  vacio.hidden = filtradas.length > 0;
}

buscar.addEventListener("input", pintar);
tipo.addEventListener("change", pintar);
pintar();
