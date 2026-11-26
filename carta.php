<?php require __DIR__ . '/config.php'; require __DIR__ . '/data/carta.php';
$titulo = 'Carta'; $pagina = 'carta'; $cuerpo = 'carta';
require __DIR__ . '/includes/header.php'; ?>
<section class="pagina-titulo"><h1>La carta</h1><p>Toca una croqueta para pedirla en el plato.</p></section>
<div class="menu-container">
    <?php foreach ($CARTA['croquetas'] as $c): ?>
        <article class="croqueta-card rev" id="<?= e($c['id']) ?>">
            <div class="img-container">
                <img src="<?= e($c['foto']) ?>" class="img-default" alt="<?= e($c['nombre']) ?>" loading="lazy">
                <img src="<?= e($c['hover']) ?>" class="img-hover" alt="Interior de <?= e($c['nombre']) ?>" loading="lazy">
                <?php if ($c['disponible']): ?>
                    <a class="buy-btn" href="pedir.php?c=<?= e($c['id']) ?>" aria-label="Pedir <?= e($c['nombre']) ?>"><i class="fas fa-cart-plus"></i></a>
                <?php else: ?><span class="pronto">Muy pronto</span><?php endif; ?>
            </div>
            <div class="info-plato">
                <h3><?= e($c['nombre']) ?></h3>
                <p class="precio"><?= number_format($c['precio'], 2, ',', '') ?> € / ud.</p>
                <div class="alergenos"><p>⚠️ Alérgenos: <?= e(ucfirst(implode(', ', $c['alergenos']))) ?>.</p></div>
            </div>
        </article>
    <?php endforeach; ?>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
