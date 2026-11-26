/* Interacciones generales de la web */
document.documentElement.classList.add("js");

// Los bloques .rev aparecen al hacer scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll(".rev").forEach((el) => io.observe(el));

// Portada: la croqueta del nombre que tocas sigue al ratón por la lista
const prev = document.getElementById("listaImg"), lista = document.querySelector(".lista");
if (prev && lista) {
  lista.addEventListener("mousemove", (e) => { prev.style.left = e.clientX + 24 + "px"; prev.style.top = e.clientY - 110 + "px"; });
  lista.addEventListener("mouseleave", () => (prev.style.opacity = 0));
  lista.querySelectorAll("a").forEach((a) => {
    const ver = () => { prev.src = a.dataset.img; prev.style.opacity = 1; };
    a.addEventListener("mouseenter", ver); a.addEventListener("focus", ver); a.addEventListener("blur", () => (prev.style.opacity = 0));
  });
}

// Portada: los elementos con data-par se mueven un poco con el ratón (profundidad)
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(hover: hover)").matches) {
  const pares = document.querySelectorAll("[data-par]");
  document.addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    pares.forEach((el) => (el.style.translate = `${x * el.dataset.par}px ${y * el.dataset.par}px`));
  });
}
