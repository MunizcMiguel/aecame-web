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
