// ─────────────────────────────────────────────────────────────
//  REGALOS DE LA POYATA
//  Para publicar uno nuevo: copia un bloque, cámbialo y súbelo.
//  El repo es público: sube cada regalo EL DÍA que lo publiques,
//  nunca antes (se vería en GitHub).
// ─────────────────────────────────────────────────────────────
//
//  Campos:
//    id          texto corto y único, sin espacios (sirve para el enlace directo #r-id)
//    fecha       día de publicación, "AAAA-MM-DD"
//    objeto      matraz · gradilla · microscopio · portatil · placa · pipeta ·
//                centrifuga · crio · vaso · pcr · frasco · cuaderno
//                (si lo omites, se asigna uno automáticamente)
//    tipo        "todos"   → código para todo el mundo
//                "agotar"  → los primeros que rellenen el formulario
//                "sorteo"  → sorteo entre quienes rellenen el formulario
//                "reto"    → pregunta; sorteo entre quienes acierten
//    titulo, de (quién lo regala), descripcion
//    codigo      (todos) el código de descuento
//    caduca      (todos) último día válido, "AAAA-MM-DD"
//    plazas      (agotar) cuántas hay
//    pregunta    (reto) la pregunta
//    cierre      (agotar, sorteo, reto) último día para participar, "AAAA-MM-DD"
//    enlace      (todos) web donde usar el código · (resto) enlace al formulario de Tally
//    estado      "abierto" (por defecto) · "agotado" · "resuelto"
//    ganador     (sorteo, reto) texto a mostrar cuando esté resuelto, p. ej. "@laura_bio"
//    curiosidad  una nota científica corta (opcional)
// ─────────────────────────────────────────────────────────────

window.REGALOS = [
  {
    id: "farmaleaders",
    fecha: "2026-12-02",
    objeto: "matraz",
    tipo: "todos",
    titulo: "Descuento en el curso de FarmaLeaders",
    de: "FarmaLeaders",
    descripcion: "Un descuento para el curso de FarmaLeaders. Cópialo y úsalo al hacer la matrícula.",
    codigo: "CAMBIAME-20",
    caduca: "2027-01-06",
    enlace: "",
    curiosidad: "El matraz Erlenmeyer tiene esa forma para poder agitarlo sin que se derrame: la base ancha mezcla y el cuello estrecho retiene."
  },
  {
    id: "instinct",
    fecha: "2026-12-02",
    objeto: "gradilla",
    tipo: "agotar",
    titulo: "Invitaciones para Instinct",
    de: "Instinct",
    descripcion: "Invitaciones para el próximo evento de Instinct. Rellena el formulario y te la enviamos por email.",
    plazas: 10,
    cierre: "2026-12-20",
    enlace: "",
    estado: "abierto",
    curiosidad: "Un tubo Eppendorf de 1,5 ml cabe en la palma de la mano y puede contener miles de millones de copias de ADN tras una PCR."
  },
  {
    id: "reto-1",
    fecha: "2026-12-02",
    objeto: "microscopio",
    tipo: "reto",
    titulo: "Reto: ¿quién lo sabe?",
    de: "La poyata",
    descripcion: "Responde bien en el formulario y entras en el sorteo del premio.",
    pregunta: "¿Qué orgánulo de nuestras células tiene su propio ADN, heredado solo por vía materna?",
    cierre: "2026-12-15",
    enlace: "",
    estado: "abierto",
    curiosidad: "Los primeros microscopios de Van Leeuwenhoek, en el siglo XVII, tenían una sola lente del tamaño de una lenteja."
  }
];
