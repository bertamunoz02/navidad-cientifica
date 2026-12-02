(() => {
  const POR_FILA = 6;
  const FILAS_MINIMAS = 2;
  const CLAVE = "poyata-navidad-abiertos";

  const TIPOS = {
    todos:  { etiqueta: "Para todos",   banda: "banda-todos" },
    agotar: { etiqueta: "Hasta agotar", banda: "banda-agotar" },
    sorteo: { etiqueta: "Sorteo",       banda: "banda-sorteo" },
    reto:   { etiqueta: "Reto",         banda: "banda-reto" }
  };

  const LAZO = `<svg class="lazo" viewBox="0 0 70 50" aria-hidden="true"><g stroke="#17293a" stroke-width="2" stroke-linejoin="round"><path d="M35 22 C20 4 4 8 8 22 C10 32 26 30 35 22Z" fill="#e2483d"/><path d="M35 22 C50 4 66 8 62 22 C60 32 44 30 35 22Z" fill="#e2483d"/><path d="M33 24 L22 46 L29 42 L32 48 L35 26Z M37 24 L48 46 L41 42 L38 48 L35 26Z" fill="#c0362d"/><circle cx="35" cy="23" r="5" fill="#ff6b5e"/></g></svg>`;

  // ── utilidades ──────────────────────────────
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hoy = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  })();
  const fechaBonita = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-ES", { day: "numeric", month: "long" });
  };
  const leerAbiertos = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE) || "[]")); } catch { return new Set(); } };
  const guardarAbiertos = (s) => { try { localStorage.setItem(CLAVE, JSON.stringify([...s])); } catch { /* sin almacenamiento */ } };
  const aviso = (texto) => {
    const el = $("#aviso");
    el.textContent = texto;
    el.classList.add("visible");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(() => el.classList.remove("visible"), 2200);
  };

  // ── datos ───────────────────────────────────
  const regalos = (window.REGALOS || [])
    .filter(r => r && r.id && (!r.fecha || r.fecha <= hoy))
    .map((r, i) => ({ ...r, _orden: i }))
    .sort((a, b) => (a.fecha || "").localeCompare(b.fecha || "") || a._orden - b._orden)
    .map((r, i) => ({
      ...r,
      numero: i + 1,
      tipo: TIPOS[r.tipo] ? r.tipo : "todos",
      objeto: window.OBJETOS[r.objeto] ? r.objeto : window.ORDEN_OBJETOS[i % window.ORDEN_OBJETOS.length]
    }));

  const abiertos = leerAbiertos();

  function estadoDe(r) {
    const cerrado = r.cierre && r.cierre < hoy;
    if (r.tipo === "todos") {
      if (r.caduca && r.caduca < hoy) return { clave: "caducado", texto: "Caducado", fin: true };
      return { clave: "abierto", fin: false };
    }
    if (r.tipo === "agotar") {
      if (r.estado === "agotado") return { clave: "agotado", texto: "Agotado", fin: true };
      if (cerrado) return { clave: "cerrado", texto: "Cerrado", fin: true };
      return { clave: "abierto", fin: false };
    }
    if (r.estado === "resuelto") return { clave: "resuelto", texto: "Resuelto", fin: true };
    if (cerrado) return { clave: "cerrado", texto: "Cerrado", fin: true };
    return { clave: "abierto", fin: false };
  }

  // ── escena ──────────────────────────────────
  function pintarLuces() {
    const g = $("#bombillas");
    const colores = ["#ffd36e", "#e2483d", "#7ef0a0", "#6cc6ff", "#ff9ad0"];
    let html = "", n = 0;
    for (let s = 0; s < 4; s++) {
      const x0 = s * 250, y0 = s === 0 ? 6 : 8, y2 = s === 3 ? 6 : 8;
      for (let k = 1; k <= 6; k++) {
        const t = k / 7;
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + 125) + t * t * (x0 + 250);
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * 50 + t * t * y2;
        const c = colores[n % colores.length];
        html += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          <rect x="-2.5" y="-1" width="5" height="5" rx="1" fill="#0c1c26"/>
          <ellipse class="bombilla" cx="0" cy="9" rx="4" ry="6" fill="${c}" style="animation-delay:${(-(n * 0.37) % 2.4).toFixed(2)}s;filter:drop-shadow(0 0 5px ${c})"/>
        </g>`;
        n++;
      }
    }
    g.innerHTML = html;
  }

  function pintarNieve() {
    const caja = $("#nieve");
    let html = "";
    for (let i = 0; i < 28; i++) {
      const tam = (0.25 + Math.random() * 0.45).toFixed(2);
      html += `<span class="copo" style="left:${(Math.random() * 100).toFixed(1)}%;width:${tam}cqw;height:${tam}cqw;animation-duration:${(5 + Math.random() * 6).toFixed(1)}s;animation-delay:-${(Math.random() * 10).toFixed(1)}s;--deriva:${(Math.random() * 2 - 1).toFixed(2)}cqw"></span>`;
    }
    caja.innerHTML = html;
  }

  const GUIRNALDA = `<svg class="guirnalda" viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 4 Q25 22 50 4 Q75 22 100 4 Q125 22 150 4 Q175 22 200 4 Q225 22 250 4 Q275 22 300 4 Q325 22 350 4 Q375 22 400 4 Q425 22 450 4 Q475 22 500 4 Q525 22 550 4 Q575 22 600 4" fill="none" stroke="#2f8a4f" stroke-width="6" stroke-linecap="round"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${25 + i * 50}" cy="13" r="4" fill="${i % 2 ? "#ffd36e" : "#e2483d"}"/>`).join("")}
  </svg>`;

  function pintarPoyata() {
    const filas = Math.max(FILAS_MINIMAS, Math.ceil(regalos.length / POR_FILA));
    const cont = $("#filas");
    let html = "";
    // la última fila es la poyata; se rellena primero, y luego los estantes de abajo arriba
    for (let f = 0; f < filas; f++) {
      const desdeAbajo = filas - 1 - f;
      const esPoyata = desdeAbajo === 0;
      let huecos = "";
      for (let c = 0; c < POR_FILA; c++) {
        const r = regalos[desdeAbajo * POR_FILA + c];
        huecos += r ? objetoHTML(r) : `<div class="hueco"></div>`;
      }
      html += `<div class="fila ${esPoyata ? "es-poyata" : "es-estante"}">
        <div class="fila-objetos">${huecos}</div>
        <div class="tabla"></div>
        ${f === 0 && !esPoyata ? GUIRNALDA : ""}
      </div>`;
    }
    cont.innerHTML = html;

    let retraso = 0;
    cont.querySelectorAll(".objeto").forEach(btn => {
      if (!abiertos.has(btn.dataset.id)) {
        btn.classList.add("llega");
        btn.style.setProperty("--retraso", `${retraso}s`);
        retraso += 0.12;
      }
      btn.addEventListener("click", () => {
        btn.classList.remove("llega");
        btn.classList.add("agita");
        setTimeout(() => { btn.classList.remove("agita"); abrirRegalo(btn.dataset.id); }, 420);
      });
    });
    pintarContador();
  }

  function objetoHTML(r) {
    const est = estadoDe(r);
    const nuevo = !abiertos.has(r.id);
    return `<button type="button" class="objeto${est.fin ? " terminado" : ""}" data-id="${esc(r.id)}"
        aria-label="${esc(`Regalo ${r.numero}: ${r.titulo}${nuevo ? " (sin abrir)" : ""}`)}">
      <svg class="dibujo" viewBox="0 0 120 140" aria-hidden="true">${window.OBJETOS[r.objeto].svg}</svg>
      ${nuevo ? LAZO + `<span class="etiqueta-nuevo">¡nuevo!</span>` : ""}
      ${!nuevo && est.fin ? `<span class="estado-mini">${esc(est.texto)}</span>` : ""}
    </button>`;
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

  function boton(href, texto, extra = "") {
    if (!href) return `<span class="boton ancho" aria-disabled="true">${texto} · enlace próximamente</span>`;
    return `<a class="boton ancho ${extra}" href="${esc(href)}" target="_blank" rel="noopener">${texto} ↗</a>`;
  }

  function bloqueDe(r, est) {
    const cierre = r.cierre ? `<p class="dato">Puedes participar hasta el <b>${fechaBonita(r.cierre)}</b> (incluido).</p>` : "";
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
        if (est.fin) return `<div class="bloque"><div class="resultado"><span class="sello">${esc(est.texto)}</span> ${est.clave === "agotado" ? "Volaron. ¡Atenta al siguiente!" : "Este regalo ya no admite peticiones."}</div></div>`;
        return `<div class="bloque">
          ${boton(r.enlace, "Pedir el mío")}
          <p class="dato">${r.plazas ? `<b>${r.plazas}</b> disponibles, por orden de llegada.` : "Por orden de llegada hasta agotar."}</p>
          ${cierre}
        </div>`;
      case "sorteo":
      case "reto": {
        const pregunta = r.tipo === "reto" && r.pregunta ? `<p class="pregunta">${esc(r.pregunta)}</p>` : "";
        if (est.clave === "resuelto") return `<div class="bloque">${pregunta}<div class="resultado"><span class="sello">Resuelto</span> ${r.ganador ? `Ganador/a: ${esc(r.ganador)}` : "¡Ya tenemos ganador/a!"}</div></div>`;
        if (est.fin) return `<div class="bloque">${pregunta}<div class="resultado"><span class="sello">Cerrado</span> Sorteo en marcha. El resultado saldrá aquí.</div></div>`;
        return `<div class="bloque">
          ${pregunta}
          ${boton(r.enlace, r.tipo === "reto" ? "Responder" : "Participar")}
          <p class="dato">${r.tipo === "reto" ? "Sorteo entre quienes acierten." : "Ganador al azar entre todas las participaciones."}</p>
          ${cierre}
        </div>`;
      }
    }
    return "";
  }

  function abrirRegalo(id) {
    const r = regalos.find(x => x.id === id);
    if (!r) return;
    const est = estadoDe(r);
    $("#ficha-contenido").innerHTML = `
      <div class="ficha-banda ${TIPOS[r.tipo].banda}">
        <span>${TIPOS[r.tipo].etiqueta}</span>
        <button class="cerrar" type="button" aria-label="Cerrar">✕</button>
      </div>
      <div class="ficha-cuerpo">
        <div class="ficha-cabeza">
          <svg viewBox="0 0 120 140" aria-hidden="true">${window.OBJETOS[r.objeto].svg}</svg>
          <div>
            <p class="meta">MUESTRA ${String(r.numero).padStart(2, "0")}${r.fecha ? ` · ${fechaBonita(r.fecha)}` : ""}</p>
            <h2 id="ficha-titulo">${esc(r.titulo)}</h2>
            ${r.de ? `<p class="de">Lo regala: <b>${esc(r.de)}</b></p>` : ""}
          </div>
        </div>
        ${r.descripcion ? `<p class="descripcion">${esc(r.descripcion)}</p>` : ""}
        ${bloqueDe(r, est)}
        ${r.curiosidad ? `<div class="nota"><b>Nota de laboratorio</b>${esc(r.curiosidad)}</div>` : ""}
        <div class="ficha-pie">
          <button type="button" class="boton secundario" data-compartir="${esc(r.id)}">Compartir</button>
          <button type="button" class="enlace-boton" data-cerrar>Volver a la poyata</button>
        </div>
      </div>`;
    dlg.showModal();
    history.replaceState(null, "", `#r-${r.id}`);

    if (!abiertos.has(r.id)) {
      abiertos.add(r.id);
      guardarAbiertos(abiertos);
      const btn = document.querySelector(`.objeto[data-id="${CSS.escape(r.id)}"]`);
      if (btn) btn.outerHTML = objetoHTML(r);
      reenganchar(r.id);
      pintarContador();
    }
  }

  function reenganchar(id) {
    const btn = document.querySelector(`.objeto[data-id="${CSS.escape(id)}"]`);
    if (!btn) return;
    btn.addEventListener("click", () => {
      btn.classList.add("agita");
      setTimeout(() => { btn.classList.remove("agita"); abrirRegalo(id); }, 420);
    });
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

  // ── eventos generales ───────────────────────
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-copiar],[data-compartir],[data-cerrar],.cerrar,[data-abrir]");
    if (!t) return;
    if (t.matches("[data-copiar]")) {
      aviso(await copiar(t.dataset.copiar) ? "Código copiado" : "No se pudo copiar: selecciónalo a mano");
    } else if (t.matches("[data-compartir]")) {
      const r = regalos.find(x => x.id === t.dataset.compartir);
      const url = `${location.origin}${location.pathname}#r-${r.id}`;
      if (navigator.share) {
        try { await navigator.share({ title: "La poyata de Navidad", text: `Regalo en la poyata: ${r.titulo}`, url }); } catch { /* cancelado */ }
      } else {
        aviso(await copiar(url) ? "Enlace copiado" : url);
      }
    } else if (t.matches("[data-abrir]")) {
      document.getElementById(t.dataset.abrir).showModal();
    } else {
      t.closest("dialog").close();
    }
  });

  document.querySelectorAll("dialog").forEach(d => {
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  });
  dlg.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

  // ── arranque ────────────────────────────────
  pintarLuces();
  pintarNieve();
  pintarPoyata();

  const m = location.hash.match(/^#r-(.+)$/);
  if (m) {
    const id = decodeURIComponent(m[1]);
    if (regalos.some(r => r.id === id)) setTimeout(() => abrirRegalo(id), 500);
  }
})();
