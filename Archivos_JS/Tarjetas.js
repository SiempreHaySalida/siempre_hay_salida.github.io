document.addEventListener("DOMContentLoaded", () => {
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Aparición progresiva de los apartados al entrar en pantalla.
    const elementos = document.querySelectorAll("[data-reveal]");
    if (!reducirMovimiento && "IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas, observer) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.animate(
                        [
                            { opacity: 0, transform: "translateY(25px)" },
                            { opacity: 1, transform: "translateY(0)" }
                        ],
                        { duration: 650, easing: "ease-out", fill: "both" }
                    );
                    observer.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });
        elementos.forEach((elemento) => observador.observe(elemento));
    }

    const tarjetas = document.querySelectorAll(".flashcard");
    const botonesFiltro = document.querySelectorAll(".filter-button");
    const contador = document.getElementById("visible-count");

    // Voltear cada tarjeta al seleccionarla.
    tarjetas.forEach((tarjeta) => {
        const boton = tarjeta.querySelector(".flashcard-inner");
        boton.addEventListener("click", () => {
            const estaVolteada = boton.classList.toggle("is-flipped");
            boton.setAttribute("aria-pressed", String(estaVolteada));
        });
    });

    // Filtrar tarjetas por categoría.
    botonesFiltro.forEach((boton) => {
        boton.addEventListener("click", () => {
            const categoriaSeleccionada = boton.dataset.filter;
            let cantidadVisible = 0;

            botonesFiltro.forEach((otroBoton) => {
                const estaActivo = otroBoton === boton;
                otroBoton.classList.toggle("active", estaActivo);
                otroBoton.setAttribute("aria-pressed", String(estaActivo));
            });

            tarjetas.forEach((tarjeta) => {
                const coincide = categoriaSeleccionada === "todos" || tarjeta.dataset.category === categoriaSeleccionada;
                tarjeta.hidden = !coincide;
                if (coincide) {
                    cantidadVisible++;
                    const cara = tarjeta.querySelector(".flashcard-inner");
                    cara.classList.remove("is-flipped");
                    cara.setAttribute("aria-pressed", "false");
                    // Las tarjetas filtradas vuelven a aparecer con una entrada breve.
                    if (!reducirMovimiento) {
                        tarjeta.animate(
                            [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
                            { duration: 360, easing: "ease-out" }
                        );
                    }
                }
            });
            contador.textContent = cantidadVisible;
        });
    });

    contador.textContent = tarjetas.length;
});
