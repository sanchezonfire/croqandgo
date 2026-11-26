<?php require __DIR__ . '/config.php'; require __DIR__ . '/data/carta.php';
$titulo = 'Pedir'; $pagina = 'pedir'; $cuerpo = 'pedir'; $sin_pie = true;
$extra_css = '<link rel="stylesheet" href="assets/css/constructor.css">';
// El constructor recibe la carta y los datos del negocio desde PHP (una sola fuente de datos)
$extra_js = '<script>const NEGOCIO = ' . json_encode(NEGOCIO, JSON_UNESCAPED_UNICODE) . '; const CARTA = '
          . json_encode($CARTA, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . ';</script>'
          . '<script src="assets/js/datos.js"></script><script src="assets/js/constructor.js"></script>';
require __DIR__ . '/includes/header.php'; ?>
<main class="escena">

    <!-- IZQUIERDA: mesa con las opciones del paso actual (las pinta app.js) -->
    <section class="mesa" aria-label="Opciones">
      <div class="opciones" id="opciones"></div>
    </section>

    <!-- CENTRO: plato donde se va componiendo el pedido -->
    <section class="centro">
      <div class="plato" id="plato" aria-live="polite">
        <div class="tapa" id="tapa"><span id="tapaNombre"></span></div>
      </div>
    </section>

    <!-- DERECHA: ticket con el resumen -->
    <aside class="ticket" aria-label="Resumen del pedido">
      <h2 id="ticketNombre"></h2>
      <p class="sub">Croquetas a domicilio</p>
      <ul id="lineas"></ul>
      <div class="totales" id="totales"></div>
      <div class="codigo" aria-hidden="true"></div>
      <button id="btnPedir" class="boton" disabled>Pedir ahora</button>
    </aside>

    <!-- ABAJO IZQUIERDA: etiqueta del paso -->
    <div class="paso" id="paso">
      <small id="pasoNum"></small>
      <h2 id="pasoTitulo"></h2>
      <p id="pasoAyuda"></p>
      <div class="paso-botones">
        <button id="btnAtras" class="boton secundario">Atrás</button>
        <button id="btnSiguiente" class="boton">Siguiente</button>
      </div>
    </div>

  </main>

  <!-- MODAL DE ENTREGA -->
  <dialog id="modal">
    <form id="formEntrega">
      <h2>¿Dónde lo llevamos?</h2>
      <label>Dirección de entrega
        <input name="direccion" required autocomplete="street-address">
      </label>
      <label>Teléfono
        <input name="telefono" type="tel" required autocomplete="tel">
      </label>
      <label>¿Cuándo?
        <select name="franja" id="franja"></select>
      </label>
      <label>Notas para el repartidor
        <textarea name="notas" rows="2"></textarea>
      </label>
      <div class="modal-botones">
        <button type="button" id="btnCancelar" class="boton secundario">Volver</button>
        <button type="submit" class="boton">Confirmar pedido</button>
      </div>
    </form>
    <div id="confirmacion" hidden>
      <h2>Pedido recibido</h2>
      <p>Te avisaremos cuando salga hacia tu casa.</p>
      <button type="button" id="btnNuevo" class="boton">Hacer otro pedido</button>
    </div>
  </dialog>
<?php require __DIR__ . '/includes/footer.php'; ?>
