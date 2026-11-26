<?php require __DIR__ . '/config.php'; require __DIR__ . '/data/carta.php';
$titulo = 'Croquetas a domicilio'; $pagina = 'inicio'; $cuerpo = 'home';
require __DIR__ . '/includes/header.php';
$disp = array_values(array_filter($CARTA['croquetas'], fn($c) => $c['disponible'])); ?>
<section class="hero">
    <div class="hero-txt">
        <p class="kicker">Croquetas artesanales · Málaga</p>
        <h1>Croq<span>'</span>N Go</h1>
        <a class="btn-grande" href="pedir.php">¡Pide ya! <span class="fire">🔥</span></a>
    </div>
    <img id="heroImg" class="hero-img" src="<?= e($disp[0]['foto']) ?>" alt="<?= e($disp[0]['nombre']) ?>" data-par="30">
    <a class="polaroid-h" href="carta.php" data-par="-22"><img src="assets/img/polaroid.png" alt="Croqueta del año"><span>La mejor croqueta '24</span></a>
    <a class="sticker" href="contacto.php" data-par="14">Make croquetas great again</a>
</section>

<div class="marquee" aria-hidden="true"><div><?= str_repeat('<span>Croquetas a domicilio</span><span>✦</span><span>Hechas en Málaga</span><span>✦</span>', 6) ?></div></div>

<section class="lista-sec">
    <img id="listaImg" class="lista-img" alt="">
    <p class="kicker">Aquí tienes la carta</p>
    <ul class="lista">
        <?php foreach ($CARTA['croquetas'] as $c): ?>
            <li class="rev"><a href="carta.php#<?= e($c['id']) ?>" data-img="<?= e($c['foto']) ?>"><?= e($c['nombre']) ?></a></li>
        <?php endforeach; ?>
    </ul>
</section>

<section class="spotify rev">
    <h2>La banda sonora de tu pedido</h2>
    <iframe style="border-radius:12px" src="https://open.spotify.com/embed/playlist/03eSW7JvRzji9o0c8O1QBo?utm_source=generator" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Playlist de Croq'N Go"></iframe>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
