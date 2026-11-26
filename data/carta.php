<?php
/* CARTA — FUENTE ÚNICA. La portada, la carta, el constructor de pedidos y el servidor leen de aquí.
   Para añadir un plato copia un bloque. Las fotos pixeladas se detectan solas: si existe
   assets/img/pix/<id>.png se usa en el plato (ver tools/pixelar.py). PRECIOS: son de ejemplo, cámbialos. */

function img_pix(string $id): string { return is_file(__DIR__ . "/../assets/img/pix/$id.png") ? "assets/img/pix/$id.png" : ''; }
function op(array $o): array { return $o + ['imagen' => img_pix($o['id']), 'tam' => 12, 'cantidad' => 40, 'ingredientes' => [], 'alergenos' => []]; }
$g = 'assets/img/';

$CARTA = ['croquetas' => array_map(fn($o) => op($o + ['tam' => 30, 'disponible' => true]), [
    ['id' => 'jamon',   'nombre' => 'La Serrana',            'precio' => 1.20, 'alergenos' => ['gluten', 'lácteos', 'huevo'], 'ingredientes' => ['jamón'],  'forma' => 'pastilla', 'color' => '#c98a3b', 'foto' => $g.'croquetas/jamon.png',   'hover' => $g.'interior-jamon.jpg'],
    ['id' => 'boletus', 'nombre' => 'Mr. Boletus',           'precio' => 1.30, 'alergenos' => ['gluten', 'lácteos'],          'ingredientes' => ['boletus'], 'forma' => 'circulo', 'color' => '#b5742a', 'foto' => $g.'croquetas/boletus.png', 'hover' => $g.'interior-boletus.jpg'],
    ['id' => 'gamba',   'nombre' => 'Señora Gamba Caliente', 'precio' => 1.40, 'alergenos' => ['gluten', 'mariscos', 'lácteos'], 'ingredientes' => ['gamba', 'pil pil'], 'forma' => 'pastilla', 'color' => '#dba956', 'foto' => $g.'croquetas/gamba.png', 'hover' => $g.'interior-gamba.jpg'],
    ['id' => 'pollo',   'nombre' => '¿Qué será?',            'precio' => 1.30, 'alergenos' => ['gluten', 'lácteos'],          'forma' => 'circulo', 'color' => '#a8662a', 'foto' => $g.'pollo.jpg',     'hover' => $g.'interior-misterio.png', 'disponible' => false],
    ['id' => 'misterio2', 'nombre' => '¿Qué será?',          'precio' => 1.40, 'alergenos' => ['gluten', 'mariscos', 'lácteos'], 'forma' => 'pastilla', 'color' => '#dba956', 'foto' => $g.'misterio2.jpg', 'hover' => $g.'interior-misterio.png', 'disponible' => false],
    ['id' => 'berenjena', 'nombre' => '¿Qué será?',          'precio' => 1.30, 'alergenos' => ['gluten', 'frutos de cáscara'], 'forma' => 'circulo', 'color' => '#9a6b3a', 'foto' => $g.'berenjena.jpg', 'hover' => $g.'interior-misterio.png', 'disponible' => false],
]),
'bases' => array_map('op', [
    ['id' => 'patatas',  'nombre' => 'Patatas fritas', 'precio' => 3.5, 'forma' => 'palito',    'color' => '#f2c230', 'tam' => 17, 'cantidad' => 120],
    ['id' => 'batata',   'nombre' => 'Batata frita',   'precio' => 4.0, 'forma' => 'palito',    'color' => '#ee7d22', 'tam' => 17, 'cantidad' => 120],
    ['id' => 'nachos',   'nombre' => 'Nachos',         'precio' => 3.5, 'forma' => 'triangulo', 'color' => '#e3a43a', 'tam' => 14, 'cantidad' => 80],
    ['id' => 'ensalada', 'nombre' => 'Ensalada',       'precio' => 3.5, 'forma' => 'hoja',      'color' => '#58b04a', 'tam' => 15, 'cantidad' => 70],
]),
'salsas' => array_map('op', [
    ['id' => 'alioli', 'nombre' => 'Alioli',         'precio' => 0.8, 'alergenos' => ['huevo'],   'forma' => 'circulo', 'color' => '#f6efcf'],
    ['id' => 'tomate', 'nombre' => 'Tomate',         'precio' => 0.8, 'forma' => 'circulo', 'color' => '#d93a2b'],
    ['id' => 'miel',   'nombre' => 'Miel y mostaza', 'precio' => 0.8, 'alergenos' => ['mostaza'], 'forma' => 'circulo', 'color' => '#e3a21a'],
]),
'toppings' => array_map('op', [
    ['id' => 'cebollino', 'nombre' => 'Cebollino cortado', 'precio' => 0.6, 'forma' => 'aro',    'color' => '#3f9e3f', 'tam' => 3.6, 'cantidad' => 22],
    ['id' => 'cebolla',   'nombre' => 'Cebolla frita',     'precio' => 0.6, 'alergenos' => ['gluten'], 'forma' => 'palito', 'color' => '#b97a2e', 'tam' => 6, 'cantidad' => 18],
    ['id' => 'bacon',     'nombre' => 'Bacon',             'precio' => 1.0, 'forma' => 'palito', 'color' => '#a53b2c', 'tam' => 7, 'cantidad' => 16],
])];
