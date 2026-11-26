/* =====================================================================
   LÓGICA DEL PEDIDO — para añadir platos edita data/carta.php, no este archivo.
   Los puntos para conectar tu negocio real están marcados >>> PERSONALIZA <<<
   ===================================================================== */
const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toFixed(2).replace(".", ",") + " " + NEGOCIO.moneda;
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

// elegidos[pasoId] = [{ id, modo }]
const estado = { paso: 0, elegidos: {} };
PASOS.forEach((p) => (estado.elegidos[p.id] = []));

const buscar = (id) => PASOS.flatMap((p) => p.opciones).find((o) => o.id === id);
const pasoDeOpcion = (id) => PASOS.find((p) => !p.desde && p.opciones.some((o) => o.id === id));
// El paso de extras reúne opciones de otros pasos (mismas opciones y precios)
PASOS.filter((p) => p.desde).forEach((p) => (p.opciones = p.desde.flatMap((id) => PASOS.find((q) => q.id === id).opciones)));
const enPaso = (p) => estado.elegidos[p.id];
const esFinal = () => estado.paso >= PASOS.length;
const pasosCompletos = () => PASOS.every((p) => enPaso(p).length >= p.min);

// Números "aleatorios" repetibles: el plato se ve igual cada vez que se redibuja
const hash = (t) => [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7);
const aleatorio = (semilla) => { let s = (semilla % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

function crearForma(op) {
  const f = document.createElement("div");
  f.className = "forma f-" + op.forma;
  f.style.setProperty("--c", op.color);
  if (op.imagen) { f.classList.add("con-imagen"); f.style.backgroundImage = `url("${op.imagen}")`;
    f.style.imageRendering = "pixelated"; }
  return f;
}

/* ---------- Mesa: opciones del paso actual ---------- */
function pintarOpciones() {
  const cont = $("opciones");
  cont.innerHTML = "";
  if (esFinal()) return;
  const paso = PASOS[estado.paso];
  cont.classList.toggle("denso", paso.opciones.length > 6);
  paso.opciones.forEach((op) => {
    const modos = pasoDeOpcion(op.id).modos;
    const hay = (m) => enPaso(paso).some((e) => e.id === op.id && (!m || e.modo === m));
    const fila = document.createElement(modos ? "div" : "button");
    fila.className = "opcion" + (!modos && hay() ? " marcada" : "");
    if (!modos) fila.type = "button";
    fila.title = `Ingredientes: ${op.ingredientes.join(", ") || "—"}\nAlérgenos: ${op.alergenos.join(", ") || "ninguno"}`;
    const muestra = document.createElement("span");
    muestra.className = "muestra";
    muestra.appendChild(crearForma(op));
    const col = document.createElement("span");
    col.className = "col";
    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = `${paso.desde ? "+ " : ""}${op.nombre} · ${fmt(op.precio)}`;
    col.appendChild(nombre);
    if (modos) {
      const m = document.createElement("span");
      m.className = "modos";
      modos.forEach((modo) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = MODOS[modo];
        if (hay(modo)) b.className = "marcada";
        b.addEventListener("click", () => elegir(paso, op, modo, muestra));
        m.appendChild(b);
      });
      col.appendChild(m);
    } else fila.addEventListener("click", () => elegir(paso, op, null, muestra));
    fila.append(muestra, col);
    cont.appendChild(fila);
  });
}

/* ---------- Elegir / quitar ---------- */
function elegir(paso, op, modo, origen) {
  const lista = enPaso(paso);
  const i = lista.findIndex((e) => e.id === op.id && e.modo === modo);
  if (i >= 0 && !paso.repetir) { lista.splice(i, 1); return refrescar(); } // tocar otra vez quita
  if (paso.max === 1 && lista.length === 1) lista.length = 0;                // paso de 1 opción: sustituye
  if (lista.length >= paso.max) return;
  lista.push({ id: op.id, modo });
  refrescar(origen.getBoundingClientRect(), { pasoId: paso.id, idx: lista.length - 1 });
  if (lista.length === paso.max && !esFinal()) {
    const n = estado.paso;
    setTimeout(() => estado.paso === n && irA(n + 1), 550);
  }
}
const quitar = (pasoId, idx) => { estado.elegidos[pasoId].splice(idx, 1); refrescar(); };

/* ---------- Plato ---------- */
function poner(op, x, y, rot, z) {
  const el = document.createElement("div");
  el.className = "item";
  Object.assign(el.style, { left: x + "%", top: y + "%", width: (op.tam || 12) + "%", rotate: rot + "deg", zIndex: z });
  el.appendChild(crearForma(op));
  $("plato").insertBefore(el, $("tapa"));
  return el;
}

function lineasSalsa(op, idx) {  // salsa "por encima": líneas onduladas que cubren a medias
  const ns = "http://www.w3.org/2000/svg";
  const s = document.createElementNS(ns, "svg");
  s.setAttribute("viewBox", "0 0 100 100");
  s.setAttribute("class", "item salsa-capa");
  for (let k = 0; k < 5; k++) {
    const y = 28 + k * 11;
    [["rgba(0,0,0,.25)", 3.6], [op.color, 2.4]].forEach(([c, w]) => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", `M16 ${y} Q33 ${y - 9} 50 ${y} T84 ${y}`);
      p.setAttribute("transform", `rotate(${25 + idx * 70} 50 50)`);
      Object.entries({ fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round" }).forEach(([a, v]) => p.setAttribute(a, v));
      s.appendChild(p);
    });
  }
  $("plato").insertBefore(s, $("tapa"));
  return s;
}

function cacharro(op, idx) {     // salsa "en cacharro": cuenco pequeño en el borde del plato
  const a = ((-35 - idx * 55) * Math.PI) / 180;
  const el = document.createElement("div");
  el.className = "item cacharro";
  Object.assign(el.style, { left: 50 + 38 * Math.cos(a) + "%", top: 50 + 38 * Math.sin(a) + "%", zIndex: 6 });
  el.style.setProperty("--c", op.color);
  el.innerHTML = "<i></i>";
  $("plato").insertBefore(el, $("tapa"));
  return el;
}

function pintarPlato(origen, nuevo) {
  const plato = $("plato");
  plato.querySelectorAll(".item").forEach((n) => n.remove());
  let k = 0, s = 0; // contador de piezas sueltas (espiral)
  PASOS.forEach((p) => enPaso(p).forEach((e, idx) => {
    const op = buscar(e.id), tipo = pasoDeOpcion(e.id).tipo;
    const rnd = aleatorio(hash(p.id + e.id + (e.modo || "") + idx));
    let piezas = [];
    if (tipo === "base" || tipo === "topping") {
      const rmax = tipo === "base" ? 45 : 41;
      for (let j = 0; j < (op.cantidad || 40); j++) {
        const a = rnd() * 6.283, r = rmax * Math.sqrt(rnd());
        piezas.push(poner(op, 50 + r * Math.cos(a), 50 + r * Math.sin(a), Math.round(rnd() * 360), tipo === "base" ? 1 : 4));
      }
    } else if (tipo === "salsa") {
      const n = s++;
      piezas = [e.modo === "encima" ? lineasSalsa(op, n) : cacharro(op, n)];
    } else {
      const ang = k * 2.4, r = Math.min(13 * Math.sqrt(k), 27);
      piezas = [poner(op, 50 + r * Math.cos(ang), 50 + r * Math.sin(ang), Math.round((rnd() - 0.5) * 50), 2)];
      k++;
    }
    piezas.forEach((el) => { el.title = `Quitar ${op.nombre}`; el.addEventListener("click", () => quitar(p.id, idx)); });
    if (reducir || !nuevo || nuevo.pasoId !== p.id || nuevo.idx !== idx) return;
    if (tipo === "suelto" && origen) {  // la pieza vuela desde la mesa hasta el plato
      const d = piezas[0].getBoundingClientRect();
      piezas[0].animate([
        { transform: `translate(${origen.left + origen.width / 2 - (d.left + d.width / 2)}px, ${origen.top + origen.height / 2 - (d.top + d.height / 2)}px) scale(.6)` },
        { transform: "translate(0,0) scale(1)" },
      ], { duration: 400, easing: "cubic-bezier(.2,.8,.2,1)" });
    } else piezas.forEach((el, j) => el.animate([{ opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }], { duration: 300, delay: j * 6, fill: "backwards" }));
  }));
}

/* ---------- Ticket ---------- */
function calcular() {
  const mapa = {};
  PASOS.forEach((p) => enPaso(p).forEach((e) => {
    const k = e.id + "|" + (e.modo || "");
    mapa[k] = mapa[k] || { ...e, cant: 0 };
    mapa[k].cant++;
  }));
  const items = Object.values(mapa).map((e) => {
    const op = buscar(e.id);
    return { id: e.id, modo: e.modo || null, nombre: op.nombre + (e.modo ? ` (${MODOS[e.modo].toLowerCase()})` : ""), cant: e.cant, precio: op.precio };
  });
  const subtotal = items.reduce((s, i) => s + i.cant * i.precio, 0);
  const gratis = NEGOCIO.envioGratisDesde > 0 && subtotal >= NEGOCIO.envioGratisDesde;
  const envio = subtotal === 0 || gratis ? 0 : NEGOCIO.envio;
  return { items, subtotal, envio, total: subtotal + envio };
}

function pintarTicket() {
  const c = calcular(), ul = $("lineas");
  ul.innerHTML = c.items.length ? "" : '<li class="vacio">Tu plato está vacío</li>';
  c.items.forEach((i) => {
    const li = document.createElement("li");
    li.innerHTML = "<span></span><span></span>";
    li.children[0].textContent = `${i.cant} × ${i.nombre}`;
    li.children[1].textContent = fmt(i.cant * i.precio);
    ul.appendChild(li);
  });
  $("totales").innerHTML =
    `<div><span>Subtotal</span><span>${fmt(c.subtotal)}</span></div>` +
    `<div><span>Envío</span><span>${c.envio ? fmt(c.envio) : "gratis"}</span></div>` +
    `<div class="total"><span>Total</span><span>${fmt(c.total)}</span></div>`;
  $("btnPedir").disabled = !pasosCompletos() || c.subtotal === 0;
}

/* ---------- Etiqueta del paso y navegación ---------- */
function pintarPaso() {
  const final = esFinal(), p = PASOS[estado.paso];
  $("pasoNum").textContent = final ? "Último paso" : `Paso ${estado.paso + 1} de ${PASOS.length}`;
  $("pasoTitulo").textContent = final ? "Listo para pedir" : p.titulo;
  $("pasoAyuda").textContent = final ? "Revisa el ticket y pulsa «Pedir ahora»." : p.ayuda;
  $("btnAtras").disabled = estado.paso === 0;
  $("btnSiguiente").hidden = final;
  $("btnSiguiente").disabled = !final && enPaso(p).length < p.min;
}

function refrescar(origen, nuevo) { pintarPaso(); pintarOpciones(); pintarPlato(origen, nuevo); pintarTicket(); }

// Transición giratoria: la bandeja gira hacia fuera y entra la siguiente
function irA(n) {
  estado.paso = Math.max(0, Math.min(PASOS.length, n));
  if (reducir) return refrescar();
  pintarPaso(); pintarPlato(); pintarTicket();
  const cont = $("opciones");
  cont.animate([{ transform: "rotate(0)", opacity: 1 }, { transform: "rotate(-80deg)", opacity: 0 }], { duration: 260, easing: "ease-in" })
    .onfinish = () => {
      pintarOpciones();
      cont.animate([{ transform: "rotate(80deg)", opacity: 0 }, { transform: "rotate(0)", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
    };
}

/* ---------- Pedido: tapa giratoria + modal ---------- */
$("btnAtras").addEventListener("click", () => irA(estado.paso - 1));
$("btnSiguiente").addEventListener("click", () => irA(estado.paso + 1));
$("btnPedir").addEventListener("click", () => {
  $("tapa").classList.add("cerrada");
  setTimeout(() => { $("formEntrega").hidden = false; $("confirmacion").hidden = true; $("modal").showModal(); }, 850);
});
$("btnCancelar").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("close", () => { if ($("confirmacion").hidden) $("tapa").classList.remove("cerrada"); });
$("formEntrega").addEventListener("submit", async (e) => {
  e.preventDefault();
  try { await enviarPedido({ ...calcular(), ...Object.fromEntries(new FormData(e.target)) }); }
  catch (err) { return alert(err.message); }
  $("formEntrega").hidden = true;
  $("confirmacion").hidden = false;
});

// El servidor (api/pedido.php) recalcula los precios y guarda el pedido
async function enviarPedido(pedido) {
  const r = await fetch("api/pedido.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(pedido) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.ok) throw new Error(d.error || "No se pudo enviar el pedido. Inténtalo de nuevo.");
}

$("btnNuevo").addEventListener("click", () => {
  PASOS.forEach((p) => (estado.elegidos[p.id] = []));
  $("tapa").classList.remove("cerrada");
  $("formEntrega").reset();
  $("modal").close();
  estado.paso = 0;
  refrescar();
});

$("ticketNombre").textContent = NEGOCIO.nombre;
$("tapaNombre").textContent = NEGOCIO.nombre;
$("franja").innerHTML = NEGOCIO.franjas.map((f) => `<option>${f}</option>`).join("");
// Desde la carta: pedir.php?c=jamon deja esa croqueta ya elegida
const previa = new URLSearchParams(location.search).get("c");
const pc = PASOS.find((p) => p.id === "croquetas");
if (previa && pc.opciones.some((o) => o.id === previa)) enPaso(pc).push({ id: previa, modo: null });
refrescar();
