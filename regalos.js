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
//    quedan      (agotar, opcional) cuántas quedan; si no lo pones, la web solo dice
//                "hay X, hasta agotar" sin contar. Con 0 aparece como agotado.
//    contador    (agotar, opcional) URL CSV publicada de Google Sheets con el número
//                de plazas que quedan; si existe, la web la lee sola (ver README)
//    pregunta    (opcional) { texto, opciones: [...], correcta: índice empezando en 0 }
//                Si la pones, hay que acertar para ver el botón del formulario.
//    cierre      (agotar, sorteo, reto) último día para participar, "AAAA-MM-DD"
//    enlace      (todos) web donde usar el código · (resto) enlace al formulario de Tally
//    textoBoton  (opcional) texto del botón que lleva al enlace
//    estado      "abierto" (por defecto) · "agotado" · "resuelto"
//    ganador     (sorteo, reto) texto a mostrar cuando esté resuelto
//    remitente, app ("chat"), aviso, avisoAbierto  (movil) quién escribe, icono de chat
//                y texto de la notificación en la pantalla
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
    remitente: "Instinct",
    app: "chat",
    aviso: "¡Hola! Tengo una invitación para ti.",
    avisoAbierto: "Tu invitación ya está desbloqueada.",
    descripcion: "Instinct es una asistente de inteligencia artificial que vive en tu WhatsApp. Tenemos 250 invitaciones para empezar a usarla, y se reparten por orden de llegada hasta que se acaben. Para pedir la tuya, acierta antes esta pregunta.",
    plazas: 250,
    pregunta: {
      texto: "En 2024, los creadores de una inteligencia artificial ganaron el Premio Nobel de Química. ¿Qué hace esa IA?",
      opciones: [
        "Lee el ADN de una persona y detecta sus enfermedades",
        "Predice la forma 3D de una proteína a partir de su secuencia",
        "Diseña medicamentos nuevos sin necesidad de probarlos",
        "Simula cómo se comunican las neuronas del cerebro"
      ],
      correcta: 1
    },
    enlace: "https://app.instinct.com/invite?t=conbdebiologia&preview=whatsapp",
    textoBoton: "Activar mi invitación",
    estado: "abierto",
    curiosidad: "Se llama AlphaFold y es de Google DeepMind. Sus creadores, Demis Hassabis y John Jumper, compartieron el Nobel con David Baker, premiado por diseñar proteínas por ordenador. AlphaFold ha predicho la estructura de más de 200 millones de proteínas, casi todas las conocidas. Antes, descifrar una sola en el laboratorio podía llevar años."
  }
];
