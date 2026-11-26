<?php if (empty($sin_pie)): ?>
<footer class="site-footer">
    <p class="foot-big">Croq'N Go</p>
    <p><?= e(NEGOCIO['direccion']) ?> · <a href="tel:<?= e(str_replace(' ', '', NEGOCIO['telefono'])) ?>"><?= e(NEGOCIO['telefono']) ?></a> ·
       <a href="https://instagram.com/<?= e(NEGOCIO['instagram']) ?>" target="_blank" rel="noopener">@<?= e(NEGOCIO['instagram']) ?></a></p>
    <p class="foot-small">Ilustraciones realizadas por la artista Gloria Hidalgo Serrano.</p>
</footer>
<?php endif; ?>
<?= $extra_js ?? '' ?>
<script src="assets/js/site.js"></script>
</body>
</html>
