<?php require __DIR__ . '/config.php';
$titulo = 'Contacto'; $pagina = 'contacto'; $cuerpo = 'contacto';
require __DIR__ . '/includes/header.php'; ?>
<section class="contacto-section">
    <div class="datos-contacto">
        <h2>¡Ven a vernos!</h2>
        <p><strong>Dirección:</strong> Calle Comedias 24, Málaga, España</p>
        <p><strong>Teléfono:</strong> +34 649716050</p>
        <p><strong>Email:</strong>No disponible de momento.</p>
        <p><strong>Instagram:</strong> <a href="https://instagram.com/croqandg0" target="_blank">@Croqandg0</a></p>
    </div>

    <div class="mapa-container">
        <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3198.315357388796!2d-4.4227916!3d36.722247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72f79435f3d99d%3A0xc3924f7e25091a0c!2sC.%20Comedias%2C%2024%2C%20Distrito%20Centro%2C%2029008%20M%C3%A1laga!5e0!3m2!1ses!2ses!4v1700000000000" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade">
        </iframe>
    </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
