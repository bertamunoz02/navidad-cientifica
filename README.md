# La poyata de Navidad

Regalos sorpresa de ciencia hasta Reyes. Cada vez que publicas un regalo, aparece un objeto nuevo en la poyata del laboratorio. Primero se llena la poyata y después los estantes. Es una web estática, sin backend: solo HTML, CSS y JS.

## Publicar un regalo

1. Abre `regalos.js`.
2. Copia uno de los bloques y cambia los datos. Todos los campos están explicados al principio del archivo.
3. Pon `fecha` con el día de hoy, haz commit y sube los cambios. En un minuto o dos aparece en la web.

> **El repo es público.** Sube cada regalo el mismo día que lo publiques, nunca antes: los regalos con fecha futura no se ven en la web, pero sí en GitHub. En los retos, procura que ni el `id` ni la curiosidad den pistas de la respuesta.

## Las cuatro dinámicas

| `tipo` | Cómo funciona | Qué necesitas |
|---|---|---|
| `todos` | El código está dentro, a la vista de todo el mundo. | `codigo`, `caduca` |
| `agotar` | Primeros en rellenar el formulario. | Formulario de Tally con límite de respuestas = `plazas` |
| `sorteo` | Sorteo entre quienes rellenen el formulario. | Formulario de Tally y `cierre` |
| `reto` | Pregunta de biología. Se sortea entre quienes acierten. | Formulario de Tally con la pregunta, `pregunta` y `cierre` |

### Formularios (Tally)

- Crea un formulario por regalo. Pide como mínimo nombre y email; en los retos, añade también la respuesta.
- Añade una casilla **opcional** del tipo "Quiero recibir novedades" si quieres usar los emails para tu newsletter.
- Para **hasta agotar**: en *Settings → Close form* activa *Limit number of submissions* y pon el número de plazas.
- Para **sorteos y retos**: en *Settings → Close form* activa *Close on a date* con la misma fecha que `cierre`.
- Pega la URL pública del formulario en `enlace`. Mientras esté vacío, el botón aparecerá como "enlace próximamente".

### Pregunta para desbloquear

Si un regalo tiene `pregunta: { texto, opciones, correcta }`, el botón del formulario solo aparece al acertar. La `curiosidad` se muestra entonces como explicación, así que puede hablar de la respuesta. Es un filtro para jugar, no una barrera de seguridad: el enlace al formulario está en este repo público.

### Contador de "quedan X"

- **Manual:** actualiza `quedan` en `regalos.js` cuando quieras. Con `quedan: 0` aparece como agotado.
- **Automático (opcional):** conecta el formulario de Tally a Google Sheets (*Integrations → Google Sheets*). En esa hoja, añade una pestaña `Contador` con una sola celda, `=MAX(0; 250 - CONTARA(Respuestas!A2:A))` (ajusta el nombre de la pestaña de respuestas). Publica **solo esa pestaña** en *Archivo → Compartir → Publicar en la web → CSV* y pega la URL en `contador`. Las respuestas no se publican.

### Cuando termine un regalo

- Plazas agotadas: `estado: "agotado"`
- Sorteo o reto resuelto: `estado: "resuelto"` y `ganador: "@usuario"` (o solo el nombre de pila)

Los sorteos y retos se marcan solos como "Cerrado" al pasar la fecha de `cierre`, y los códigos como "Caducado" al pasar `caduca`.

## Objetos disponibles

`matraz` · `gradilla` · `microscopio` · `portatil` · `placa` · `pipeta` · `centrifuga` · `crio` · `vaso` · `pcr` · `frasco` · `cuaderno`

Si no pones `objeto`, se asigna uno automáticamente. Los dibujos están en `objetos.js`.

## Publicarla con GitHub Pages

*Settings → Pages → Source: Deploy from a branch → `main` / `(root)`*. Quedará en `https://bertamunoz02.github.io/navidad-cientifica/`.

## Otros detalles

- Cada regalo tiene enlace directo: `…/navidad-cientifica/#r-ID`, útil para compartirlo en redes.
- El navegador de cada visitante recuerda qué regalos ha abierto; los que no ha abierto llevan lazo y etiqueta de "¡nuevo!".
- Las bases están en `index.html` (diálogo "Protocolo"). Revísalas y ajústalas a cada premio.
