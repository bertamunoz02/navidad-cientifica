(() => {
  const POR_FILA = 6;
  const FILAS_MINIMAS = 2;
  const ORDEN_HUECOS = [2, 3, 1, 4, 0, 5]; // se rellena desde el centro hacia los lados
  const CLAVE_ABIERTOS = "poyata-navidad-abiertos";
  const CLAVE_ACIERTOS = "poyata-navidad-aciertos";
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TIPOS = {
    todos:  { etiqueta: "Para todos",   banda: "banda-todos" },
    agotar: { etiqueta: "Hasta agotar", banda: "banda-agotar" },
    sorteo: { etiqueta: "Sorteo",       banda: "banda-sorteo" },
    reto:   { etiqueta: "Reto",         banda: "banda-reto" }
  };

  const LAZO = `<svg class="lazo" viewBox="0 0 70 50" aria-hidden="true"><g stroke="#17293a" stroke-width="2" stroke-linejoin="round"><path d="M35 22 C20 4 4 8 8 22 C10 32 26 30 35 22Z" fill="#e2483d"/><path d="M35 22 C50 4 66 8 62 22 C60 32 44 30 35 22Z" fill="#e2483d"/><path d="M33 24 L22 46 L29 42 L32 48 L35 26Z M37 24 L48 46 L41 42 L38 48 L35 26Z" fill="#c0362d"/><circle cx="35" cy="23" r="5" fill="#ff6b5e"/></g></svg>`;

  const ICONO_CHAT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c-4.9 0-8.8 3.4-8.8 7.6 0 2.4 1.3 4.5 3.3 5.9l-.8 3.5 3.7-2.1c.8.2 1.7.3 2.6.3 4.9 0 8.8-3.4 8.8-7.6S16.9 3.5 12 3.5z" fill="#fff"/><circle cx="8" cy="11.1" r="1.3" fill="#1faa52"/><circle cx="12" cy="11.1" r="1.3" fill="#1faa52"/><circle cx="16" cy="11.1" r="1.3" fill="#1faa52"/></svg>`;

  // ── utilidades ──────────────────────────────
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dosDig = (n) => String(n).padStart(2, "0");
  const hoy = (() => { const d = new Date(); return `${d.getFullYear()}-${dosDig(d.getMonth() + 1)}-${dosDig(d.getDate())}`; })();
  const fechaBonita = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-ES", { day: "numeric", month: "long" });
  };
  const leer = (k) => { try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch { return new Set(); } };
  const guardar = (k, s) => { try { localStorage.setItem(k, JSON.stringify([...s])); } catch { /* sin almacenamiento */ } };
  const aviso = (texto) => {
    const el = $("#aviso");
    el.textContent = texto;
    el.classList.add("visible");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(() => el.classList.remove("visible"), 2200);
  };
  const num = (n) => Number(n).toLocaleString("es-ES");

  // ── datos ───────────────────────────────────
  const regalos = (window.REGALOS || [])
    .filter(r => r && r.id && (!r.fecha || r.fecha <= hoy))
    .map((r, i) => ({ ...r, _orden: i }))
    .sort((a, b) => (a.fecha || "").localeCompare(b.fecha || "") || a._orden - b._orden)
    .map((r, i) => ({
      ...r,
      numero: i + 1,
      tipo: TIPOS[r.tipo] ? r.tipo : "todos",
      objeto: window.OBJETOS[r.objeto] ? r.objeto : window.ORDEN_OBJETOS[i % window.ORDEN_OBJETOS.length],
      _quedan: r.estado === "agotado" ? 0 : (r.quedan ?? null)
    }));

  const abiertos = leer(CLAVE_ABIERTOS);
  const aciertos = leer(CLAVE_ACIERTOS);

  function estadoDe(r) {
    const cerrado = r.cierre && r.cierre < hoy;
    if (r.tipo === "todos") {
      if (r.caduca && r.caduca < hoy) return { clave: "caducado", texto: "Caducado", fin: true };
      return { clave: "abierto", fin: false };
    }
    if (r.tipo === "agotar") {
      if (r.estado === "agotado" || r._quedan === 0) return { clave: "agotado", texto: "Agotado", fin: true };
      if (cerrado) return { clave: "cerrado", texto: "Cerrado", fin: true };
      return { clave: "abierto", fin: false };
    }
    if (r.estado === "resuelto") return { clave: "resuelto", texto: "Resuelto", fin: true };
    if (cerrado) return { clave: "cerrado", texto: "Cerrado", fin: true };
    return { clave: "abierto", fin: false };
  }

  // ── ambiente ────────────────────────────────
  function pintarLuces() {
    const colores = ["#ffd36e", "#ff5a4a", "#7ef0a0", "#6cc6ff", "#ff9ad0"];
    let bombillas = "", halos = "", n = 0;
    for (let s = 0; s < 4; s++) {
      const x0 = s * 250, y0 = s === 0 ? 6 : 8, y2 = s === 3 ? 6 : 8;
      for (let k = 1; k <= 6; k++) {
        const t = k / 7;
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + 125) + t * t * (x0 + 250);
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * 50 + t * t * y2;
        const c = colores[n % colores.length];
        const anim = `--dur:${(2.4 + (n * 0.73) % 2.2).toFixed(2)}s;--del:-${((n * 0.91) % 3).toFixed(2)}s`;
        halos += `<circle class="halo-bombilla" cx="${x.toFixed(1)}" cy="${(y + 10).toFixed(1)}" r="13" fill="${c}" opacity=".55" filter="url(#halo)" style="${anim}"/>`;
        bombillas += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          <rect x="-2.6" y="-1" width="5.2" height="5.5" rx="1" fill="#1c2a31"/>
          <ellipse class="bombilla" cx="0" cy="10" rx="4.2" ry="6.2" fill="${c}" style="${anim}"/>
          <ellipse cx="-1.3" cy="8" rx="1.6" ry="2.6" fill="url(#cristal)"/>
        </g>`;
        n++;
      }
    }
    $("#halos").innerHTML = halos;
    $("#bombillas").innerHTML = bombillas;
  }

  function pintarNieve() {
    const capa = (sel, cuantos, min, max, durMin, durMax) => {
      let html = "";
      for (let i = 0; i < cuantos; i++) {
        const tam = (min + Math.random() * (max - min)).toFixed(2);
        html += `<span class="copo" style="left:${(Math.random() * 100).toFixed(1)}%;width:${tam}cqw;height:${tam}cqw;animation-duration:${(durMin + Math.random() * (durMax - durMin)).toFixed(1)}s;animation-delay:-${(Math.random() * 12).toFixed(1)}s;--deriva:${(Math.random() * 2 - 1).toFixed(2)}cqw"></span>`;
      }
      $(sel).innerHTML = html;
    };
    capa("#nieve-lejos", 34, 0.15, 0.3, 8, 13);
    capa("#nieve-cerca", 14, 0.4, 0.7, 4, 7);
  }

  function pintarMotas() {
    let html = "";
    for (let i = 0; i < 16; i++) {
      html += `<span class="mota" style="left:${(12 + Math.random() * 60).toFixed(1)}%;top:${(38 + Math.random() * 30).toFixed(1)}%;animation-duration:${(9 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 15).toFixed(1)}s;--dx:${(Math.random() * 6 - 3).toFixed(1)}cqw;--dy:${(-2 - Math.random() * 5).toFixed(1)}cqw"></span>`;
    }
    $("#motas").innerHTML = html;
  }

  function moverReloj() {
    const d = new Date();
    const s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
    $("#aguja-h").style.transform = `translateX(-50%) rotate(${h * 30}deg)`;
    $("#aguja-m").style.transform = `translateX(-50%) rotate(${m * 6}deg)`;
    $("#aguja-s").style.transform = `translateX(-50%) rotate(${s * 6}deg)`;
    const hora = `${d.getHours()}:${dosDig(d.getMinutes())}`;
    $$(".hora-movil").forEach(el => { if (el.textContent !== hora) el.textContent = hora; });
  }

  const GUIRNALDA = `<svg class="guirnalda" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="hoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fae68"/><stop offset="1" stop-color="#1d6b3c"/></linearGradient>
    <radialGradient id="bola-r" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ff8f84"/><stop offset=".6" stop-color="#e2483d"/><stop offset="1" stop-color="#9c2019"/></radialGradient>
    <radialGradient id="bola-o" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff2c4"/><stop offset=".6" stop-color="#ffd36e"/><stop offset="1" stop-color="#b98a1c"/></radialGradient></defs>
    <path d="M0 4 Q25 22 50 4 Q75 22 100 4 Q125 22 150 4 Q175 22 200 4 Q225 22 250 4 Q275 22 300 4 Q325 22 350 4 Q375 22 400 4 Q425 22 450 4 Q475 22 500 4 Q525 22 550 4 Q575 22 600 4" fill="none" stroke="url(#hoja)" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 2.5"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${25 + i * 50}" cy="14" r="4.4" fill="url(#${i % 2 ? "bola-o" : "bola-r"})"/>`).join("")}
  </svg>`;

  // ── poyata ──────────────────────────────────
  function pintarPoyata() {
    const filas = Math.max(FILAS_MINIMAS, Math.ceil(regalos.length / POR_FILA));
    let html = "";
    for (let f = 0; f < filas; f++) {
      const desdeAbajo = filas - 1 - f;
      const esPoyata = desdeAbajo === 0;
      const huecos = Array(POR_FILA).fill(null);
      for (let k = 0; k < POR_FILA; k++) {
        const r = regalos[desdeAbajo * POR_FILA + k];
        if (r) huecos[ORDEN_HUECOS[k]] = r;
      }
      const piezas = huecos.map(r => r ? objetoHTML(r) : `<div class="hueco"></div>`).join("");
      html += esPoyata
        ? `<div class="fila es-poyata"><div class="fila-objetos">${piezas}</div><div class="encimera"><div class="superficie"></div><div class="canto"></div></div></div>`
        : `<div class="fila es-estante${desdeAbajo === 1 ? " sobre-poyata" : ""}">
            <div class="fila-objetos">${piezas}</div>
            <div class="tabla">${desdeAbajo === 1 ? `<span class="led-tira"></span>` : ""}</div>
            ${desdeAbajo === 1 ? `<div class="cono-luz"></div>` : ""}
            ${f === 0 ? GUIRNALDA : ""}
          </div>`;
    }
    $("#filas").innerHTML = html;

    let retraso = 0;
    $$(".objeto").forEach(btn => {
      prepararObjeto(btn);
      if (!abiertos.has(btn.dataset.id)) {
        const movil = $(".movil", btn);
        if (movil) {
          setTimeout(() => movil.classList.remove("apagado"), reducido ? 0 : 700 + retraso * 1000);
        } else {
          btn.classList.add("llega");
          btn.style.setProperty("--retraso", `${retraso}s`);
        }
        retraso += 0.15;
      }
    });
    pintarContador();
  }

  function textoNotificacion(r) {
    const est = estadoDe(r);
    if (est.clave === "agotado") return `<strong>Invitaciones agotadas.</strong> ¡Gracias por participar!`;
    if (est.fin) return `Este regalo ya ha terminado.`;
    const cuenta = r._quedan != null ? ` Quedan <strong>${num(r._quedan)}</strong>${r.plazas ? ` de ${num(r.plazas)}` : ""}.` : (r.plazas ? ` Hay <strong>${num(r.plazas)}</strong>, hasta agotar.` : "");
    if (r.aviso) return `${esc(aciertos.has(r.id) ? (r.avisoAbierto || r.aviso) : r.aviso)}${cuenta}`;
    if (aciertos.has(r.id)) return `Tu invitación te espera.${cuenta}`;
    return `Tienes una invitación esperando.${cuenta}`;
  }

  function movilHTML(r, nuevo, est) {
    const d = new Date();
    const fecha = d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "short" }).replace(".", "");
    return `<span class="movil${nuevo ? " sin-abrir apagado" : ""}${est.fin ? " terminado" : ""}">
      <span class="movil-halo"></span>
      <span class="movil-sombra"></span>
      <span class="movil-vibra">
        <span class="ondas"><i></i><i></i></span>
        <span class="movil-cuerpo">
          <span class="lateral l1"></span><span class="lateral l2"></span><span class="lateral l3"></span><span class="lateral r1"></span>
          <span class="movil-cristal">
            <span class="pantalla">
              <span class="fondo"></span>
              <span class="isla"></span>
              <span class="fecha-movil">${esc(fecha)}</span>
              <span class="hora-movil">${d.getHours()}:${dosDig(d.getMinutes())}</span>
              <span class="notif">
                <span class="app-icono${r.app === "chat" ? " chat" : ""}">${r.app === "chat" ? ICONO_CHAT : esc((r.de || "?").trim().charAt(0).toUpperCase())}</span>
                <span class="notif-texto">
                  <span class="notif-cabeza"><b>${esc(r.remitente || r.de || "Regalo")}</b><span>ahora</span></span>
                  <p>${textoNotificacion(r)}</p>
                </span>
              </span>
              <span class="barra-inicio"></span>
              <span class="reflejo"></span>
            </span>
          </span>
        </span>
      </span>
      <span class="movil-base"></span>
    </span>`;
  }

  function objetoHTML(r) {
    const est = estadoDe(r);
    const nuevo = !abiertos.has(r.id);
    const def = window.OBJETOS[r.objeto];
    const etiqueta = esc(`Regalo ${r.numero}: ${r.titulo}${nuevo ? " (sin abrir)" : ""}${est.fin ? ` (${est.texto})` : ""}`);
    if (def.html) {
      return `<button type="button" class="objeto es-movil" data-id="${esc(r.id)}" aria-label="${etiqueta}">
        ${movilHTML(r, nuevo, est)}
        ${!nuevo && est.fin ? `<span class="estado-mini">${esc(est.texto)}</span>` : ""}
      </button>`;
    }
    return `<button type="button" class="objeto${est.fin ? " terminado" : ""}" data-id="${esc(r.id)}" aria-label="${etiqueta}">
      <svg class="dibujo" viewBox="0 0 120 140" aria-hidden="true">${def.svg}</svg>
      ${nuevo ? LAZO + `<span class="etiqueta-nuevo">¡nuevo!</span>` : ""}
      ${!nuevo && est.fin ? `<span class="estado-mini">${esc(est.texto)}</span>` : ""}
    </button>`;
  }

  function prepararObjeto(btn) {
    // inclinación 3D siguiendo el puntero
    btn.addEventListener("pointermove", (e) => {
      if (reducido || e.pointerType === "touch") return;
      const r = btn.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      btn.style.setProperty("--ry", `${(px * 22).toFixed(1)}deg`);
      btn.style.setProperty("--rx", `${(-py * 14).toFixed(1)}deg`);
      btn.style.setProperty("--bx", `${(px * 70).toFixed(0)}%`);
    });
    btn.addEventListener("pointerleave", () => {
      ["--ry", "--rx", "--bx"].forEach(p => btn.style.removeProperty(p));
    });
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      btn.classList.remove("llega");
      btn.classList.add("levanta");
      setTimeout(() => abrirRegalo(id), reducido ? 0 : 260);
    });
  }

  function refrescarObjeto(id) {
    const r = regalos.find(x => x.id === id);
    const viejo = document.querySelector(`.objeto[data-id="${CSS.escape(id)}"]`);
    if (!r || !viejo) return;
    const tmp = document.createElement("div");
    tmp.innerHTML = objetoHTML(r);
    const nuevo = tmp.firstElementChild;
    viejo.replaceWith(nuevo);
    prepararObjeto(nuevo);
  }

  function pintarContador() {
    const sinAbrir = regalos.filter(r => !abiertos.has(r.id)).length;
    const el = $("#contador");
    if (!regalos.length) { el.textContent = "La poyata está vacía… de momento."; return; }
    el.innerHTML = `<b>${regalos.length}</b> ${regalos.length === 1 ? "regalo" : "regalos"} en la poyata · ` +
      (sinAbrir ? `<b>${sinAbrir}</b> sin abrir` : "los has abierto todos");
  }

  // ── ficha ───────────────────────────────────
  const dlg = $("#dlg-regalo");
  let origenActual = null;

  function boton(href, texto, extra = "") {
    if (!href) return `<span class="boton ancho" aria-disabled="true">${texto} · enlace próximamente</span>`;
    return `<a class="boton ancho ${extra}" href="${esc(href)}" target="_blank" rel="noopener">${texto} ↗</a>`;
  }

  function existenciasHTML(r, est) {
    if (r.plazas == null) return "";
    if (r._quedan == null && est.clave !== "agotado") {
      return `<div class="bloque existencias" data-quedan="${r.plazas}">
        <span class="cifra">${reducido ? num(r.plazas) : "0"}</span>
        <span class="de-total">invitaciones en total.<br><b>Cuando se acaben, se acabaron.</b></span>
      </div>`;
    }
    const q = est.clave === "agotado" ? 0 : (r._quedan ?? r.plazas);
    const pct = Math.max(0, Math.min(100, (q / r.plazas) * 100));
    return `<div class="bloque existencias" data-quedan="${q}" data-pct="${pct.toFixed(1)}">
      <span class="cifra">${reducido ? num(q) : "0"}</span>
      <span class="de-total">${q === 1 ? "queda" : "quedan"} de <b>${num(r.plazas)}</b></span>
      <span class="tubo" role="img" aria-label="Quedan ${q} de ${r.plazas}"><span class="tubo-liquido"></span></span>
      ${est.clave === "agotado" ? `<span class="resultado" style="grid-column:1/-1;margin-top:10px"><span class="sello">Agotadas</span> Se han repartido todas. ¡Atenta al siguiente regalo!</span>` : ""}
    </div>`;
  }

  function quizHTML(r) {
    const p = r.pregunta;
    const resuelta = aciertos.has(r.id);
    const letras = "ABCDEFG";
    return `<div class="bloque quiz" data-id="${esc(r.id)}">
      <p class="reto-titulo">Para desbloquearlo, responde</p>
      <p class="pregunta">${esc(p.texto)}</p>
      <div class="opciones">
        ${p.opciones.map((o, i) => `<button type="button" class="opcion${resuelta && i === p.correcta ? " bien" : ""}" data-i="${i}"${resuelta ? " disabled" : ""}>
          <span class="letra">${letras[i]}</span><span>${esc(o)}</span></button>`).join("")}
      </div>
      <p class="retro${resuelta ? " bien" : ""}" aria-live="polite">${resuelta ? "¡Correcto! Ya puedes pedir la tuya." : ""}</p>
      <div class="desbloqueo${resuelta ? " abierto" : ""}"><div>${premioHTML(r)}</div></div>
    </div>`;
  }

  function premioHTML(r) {
    const textos = { agotar: "Pedir mi invitación", sorteo: "Participar en el sorteo", reto: "Participar en el sorteo", todos: "Ir a usarlo" };
    const pie = {
      agotar: `<p class="dato">Por orden de llegada, hasta que se acaben.${r.cierre ? ` Como muy tarde, el <b>${fechaBonita(r.cierre)}</b>.` : ""}</p>`,
      sorteo: r.cierre ? `<p class="dato">Puedes participar hasta el <b>${fechaBonita(r.cierre)}</b> (incluido).</p>` : "",
      reto: `<p class="dato">Sorteo entre quienes acierten${r.cierre ? `, hasta el <b>${fechaBonita(r.cierre)}</b> (incluido)` : ""}.</p>`,
      todos: ""
    };
    return `${boton(r.enlace, esc(r.textoBoton || textos[r.tipo]))}${pie[r.tipo]}
      ${r.curiosidad && r.pregunta && typeof r.pregunta === "object" ? `<div class="nota" style="margin:14px 0 0"><b>Nota de laboratorio</b>${esc(r.curiosidad)}</div>` : ""}`;
  }

  function bloqueDe(r, est) {
    const conQuiz = r.pregunta && typeof r.pregunta === "object" && Array.isArray(r.pregunta.opciones);
    switch (r.tipo) {
      case "todos":
        if (est.fin) return `<div class="bloque"><div class="resultado"><span class="sello">Caducado</span> Este código dejó de valer el ${fechaBonita(r.caduca)}.</div></div>`;
        return `<div class="bloque">
          <div class="codigo-fila">
            <span class="codigo">${esc(r.codigo || "—")}</span>
            <button type="button" class="boton" data-copiar="${esc(r.codigo || "")}">Copiar</button>
          </div>
          ${r.caduca ? `<p class="dato">Válido hasta el <b>${fechaBonita(r.caduca)}</b>.</p>` : ""}
          ${r.enlace ? `<p style="margin:12px 0 0">${boton(r.enlace, "Ir a usarlo", "secundario")}</p>` : ""}
        </div>`;
      case "agotar":
        if (est.clave === "agotado") return existenciasHTML(r, est);
        if (est.fin) return `${existenciasHTML(r, est)}<div class="bloque"><div class="resultado"><span class="sello">Cerrado</span> Este regalo ya no admite peticiones.</div></div>`;
        return existenciasHTML(r, est) + (conQuiz ? quizHTML(r) : `<div class="bloque">${premioHTML(r)}</div>`);
      case "sorteo":
      case "reto": {
        const pregunta = typeof r.pregunta === "string" ? `<p class="pregunta">${esc(r.pregunta)}</p>` : "";
        if (est.clave === "resuelto") return `<div class="bloque">${pregunta}<div class="resultado"><span class="sello">Resuelto</span> ${r.ganador ? `Ganador/a: ${esc(r.ganador)}` : "¡Ya tenemos ganador/a!"}</div></div>`;
        if (est.fin) return `<div class="bloque">${pregunta}<div class="resultado"><span class="sello">Cerrado</span> Sorteo en marcha. El resultado saldrá aquí.</div></div>`;
        return conQuiz ? quizHTML(r) : `<div class="bloque">${pregunta}${premioHTML(r)}</div>`;
      }
    }
    return "";
  }

  function abrirRegalo(id) {
    const r = regalos.find(x => x.id === id);
    if (!r) return;
    const est = estadoDe(r);
    const conQuiz = r.pregunta && typeof r.pregunta === "object";
    const etiqueta = TIPOS[r.tipo].etiqueta + (conQuiz ? " · con pregunta" : "");
    // la curiosidad va suelta solo si no se desbloquea con la pregunta
    const notaSuelta = r.curiosidad && (!conQuiz || est.fin);

    $("#ficha-contenido").innerHTML = `
      <div class="ficha-banda ${TIPOS[r.tipo].banda}">
        <span>${etiqueta}</span>
        <button class="cerrar" type="button" aria-label="Cerrar">✕</button>
      </div>
      <div class="ficha-cuerpo">
        <div class="ficha-cabeza">
          <svg viewBox="0 0 120 140" aria-hidden="true">${window.OBJETOS[r.objeto].svg}</svg>
          <div>
            <p class="meta">MUESTRA ${dosDig(r.numero)}${r.fecha ? ` · ${fechaBonita(r.fecha)}` : ""}</p>
            <h2 id="ficha-titulo">${esc(r.titulo)}</h2>
            ${r.de ? `<p class="de">Lo regala: <b>${esc(r.de)}</b></p>` : ""}
          </div>
        </div>
        ${r.descripcion ? `<p class="descripcion">${esc(r.descripcion)}</p>` : ""}
        ${bloqueDe(r, est)}
        ${notaSuelta ? `<div class="nota"><b>Nota de laboratorio</b>${esc(r.curiosidad)}</div>` : ""}
        <div class="ficha-pie">
          <button type="button" class="boton secundario" data-compartir="${esc(r.id)}">Compartir</button>
          <button type="button" class="enlace-boton" data-cerrar>Volver a la poyata</button>
        </div>
      </div>`;

    const btn = document.querySelector(`.objeto[data-id="${CSS.escape(r.id)}"]`);
    origenActual = btn;
    dlg.showModal();
    animarApertura(btn);
    history.replaceState(null, "", `#r-${r.id}`);
    setTimeout(() => animarExistencias(), reducido ? 0 : 450);

    if (!abiertos.has(r.id)) {
      abiertos.add(r.id);
      guardar(CLAVE_ABIERTOS, abiertos);
      setTimeout(() => { refrescarObjeto(r.id); pintarContador(); }, 600);
    } else if (btn) {
      setTimeout(() => btn.classList.remove("levanta"), 600);
    }
  }

  function rectOrigen(btn) {
    if (!btn) return null;
    const el = $(".pantalla", btn) || $("svg", btn) || btn;
    const r = el.getBoundingClientRect();
    return r.width ? r : null;
  }

  function animarApertura(btn) {
    dlg.classList.remove("entrando");
    void dlg.offsetWidth;
    dlg.classList.add("entrando");
    const o = rectOrigen(btn);
    if (reducido || !o || !dlg.animate) return;
    const f = dlg.getBoundingClientRect();
    const dx = (o.left + o.width / 2) - (f.left + f.width / 2);
    const dy = (o.top + o.height / 2) - (f.top + f.height / 2);
    dlg.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${o.width / f.width}, ${o.height / f.height})`, borderRadius: "60px", filter: "brightness(1.8) saturate(1.4)", opacity: .4 },
      { opacity: 1, offset: .35 },
      { transform: "none", borderRadius: "18px", filter: "none", opacity: 1 }
    ], { duration: 720, easing: "cubic-bezier(.2,.9,.12,1)" });
    $("#ficha-contenido").animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 720, easing: "ease-out" });
  }

  function cerrarFicha() {
    if (!dlg.open) return;
    const btn = origenActual && document.querySelector(`.objeto[data-id="${CSS.escape(origenActual.dataset.id)}"]`);
    const o = rectOrigen(btn);
    const fin = () => { dlg.close(); if (btn) btn.classList.remove("levanta"); };
    if (reducido || !o || !dlg.animate) return fin();
    const f = dlg.getBoundingClientRect();
    const dx = (o.left + o.width / 2) - (f.left + f.width / 2);
    const dy = (o.top + o.height / 2) - (f.top + f.height / 2);
    $("#ficha-contenido").animate([{ opacity: 1 }, { opacity: 0, offset: .4 }, { opacity: 0 }], { duration: 480, fill: "forwards" });
    const a = dlg.animate([
      { transform: "none", borderRadius: "18px", opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(${o.width / f.width}, ${o.height / f.height})`, borderRadius: "60px", opacity: 0 }
    ], { duration: 480, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" });
    a.onfinish = () => { fin(); a.cancel(); $("#ficha-contenido").getAnimations().forEach(x => x.cancel()); };
  }

  function animarExistencias() {
    const b = $(".existencias", dlg);
    if (!b) return;
    const q = Number(b.dataset.quedan), pct = b.dataset.pct;
    const liq = $(".tubo-liquido", b);
    if (liq) liq.style.width = `${pct}%`;
    const cifra = $(".cifra", b);
    if (reducido) { cifra.textContent = num(q); return; }
    const t0 = performance.now(), dur = 1300;
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      cifra.textContent = num(Math.round(q * e));
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  function chispas(el) {
    if (reducido) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width * 0.12, cy = r.top + r.height / 2;
    const colores = ["#1f9d6b", "#ffd36e", "#e2483d", "#6a46e0", "#0fb5a6"];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.className = "chispa";
      s.style.left = `${cx}px`; s.style.top = `${cy}px`;
      s.style.background = colores[i % colores.length];
      if (i % 3 === 0) { s.style.borderRadius = "2px"; s.style.width = "6px"; s.style.height = "10px"; }
      dlg.appendChild(s);
      const ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 90;
      s.animate([
        { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist + 40}px)) rotate(${Math.random() * 360}deg) scale(.4)`, opacity: 0 }
      ], { duration: 800 + Math.random() * 500, easing: "cubic-bezier(.1,.7,.3,1)" }).onfinish = () => s.remove();
    }
  }

  function responder(opcion) {
    const quiz = opcion.closest(".quiz");
    const r = regalos.find(x => x.id === quiz.dataset.id);
    const i = Number(opcion.dataset.i);
    const retro = $(".retro", quiz);
    if (i === r.pregunta.correcta) {
      $$(".opcion", quiz).forEach(o => { o.disabled = true; o.classList.remove("mal"); });
      opcion.classList.add("bien");
      retro.className = "retro bien";
      retro.textContent = "¡Correcto! Ya puedes pedir la tuya.";
      chispas(opcion);
      setTimeout(() => $(".desbloqueo", quiz).classList.add("abierto"), reducido ? 0 : 250);
      aciertos.add(r.id);
      guardar(CLAVE_ACIERTOS, aciertos);
      setTimeout(() => refrescarObjeto(r.id), 400);
    } else {
      opcion.classList.remove("mal");
      void opcion.offsetWidth;
      opcion.classList.add("mal");
      retro.className = "retro mal";
      retro.textContent = "Casi. Vuelve a intentarlo.";
    }
  }

  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); return true; }
    catch {
      const t = document.createElement("textarea");
      t.value = texto; document.body.appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch { /* nada */ }
      t.remove(); return ok;
    }
  }

  // ── contadores en vivo (opcional) ───────────
  async function leerContadores() {
    for (const r of regalos.filter(x => x.contador && x.estado !== "agotado")) {
      try {
        const res = await fetch(r.contador, { cache: "no-store" });
        const m = (await res.text()).match(/-?\d+/);
        if (!m) continue;
        r._quedan = Math.max(0, Math.min(r.plazas ?? Infinity, parseInt(m[0], 10)));
        refrescarObjeto(r.id);
      } catch { /* se queda con el valor de regalos.js */ }
    }
  }

  // ── eventos generales ───────────────────────
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-copiar],[data-compartir],[data-cerrar],.cerrar,[data-abrir],.opcion");
    if (!t) return;
    if (t.matches(".opcion")) {
      responder(t);
    } else if (t.matches("[data-copiar]")) {
      aviso(await copiar(t.dataset.copiar) ? "Código copiado" : "No se pudo copiar: selecciónalo a mano");
    } else if (t.matches("[data-compartir]")) {
      const r = regalos.find(x => x.id === t.dataset.compartir);
      const url = `${location.origin}${location.pathname}#r-${r.id}`;
      if (navigator.share) {
        try { await navigator.share({ title: "Regalos científicos", text: `Regalo científico: ${r.titulo}`, url }); return; } catch { /* sigue */ }
      }
      aviso(await copiar(url) ? "Enlace copiado" : url);
    } else if (t.matches("[data-abrir]")) {
      document.getElementById(t.dataset.abrir).showModal();
    } else if (t.closest("#dlg-regalo")) {
      cerrarFicha();
    } else {
      t.closest("dialog").close();
    }
  });

  dlg.addEventListener("cancel", (e) => { e.preventDefault(); cerrarFicha(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) cerrarFicha(); });
  dlg.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
  $("#dlg-protocolo").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

  // ── arranque ────────────────────────────────
  pintarLuces();
  pintarNieve();
  pintarMotas();
  pintarPoyata();
  moverReloj();
  setInterval(moverReloj, 1000);
  leerContadores();

  const m = location.hash.match(/^#r-(.+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (regalos.some(r => r.id === id)) setTimeout(() => abrirRegalo(id), 1400);
  }
})();
