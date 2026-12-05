// Ilustraciones de muestra (SVG propio, dibujo esquemático) para cada tipo de equipo.
// Se usan cuando un equipo no tiene foto, siempre con el sello "Example" encima.

const ILUSTRACION = (() => {
  // Paleta
  const F = "#4b5868";  // estructura
  const C = "#7f8c9b";  // estructura clara
  const L = "#dfe6ee";  // superficies
  const A = "#1f6fb2";  // azul
  const N = "#c9640f";  // naranja
  const P = "#aab6c3";  // probeta
  const S = "#2b3440";  // sombra / pantalla

  const suelo = `<ellipse cx="100" cy="140" rx="78" ry="5" fill="#000" opacity=".08"/>`;
  const pantalla = (x, y) => `<rect x="${x}" y="${y}" width="26" height="18" rx="2" fill="${S}"/><polyline points="${x + 3},${y + 13} ${x + 9},${y + 8} ${x + 14},${y + 11} ${x + 22},${y + 4}" fill="none" stroke="#5fd08a" stroke-width="1.5"/>`;

  // Bastidor de máquina universal con un útil intercambiable en el centro.
  const bastidor = (util, gruesa = false) => `${suelo}
    <rect x="40" y="118" width="120" height="20" rx="3" fill="${F}"/>
    <rect x="${gruesa ? 52 : 56}" y="14" width="${gruesa ? 10 : 7}" height="106" fill="${C}"/>
    <rect x="${gruesa ? 138 : 137}" y="14" width="${gruesa ? 10 : 7}" height="106" fill="${C}"/>
    <rect x="46" y="10" width="108" height="12" rx="2" fill="${F}"/>
    <rect x="50" y="44" width="100" height="11" rx="2" fill="${A}"/>
    <rect x="92" y="55" width="16" height="7" fill="${S}"/>
    ${util}
    ${pantalla(162, 70)}<rect x="174" y="88" width="2" height="30" fill="${C}"/>`;

  const D = {
    traccion: bastidor(`<rect x="94" y="62" width="12" height="10" fill="${F}"/><rect x="94" y="100" width="12" height="10" fill="${F}"/>
      <path d="M96 72h8v6h-2v14h2v8h-8v-8h2V78h-2z" fill="${P}"/>`),
    compresion: bastidor(`<rect x="80" y="62" width="40" height="6" fill="${F}"/><rect x="80" y="104" width="40" height="6" fill="${F}"/>
      <rect x="91" y="68" width="18" height="36" rx="2" fill="${P}"/><path d="M85 76l-5 4 5 4M115 76l5 4-5 4" stroke="${N}" stroke-width="2" fill="none"/>`),
    flexion: bastidor(`<rect x="97" y="62" width="6" height="22" fill="${F}"/><circle cx="100" cy="86" r="3" fill="${F}"/>
      <rect x="70" y="89" width="60" height="7" rx="1" fill="${P}"/><circle cx="76" cy="99" r="3" fill="${F}"/><circle cx="124" cy="99" r="3" fill="${F}"/>
      <rect x="68" y="102" width="64" height="6" fill="${F}"/><rect x="96" y="108" width="8" height="10" fill="${F}"/>`),
    fractura: bastidor(`<rect x="94" y="62" width="12" height="10" fill="${F}"/><rect x="94" y="102" width="12" height="16" fill="${F}"/>
      <rect x="82" y="72" width="36" height="30" rx="2" fill="${P}"/><circle cx="92" cy="80" r="3" fill="${F}"/><circle cx="92" cy="94" r="3" fill="${F}"/>
      <path d="M82 87h18l4 1-4 1H82z" fill="${S}"/><path d="M104 88l8-2" stroke="${N}" stroke-width="1.5"/>`),
    fatiga: `${suelo}
      <rect x="36" y="112" width="128" height="26" rx="3" fill="${F}"/>
      <rect x="50" y="12" width="12" height="102" fill="${C}"/><rect x="138" y="12" width="12" height="102" fill="${C}"/>
      <rect x="42" y="8" width="116" height="14" rx="2" fill="${F}"/><rect x="46" y="36" width="108" height="12" rx="2" fill="${A}"/>
      <rect x="94" y="48" width="12" height="12" fill="${F}"/><rect x="94" y="88" width="12" height="12" fill="${F}"/>
      <path d="M96 60h8v6h-2v14h2v8h-8v-8h2V66h-2z" fill="${P}"/>
      <rect x="88" y="100" width="24" height="14" rx="2" fill="${N}"/>
      <path d="M112 124c20 0 30 4 44 4" stroke="${N}" stroke-width="3" fill="none"/>
      <path d="M70 70q8-8 16 0t16 0" stroke="${A}" stroke-width="2" fill="none" opacity=".6"/>`,
    universal: null,
    biaxial: `${suelo}
      <rect x="30" y="122" width="140" height="14" rx="3" fill="${F}"/>
      <path d="M88 52h24v24h24v24h-24v24H88v-24H64V76h24z" fill="${P}" transform="translate(0,-12)"/>
      <rect x="92" y="10" width="16" height="28" rx="2" fill="${A}"/><rect x="92" y="114" width="16" height="10" rx="2" fill="${A}"/>
      <rect x="34" y="68" width="28" height="16" rx="2" fill="${A}"/><rect x="138" y="68" width="28" height="16" rx="2" fill="${A}"/>
      <path d="M100 38v6M100 108v6M62 76h6M132 76h6" stroke="${F}" stroke-width="4"/>
      <circle cx="100" cy="76" r="6" fill="none" stroke="${N}" stroke-width="2"/>`,
    torsion: `${suelo}
      <rect x="20" y="104" width="160" height="16" rx="3" fill="${F}"/><rect x="30" y="120" width="10" height="16" fill="${C}"/><rect x="160" y="120" width="10" height="16" fill="${C}"/>
      <rect x="26" y="62" width="40" height="42" rx="4" fill="${A}"/><rect x="134" y="66" width="34" height="38" rx="4" fill="${C}"/>
      <rect x="66" y="78" width="12" height="12" fill="${F}"/><rect x="122" y="78" width="12" height="12" fill="${F}"/>
      <rect x="78" y="80" width="44" height="8" fill="${P}"/>
      <path d="M92 70a10 14 0 1 1 0 28" stroke="${N}" stroke-width="2.5" fill="none"/><path d="M89 94l4 5 3-6" fill="${N}"/>`,
    impacto: `${suelo}
      <rect x="44" y="122" width="112" height="16" rx="3" fill="${F}"/>
      <path d="M70 122L100 18l30 104" fill="none" stroke="${C}" stroke-width="8" stroke-linejoin="round"/>
      <circle cx="100" cy="22" r="7" fill="${F}"/>
      <line x1="100" y1="22" x2="62" y2="86" stroke="${F}" stroke-width="4"/>
      <path d="M50 80l14-6 10 18-14 6z" fill="${N}"/>
      <rect x="88" y="112" width="24" height="10" fill="${F}"/><rect x="92" y="106" width="16" height="6" fill="${P}"/>
      <path d="M58 104a46 46 0 0 0 30 12" stroke="${A}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
      ${pantalla(150, 40)}`,
    dureza: `${suelo}
      <path d="M60 136V30a14 14 0 0 1 14-14h52a14 14 0 0 1 14 14v36h-26V40H86v96z" fill="${C}"/>
      <rect x="50" y="128" width="100" height="10" rx="3" fill="${F}"/>
      <rect x="108" y="66" width="32" height="16" rx="3" fill="${F}"/><path d="M120 82h8l-4 8z" fill="${N}"/>
      <rect x="104" y="106" width="40" height="5" fill="${F}"/><rect x="118" y="111" width="12" height="17" fill="${F}"/>
      <rect x="112" y="100" width="24" height="6" rx="1" fill="${P}"/>
      <rect x="92" y="22" width="30" height="20" rx="2" fill="${S}"/><text x="107" y="36" text-anchor="middle" font-size="9" font-family="monospace" fill="#5fd08a">HV</text>
      <circle cx="74" cy="50" r="5" fill="${A}"/>`,
    nanoindentacion: `${suelo}
      <rect x="34" y="20" width="132" height="114" rx="6" fill="${L}" stroke="${C}" stroke-width="3"/>
      <rect x="40" y="26" width="120" height="102" rx="3" fill="#eef3f8"/>
      <rect x="52" y="112" width="96" height="12" rx="2" fill="${F}"/>
      <rect x="70" y="34" width="10" height="78" fill="${C}"/><rect x="120" y="34" width="10" height="78" fill="${C}"/>
      <rect x="64" y="34" width="72" height="12" rx="2" fill="${F}"/>
      <rect x="82" y="46" width="12" height="34" fill="${A}"/><path d="M85 80h6l-3 7z" fill="${N}"/>
      <rect x="104" y="46" width="10" height="26" rx="2" fill="${S}"/><circle cx="109" cy="74" r="4" fill="${A}"/>
      <rect x="76" y="100" width="48" height="6" rx="1" fill="${P}"/>`,
    fluencia: `${suelo}
      <rect x="40" y="124" width="120" height="14" rx="3" fill="${F}"/>
      <rect x="54" y="14" width="8" height="110" fill="${C}"/><rect x="138" y="14" width="8" height="110" fill="${C}"/>
      <rect x="48" y="10" width="104" height="10" rx="2" fill="${F}"/>
      <rect x="40" y="26" width="120" height="6" rx="3" fill="${F}" transform="rotate(-4 100 29)"/>
      <rect x="82" y="44" width="36" height="54" rx="8" fill="${N}"/><rect x="88" y="50" width="24" height="42" rx="5" fill="#e8873a"/>
      <rect x="98" y="32" width="4" height="12" fill="${F}"/><rect x="98" y="98" width="4" height="14" fill="${F}"/>
      <rect x="152" y="40" width="4" height="40" fill="${F}"/><rect x="146" y="80" width="16" height="10" fill="${S}"/><rect x="146" y="92" width="16" height="10" fill="${S}"/>
      <path d="M94 62h12M94 72h12M94 82h12" stroke="#f6b57a" stroke-width="2"/>`,
    alta_velocidad: `${suelo}
      <rect x="6" y="96" width="188" height="6" rx="2" fill="${F}"/>
      <rect x="20" y="102" width="6" height="34" fill="${C}"/><rect x="96" y="102" width="6" height="34" fill="${C}"/><rect x="174" y="102" width="6" height="34" fill="${C}"/>
      <rect x="8" y="80" width="40" height="14" rx="3" fill="${N}"/>
      <rect x="48" y="85" width="12" height="5" fill="${F}"/>
      <rect x="62" y="85" width="62" height="5" fill="${C}"/><rect x="126" y="84" width="6" height="7" fill="${P}"/><rect x="134" y="85" width="58" height="5" fill="${C}"/>
      <rect x="84" y="80" width="6" height="4" fill="${A}"/><rect x="156" y="80" width="6" height="4" fill="${A}"/>
      ${pantalla(110, 40)}<path d="M66 72l8-6 8 6" stroke="${N}" stroke-width="2" fill="none"/>`,
    dma: `${suelo}
      <rect x="38" y="66" width="124" height="70" rx="6" fill="${L}" stroke="${C}" stroke-width="3"/>
      <rect x="80" y="18" width="40" height="52" rx="8" fill="${C}"/><rect x="88" y="26" width="24" height="36" rx="4" fill="${N}"/>
      <rect x="92" y="40" width="16" height="5" fill="${P}"/>
      ${pantalla(52, 84)}<circle cx="130" cy="100" r="8" fill="${A}"/><rect x="118" y="114" width="26" height="6" rx="2" fill="${C}"/>`,
    tribologia: `${suelo}
      <rect x="30" y="116" width="140" height="22" rx="3" fill="${F}"/>
      <ellipse cx="88" cy="104" rx="44" ry="12" fill="${C}"/><ellipse cx="88" cy="100" rx="44" ry="12" fill="${P}"/>
      <ellipse cx="88" cy="100" rx="26" ry="7" fill="none" stroke="${F}" stroke-width="1.5" stroke-dasharray="3 3"/>
      <rect x="150" y="30" width="10" height="86" fill="${C}"/><rect x="104" y="34" width="56" height="10" rx="2" fill="${A}"/>
      <rect x="108" y="44" width="6" height="46" fill="${F}"/><rect x="104" y="58" width="14" height="10" fill="${S}"/>
      <path d="M50 86a40 10 0 0 1 20-8" stroke="${N}" stroke-width="2" fill="none"/><path d="M68 74l4 4-5 2z" fill="${N}"/>`,
    dic: `${suelo}
      <line x1="100" y1="74" x2="76" y2="138" stroke="${F}" stroke-width="3"/><line x1="100" y1="74" x2="124" y2="138" stroke="${F}" stroke-width="3"/><line x1="100" y1="74" x2="100" y2="138" stroke="${F}" stroke-width="3"/>
      <rect x="40" y="64" width="120" height="8" rx="2" fill="${C}"/>
      <rect x="40" y="46" width="30" height="20" rx="3" fill="${S}"/><circle cx="70" cy="56" r="7" fill="${A}" stroke="${S}" stroke-width="3"/>
      <rect x="130" y="46" width="30" height="20" rx="3" fill="${S}"/><circle cx="130" cy="56" r="7" fill="${A}" stroke="${S}" stroke-width="3"/>
      <rect x="88" y="12" width="24" height="44" fill="#fff" stroke="${C}"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${90 + ((i * 37) % 20)}" cy="${14 + ((i * 53) % 40)}" r="${1 + (i % 3) * .6}" fill="${S}"/>`).join("")}
      <path d="M77 52l11-12M123 52l-11-12" stroke="${N}" stroke-width="1.5" stroke-dasharray="3 2"/>`,
    extensometria: `${suelo}
      <rect x="86" y="10" width="28" height="18" fill="${F}"/><rect x="86" y="118" width="28" height="18" fill="${F}"/>
      <path d="M92 28h16v12h-4v66h4v12H92v-12h4V40h-4z" fill="${P}"/>
      <rect x="104" y="50" width="34" height="46" rx="4" fill="${A}"/><path d="M98 56h8M98 90h8" stroke="${F}" stroke-width="3"/>
      <rect x="112" y="60" width="18" height="10" rx="1" fill="${S}"/><path d="M138 74c14 0 18 6 30 6" stroke="${N}" stroke-width="2" fill="none"/>
      <path d="M68 56v34M64 60l4-4 4 4M64 86l4 4 4-4" stroke="${N}" stroke-width="2" fill="none"/>`,
    emision_acustica: `${suelo}
      <rect x="20" y="96" width="100" height="16" rx="2" fill="${P}"/>
      <rect x="54" y="78" width="20" height="18" rx="3" fill="${A}"/><path d="M64 78c0-14 20-14 26-22" stroke="${F}" stroke-width="2" fill="none"/>
      <rect x="110" y="28" width="70" height="50" rx="4" fill="${S}"/>
      <path d="M116 54h10l3-12 4 22 3-18 3 14 3-6h30" stroke="#5fd08a" stroke-width="1.5" fill="none"/>
      <path d="M36 88a12 12 0 0 1 0-20M28 92a22 22 0 0 1 0-28" stroke="${N}" stroke-width="2" fill="none"/>`,
    termografia: `${suelo}
      <defs><linearGradient id="calor" x1="0" x2="1"><stop offset="0" stop-color="#2b59c3"/><stop offset=".5" stop-color="#f0c419"/><stop offset="1" stop-color="#d7301f"/></linearGradient></defs>
      <rect x="108" y="26" width="76" height="56" rx="4" fill="${S}"/><rect x="114" y="32" width="64" height="44" fill="url(#calor)"/>
      <rect x="20" y="52" width="56" height="34" rx="6" fill="${F}"/><circle cx="76" cy="69" r="11" fill="${S}" stroke="${C}" stroke-width="3"/>
      <rect x="40" y="86" width="12" height="28" fill="${C}"/><rect x="28" y="112" width="36" height="6" rx="2" fill="${F}"/>
      <path d="M88 64l14-6M88 74l14 6" stroke="${N}" stroke-width="2" stroke-dasharray="3 2"/>`,
    ultrasonidos: `${suelo}
      <rect x="20" y="100" width="110" height="18" rx="2" fill="${P}"/><path d="M60 118l10 -8 10 8" stroke="${S}" stroke-width="1.5" fill="none"/>
      <rect x="56" y="70" width="18" height="30" rx="4" fill="${A}"/><path d="M65 70c0-16 30-20 50-30" stroke="${F}" stroke-width="2" fill="none"/>
      <path d="M56 106h18M58 112h14" stroke="${N}" stroke-width="2"/>
      <rect x="112" y="22" width="72" height="54" rx="4" fill="${S}"/>
      <path d="M118 66V40M118 66h60M124 66v-22M146 66v-12M164 66v-6" stroke="#5fd08a" stroke-width="2"/>`,
    climatica: `${suelo}
      <rect x="40" y="16" width="120" height="120" rx="6" fill="${L}" stroke="${C}" stroke-width="3"/>
      <rect x="54" y="30" width="72" height="92" rx="4" fill="#fff" stroke="${C}" stroke-width="2"/>
      <rect x="64" y="42" width="52" height="52" rx="3" fill="#cfe1f2"/><path d="M76 82l12-26 12 26" stroke="${P}" stroke-width="4" fill="none"/>
      <rect x="132" y="30" width="20" height="14" rx="2" fill="${S}"/><text x="142" y="40" text-anchor="middle" font-size="7" font-family="monospace" fill="#5fd08a">-70</text>
      <rect x="134" y="56" width="16" height="30" rx="2" fill="${A}"/><rect x="120" y="60" width="4" height="20" rx="2" fill="${F}"/>
      <path d="M90 104l4 4 4-4M94 100v8" stroke="${A}" stroke-width="1.5" fill="none"/>`,
    otro: `${suelo}
      <rect x="40" y="96" width="120" height="40" rx="5" fill="${F}"/>
      <rect x="58" y="40" width="84" height="56" rx="5" fill="${L}" stroke="${C}" stroke-width="3"/>
      ${pantalla(70, 54)}<circle cx="120" cy="62" r="8" fill="${A}"/><circle cx="120" cy="82" r="5" fill="${N}"/>
      <rect x="60" y="108" width="80" height="6" rx="2" fill="${C}"/>`,
  };
  D.universal = D.traccion;

  return (tipo) => `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${D[tipo] || D.otro}</svg>`;
})();
