// ─────────────────────────────────────────────────────────────
//  REGALOS DE LA POYATA
//  Para publicar uno nuevo: añade un bloque, ponle la fecha de hoy y súbelo.
//  El repo es público: sube cada regalo EL DÍA que lo publiques,
//  nunca antes (se vería en GitHub).
// ─────────────────────────────────────────────────────────────
//
//  Campos:
//    id          texto corto y único, sin espacios (enlace directo: #r-id).
//                En regalos con pregunta, que el id no dé pistas.
//    fecha       día de publicación, "AAAA-MM-DD"
//    objeto      movil · matraz · gradilla · microscopio · portatil · placa · pipeta ·
//                centrifuga · crio · vaso · pcr · frasco · cuaderno
//    tipo        "todos"   → código para todo el mundo
//                "agotar"  → los primeros que rellenen el formulario
//                "sorteo"  → sorteo entre quienes rellenen el formulario
//                "reto"    → sorteo entre quienes acierten
//    titulo, de (quién lo regala), descripcion
//    codigo      (todos) el código de descuento
//    caduca      (todos) último día válido, "AAAA-MM-DD"
//    plazas      (agotar) cuántas hay en total
//    quedan      (agotar) cuántas quedan; actualízalo cuando quieras
//    contador    (agotar, opcional) URL CSV publicada de Google Sheets con el número
//                de plazas que quedan; si existe, la web la lee sola (ver README)
//    pregunta    (opcional) { texto, opciones: [...], correcta: índice empezando en 0 }
//                Si la pones, hay que acertar para ver el botón del formulario.
//    cierre      (agotar, sorteo, reto) último día para participar, "AAAA-MM-DD"
//    enlace      (todos) web donde usar el código · (resto) enlace al formulario de Tally
//    estado      "abierto" (por defecto) · "agotado" · "resuelto"
//    ganador     (sorteo, reto) texto a mostrar cuando esté resuelto
//    curiosidad  nota científica relacionada con el regalo y la pregunta.
//                Si hay pregunta, se muestra al acertar (sirve de explicación).
// ─────────────────────────────────────────────────────────────

window.REGALOS = [
  {
    id: "instinct",
    fecha: "2026-12-02",
    objeto: "movil",
    tipo: "agotar",
    titulo: "250 invitaciones para Instinct",
    de: "Instinct",
    descripcion: "Te ha llegado una invitación para Instinct. Hay 250 y se reparten por orden de llegada hasta que se acaben. Para pedir la tuya, antes tienes que acertar la pregunta.",
    plazas: 250,
    quedan: 250,
    contador: "",
    pregunta: {
      texto: "En 2024, el Premio Nobel de Química reconoció a una inteligencia artificial capaz de…",
      opciones: [
        "Secuenciar un genoma humano completo en minutos",
        "Predecir la forma 3D de una proteína a partir de su secuencia",
        "Leer en tiempo real la actividad de miles de neuronas",
        "Diseñar antibióticos nuevos sin pasar por el laboratorio"
      ],
      correcta: 1
    },
    enlace: "",
    estado: "abierto",
    curiosidad: "Es AlphaFold, de Google DeepMind. Demis Hassabis y John Jumper compartieron medio Nobel por ella (la otra mitad fue para David Baker, por diseñar proteínas por ordenador). AlphaFold ha predicho la estructura de más de 200 millones de proteínas, casi todas las conocidas. Antes, resolver una sola en el laboratorio podía llevar años."
  }
];
