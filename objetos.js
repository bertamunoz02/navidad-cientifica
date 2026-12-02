// Dibujos de los objetos de laboratorio (SVG, lienzo 120 x 140, apoyados en y = 136).
// Cada regalo elige uno con el campo "objeto" en regalos.js.
// Si no se indica, se van asignando en este orden.

const LINEA = 'stroke="#17293a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const VIDRIO = '#dcf1f7';

window.OBJETOS = {
  // El móvil se dibuja en HTML/CSS (pantalla viva, hora real, notificación);
  // aquí solo está el icono pequeño de la ficha.
  movil: {
    nombre: "Teléfono móvil",
    html: true,
    svg: `
      <defs>
        <linearGradient id="mv-marco" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#eef1f3"/><stop offset=".35" stop-color="#8e959c"/>
          <stop offset=".7" stop-color="#d0d5d9"/><stop offset="1" stop-color="#6a7178"/>
        </linearGradient>
        <radialGradient id="mv-a" cx=".2" cy=".15" r=".7"><stop offset="0" stop-color="#6a46e0"/><stop offset="1" stop-color="#6a46e0" stop-opacity="0"/></radialGradient>
        <radialGradient id="mv-b" cx=".95" cy=".6" r=".6"><stop offset="0" stop-color="#0fb5a6"/><stop offset="1" stop-color="#0fb5a6" stop-opacity="0"/></radialGradient>
        <radialGradient id="mv-c" cx=".3" cy="1" r=".6"><stop offset="0" stop-color="#e2483d"/><stop offset="1" stop-color="#e2483d" stop-opacity="0"/></radialGradient>
      </defs>
      <rect x="30" y="6" width="60" height="128" rx="12" fill="url(#mv-marco)"/>
      <rect x="32.5" y="8.5" width="55" height="123" rx="10" fill="#030405"/>
      <rect x="35" y="11" width="50" height="118" rx="8" fill="#0b1033"/>
      <rect x="35" y="11" width="50" height="118" rx="8" fill="url(#mv-a)"/>
      <rect x="35" y="11" width="50" height="118" rx="8" fill="url(#mv-b)"/>
      <rect x="35" y="11" width="50" height="118" rx="8" fill="url(#mv-c)"/>
      <rect x="52" y="14" width="16" height="5" rx="2.5" fill="#000"/>
      <text x="60" y="40" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="15" fill="#fff">12:00</text>
      <rect x="38" y="52" width="44" height="16" rx="5" fill="#fff" fill-opacity=".25"/>
      <rect x="41" y="55" width="9" height="9" rx="2.5" fill="#e2483d"/>
      <rect x="53" y="56" width="22" height="2.6" rx="1.3" fill="#fff" fill-opacity=".9"/>
      <rect x="53" y="61" width="16" height="2.2" rx="1.1" fill="#fff" fill-opacity=".6"/>
      <rect x="50" y="125" width="20" height="1.6" rx=".8" fill="#fff" fill-opacity=".75"/>
      <path d="M35 60 L60 11 L72 11 L35 90 Z" fill="#fff" fill-opacity=".08"/>`
  },

  gradilla: {
    nombre: "Gradilla de tubos",
    svg: `
      <g ${LINEA}>
        ${[20, 38, 56, 74, 92].map((x, i) => {
          const tapa = ["#e2483d", "#3cc4b4", "#ffd36e", "#8a6cf0", "#ff7aa2"][i];
          const liq = ["#ff9b8f", "#7fe0d4", "#ffe59e", "#b9a7ff", "#ffb3c8"][i];
          const h = [26, 34, 20, 30, 24][i];
          return `
          <rect x="${x - 6}" y="44" width="12" height="70" rx="6" fill="${VIDRIO}"/>
          <path d="M${x - 4.8} ${114 - h} h9.6 v${h - 6} a4.8 4.8 0 0 1 -9.6 0 z" fill="${liq}" stroke="none"/>
          <rect x="${x - 7.5}" y="34" width="15" height="12" rx="2.5" fill="${tapa}"/>`;
        }).join("")}
        <rect x="6" y="84" width="108" height="10" rx="3" fill="#6cb8e0"/>
        <rect x="10" y="94" width="100" height="42" rx="4" fill="#4fa3d1"/>
        ${[20, 38, 56, 74, 92].map(x => `<circle cx="${x}" cy="89" r="2" fill="#17293a" stroke="none"/>`).join("")}
        <text x="60" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#fff" stroke="none">24 h</text>
      </g>`
  },

  placa: {
    nombre: "Placas de Petri",
    svg: `
      <g ${LINEA} transform="translate(0 -8)">
        ${[118, 98, 78].map((cy, i) => `
          <path d="M12 ${cy} v12 a48 13 0 0 0 96 0 v-12" fill="#c6e6ef"/>
          <ellipse cx="60" cy="${cy}" rx="48" ry="13" fill="${["#f6e3b4", "#f3d6e0", "#f4e7c4"][i]}"/>`).join("")}
        <g stroke="none">
          <circle cx="40" cy="76" r="4" fill="#e2483d"/>
          <circle cx="52" cy="82" r="2.6" fill="#ff7aa2"/>
          <circle cx="66" cy="73" r="3.4" fill="#8a6cf0"/>
          <circle cx="78" cy="80" r="2.4" fill="#3cc4b4"/>
          <circle cx="58" cy="70" r="1.8" fill="#e2483d"/>
          <circle cx="84" cy="73" r="1.8" fill="#ffb02e"/>
          <circle cx="30" cy="80" r="1.6" fill="#8a6cf0"/>
        </g>
        <rect x="70" y="104" width="30" height="9" rx="2" fill="#fff" stroke-width="1.5"/>
      </g>`
  },

  microscopio: {
    nombre: "Microscopio",
    svg: `
      <g ${LINEA}>
        <rect x="18" y="122" width="84" height="14" rx="6" fill="#e9eef0"/>
        <path d="M82 122 C98 98 98 62 74 40" fill="none" stroke="#17293a" stroke-width="18"/>
        <path d="M82 122 C98 98 98 62 74 40" fill="none" stroke="#3d6e8a" stroke-width="13"/>
        <rect x="26" y="88" width="62" height="9" rx="2" fill="#2c3e50"/>
        <rect x="36" y="85" width="22" height="4" rx="1" fill="#bfe6f0" stroke-width="1.5"/>
        <g transform="rotate(-22 52 50)">
          <rect x="43" y="22" width="20" height="54" rx="4" fill="#f1f4f6"/>
          <rect x="45" y="8" width="16" height="16" rx="3" fill="#3d6e8a"/>
          <rect x="47" y="76" width="12" height="10" rx="2" fill="#c9d3d8"/>
          <rect x="43" y="40" width="20" height="7" fill="#e2483d"/>
        </g>
        <circle cx="92" cy="86" r="8" fill="#c9d3d8"/>
        <circle cx="92" cy="86" r="3" fill="#17293a" stroke="none"/>
        <circle cx="60" cy="112" r="5" fill="#ffd36e"/>
      </g>`
  },

  portatil: {
    nombre: "Ordenador",
    svg: `
      <g ${LINEA}>
        <rect x="14" y="50" width="92" height="66" rx="5" fill="#2c3e50"/>
        <rect x="20" y="56" width="80" height="53" rx="2" fill="#0e2233" stroke="none"/>
        <g fill="none" stroke-width="2.2">
          <path d="M28 64 C40 64 40 100 52 100 C64 100 64 64 76 64 C88 64 88 100 94 100" stroke="#3cc4b4"/>
          <path d="M28 100 C40 100 40 64 52 64 C64 64 64 100 76 100 C88 100 88 64 94 64" stroke="#ff7aa2"/>
        </g>
        <g stroke="#ffd36e" stroke-width="1.6">
          <path d="M34 72 v20 M46 68 v28 M58 68 v28 M70 72 v20 M82 68 v28"/>
        </g>
        <path d="M4 118 L116 118 L110 134 Q109 136 106 136 L14 136 Q11 136 10 134 Z" fill="#cfd8dc"/>
        <rect x="48" y="122" width="24" height="5" rx="2" fill="#9fb0b9" stroke="none"/>
      </g>`
  },

  matraz: {
    nombre: "Matraz",
    svg: `
      <g ${LINEA}>
        <path d="M33 92 L87 92 L104 128 Q107 136 98 136 L22 136 Q13 136 16 128 Z" fill="#ff7aa2" stroke="none"/>
        <path d="M48 32 L72 32 L72 62 L104 128 Q107 136 98 136 L22 136 Q13 136 16 128 L48 62 Z" fill="${VIDRIO}" fill-opacity=".55"/>
        <path d="M33 92 L87 92 L104 128 Q107 136 98 136 L22 136 Q13 136 16 128 Z" fill="#ff7aa2" fill-opacity=".85" stroke="none"/>
        <path d="M48 32 L72 32 L72 62 L104 128 Q107 136 98 136 L22 136 Q13 136 16 128 L48 62 Z" fill="none"/>
        <rect x="44" y="26" width="32" height="8" rx="3" fill="#f1f4f6"/>
        <path d="M76 70 h8 M80 80 h8 M84 90 h8" stroke-width="1.6"/>
        <g fill="#fff" stroke="none" opacity=".85">
          <circle cx="44" cy="114" r="4"/><circle cx="62" cy="104" r="2.6"/><circle cx="74" cy="120" r="3.2"/>
        </g>
        <path d="M28 120 Q30 108 38 100" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      </g>`
  },

  pipeta: {
    nombre: "Micropipeta",
    svg: `
      <g ${LINEA}>
        <rect x="28" y="128" width="64" height="8" rx="4" fill="#8a9ba8"/>
        <rect x="84" y="40" width="6" height="90" fill="#9fb0b9"/>
        <path d="M78 44 h14" stroke-width="4"/>
        <circle cx="61" cy="12" r="8" fill="#e2483d"/>
        <rect x="58" y="18" width="6" height="8" fill="#c9d3d8"/>
        <rect x="50" y="26" width="22" height="66" rx="9" fill="#f2f4f5"/>
        <rect x="55" y="40" width="12" height="16" rx="2" fill="#0e2233"/>
        <text x="61" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#7fe0d4" stroke="none">200</text>
        <rect x="50" y="66" width="22" height="6" fill="#ffd36e"/>
        <path d="M54 92 L68 92 L64 108 L58 108 Z" fill="#c9d3d8"/>
        <path d="M58 108 L64 108 L62 126 L60 126 Z" fill="#ffd36e"/>
      </g>`
  },

  centrifuga: {
    nombre: "Centrífuga",
    svg: `
      <g ${LINEA}>
        <rect x="10" y="74" width="100" height="62" rx="14" fill="#e6ecef"/>
        <path d="M18 76 Q18 58 36 58 L84 58 Q102 58 102 76 Z" fill="#7fb3c9"/>
        <ellipse cx="60" cy="68" rx="20" ry="6" fill="#bfe6f0"/>
        <rect x="24" y="92" width="44" height="18" rx="3" fill="#0e2233"/>
        <text x="46" y="105" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#7ed957" stroke="none">4000</text>
        <circle cx="82" cy="101" r="5" fill="#3cc4b4"/>
        <circle cx="96" cy="101" r="5" fill="#e2483d"/>
        <rect x="24" y="118" width="72" height="6" rx="3" fill="#c9d3d8" stroke="none"/>
      </g>`
  },

  vaso: {
    nombre: "Vaso de precipitados",
    svg: `
      <g ${LINEA}>
        <rect x="70" y="18" width="5" height="92" rx="2" fill="#f1f4f6" transform="rotate(14 72 64)"/>
        <path d="M31 88 L89 88 L87 132 Q87 136 83 136 L37 136 Q33 136 33 132 Z" fill="#7ed957" stroke="none"/>
        <path d="M24 40 L96 40 L90 132 Q90 136 86 136 L34 136 Q30 136 30 132 Z" fill="${VIDRIO}" fill-opacity=".5"/>
        <path d="M24 40 Q18 38 18 34 L30 36" fill="none"/>
        <path d="M38 60 h10 M38 74 h14 M38 88 h10 M38 102 h14 M38 116 h10" stroke-width="1.6"/>
        <ellipse cx="60" cy="88" rx="28" ry="3" fill="#a6ec8a" stroke="none"/>
        <g fill="#fff" stroke="none" opacity=".8"><circle cx="70" cy="110" r="3"/><circle cx="58" cy="122" r="2"/></g>
      </g>`
  },

  cuaderno: {
    nombre: "Cuaderno de laboratorio",
    svg: `
      <g ${LINEA}>
        <g transform="rotate(-6 60 90)">
          <rect x="30" y="40" width="64" height="96" rx="4" fill="#f4efe2"/>
          <rect x="26" y="38" width="64" height="96" rx="4" fill="#2f6f8f"/>
          <rect x="36" y="56" width="44" height="22" rx="2" fill="#fff"/>
          <text x="58" y="71" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#17293a" stroke="none">LAB #7</text>
          <rect x="74" y="38" width="5" height="96" fill="#e2483d"/>
        </g>
        <g transform="rotate(32 92 104)">
          <rect x="88" y="66" width="8" height="64" rx="3" fill="#ffd36e"/>
          <path d="M88 130 L92 140 L96 130 Z" fill="#f4efe2"/>
        </g>
      </g>`
  },

  crio: {
    nombre: "Caja de criopreservación",
    svg: `
      <g ${LINEA}>
        <path d="M10 82 L26 62 L116 62 L100 82 Z" fill="#a9d6ee"/>
        <path d="M100 82 L116 62 L116 116 L100 136 Z" fill="#3e8fbf"/>
        <rect x="10" y="82" width="90" height="54" rx="2" fill="#5dade2"/>
        <g stroke="none">
          ${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => {
            const colores = ["#e2483d", "#ffd36e", "#fff", "#8a6cf0", "#3cc4b4", "#ff7aa2"];
            const x = 28 + c * 13.5 - r * 5.2;
            const y = 67 + r * 5.6;
            return `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="2" fill="${colores[(r * 2 + c) % 6]}"/>`;
          }).join("")).join("")}
        </g>
        <rect x="22" y="96" width="44" height="16" rx="2" fill="#fff"/>
        <text x="44" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#17293a" stroke="none">−80 °C</text>
        <g fill="#fff" stroke="none" opacity=".85">
          <circle cx="14" cy="132" r="5"/><circle cx="22" cy="134" r="4"/><circle cx="96" cy="88" r="3"/><circle cx="90" cy="130" r="4"/>
        </g>
      </g>`
  },

  pcr: {
    nombre: "Termociclador",
    svg: `
      <g ${LINEA}>
        <path d="M16 86 L28 56 L104 56 L104 86 Z" fill="#95a5a6"/>
        <path d="M34 64 h62" stroke-width="2" stroke="#6f8283"/>
        <rect x="8" y="84" width="104" height="52" rx="8" fill="#ecf0f1"/>
        <rect x="18" y="96" width="48" height="26" rx="3" fill="#0e2233"/>
        <text x="42" y="113" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#ffb02e" stroke="none">95 °C</text>
        <rect x="74" y="96" width="28" height="9" rx="2" fill="#3cc4b4"/>
        <rect x="74" y="111" width="28" height="9" rx="2" fill="#e2483d"/>
        <text x="60" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#fff" stroke="none">PCR</text>
      </g>`
  },

  frasco: {
    nombre: "Frasco de medio",
    svg: `
      <g ${LINEA}>
        <path d="M30 80 L90 80 L90 124 Q90 136 78 136 L42 136 Q30 136 30 124 Z" fill="#f3c969" stroke="none"/>
        <path d="M46 42 L74 42 L74 56 Q90 60 90 74 L90 124 Q90 136 78 136 L42 136 Q30 136 30 124 L30 74 Q30 60 46 56 Z" fill="${VIDRIO}" fill-opacity=".5"/>
        <path d="M30 80 L90 80 L90 124 Q90 136 78 136 L42 136 Q30 136 30 124 Z" fill="#f3c969" fill-opacity=".8" stroke="none"/>
        <path d="M46 42 L74 42 L74 56 Q90 60 90 74 L90 124 Q90 136 78 136 L42 136 Q30 136 30 124 L30 74 Q30 60 46 56 Z" fill="none"/>
        <rect x="42" y="24" width="36" height="20" rx="3" fill="#2e86de"/>
        <path d="M48 28 v12 M56 28 v12 M64 28 v12 M72 28 v12" stroke="#1b5fa8" stroke-width="2"/>
        <rect x="38" y="92" width="44" height="26" rx="2" fill="#fff"/>
        <text x="60" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#17293a" stroke="none">LB</text>
      </g>`
  }
};

window.ORDEN_OBJETOS = ["matraz", "gradilla", "microscopio", "portatil", "placa", "pipeta", "centrifuga", "crio", "vaso", "pcr", "frasco", "cuaderno"];
