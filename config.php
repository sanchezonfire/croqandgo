<?php
/* CONFIGURACIÓN DEL SITIO — edita aquí */
const DB_DSN  = 'mysql:host=localhost;dbname=croqngo;charset=utf8mb4';
const DB_USER = 'croqngo';
const DB_PASS = 'cambia-esto';

const NEGOCIO = [
    'nombre' => "Croq'N Go", 'moneda' => '€',
    'envio' => 2.5, 'envioGratisDesde' => 25,          // 0 = el envío nunca es gratis
    'franjas' => ['Lo antes posible', '13:00 – 14:00', '14:00 – 15:00', '20:00 – 21:00', '21:00 – 22:00'],
    'telefono' => '+34 649716050', 'direccion' => 'Calle Comedias 24, Málaga',
    'instagram' => 'croqandg0',
];

function e($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
