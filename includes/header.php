<?php /* Variables: $titulo, $pagina (inicio|carta|pedir|contacto), $cuerpo (clase del body), $extra_css */
$nav = ['inicio' => ['index.php', 'Inicio'], 'carta' => ['carta.php', 'Carta'], 'pedir' => ['pedir.php', 'Pedir'], 'contacto' => ['contacto.php', 'Contacto']]; ?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($titulo ?? 'Croquetas a domicilio') ?> · Croq'N Go</title>
    <link rel="icon" type="image/png" href="assets/img/banner.png">
    <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Shrikhand&family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/base.css">
    <link rel="stylesheet" href="assets/css/main.css">
    <?= $extra_css ?? '' ?>
</head>
<body class="<?= e($cuerpo ?? '') ?>">
<header class="site-header">
    <a href="index.php" class="logo-link"><img src="assets/img/logo.png" alt="Croq'N Go" class="main-logo"></a>
    <nav aria-label="Principal">
        <?php foreach ($nav as $k => [$url, $txt]): ?>
            <a href="<?= $url ?>"<?= ($pagina ?? '') === $k ? ' class="activo" aria-current="page"' : '' ?>><?= $txt ?></a>
        <?php endforeach; ?>
    </nav>
    <a class="btn-pide" href="pedir.php">¡Pide ya!</a>
</header>
