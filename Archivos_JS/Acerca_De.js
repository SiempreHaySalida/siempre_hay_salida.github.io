
document.addEventListener("DOMContentLoaded", () => {

    // Detectar si el usuario prefiere reducir las animaciones.
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Animación de entrada de la página.
    const contenido = document.querySelector(".page-content");

    if (contenido && !reducirMovimiento) {
        contenido.animate(
            [
                { opacity: 0, transform: "translateY(25px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            {
                duration: 800,
                easing: "ease-out"
            }
        );
    }

    // 2. Animación de aparición de las secciones.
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
                        {
                            duration: 650,
                            easing: "ease-out",
                            fill: "both"
                        }
                    );

                    observer.unobserve(entrada.target);
                }

            });

        }, {
            threshold: 0.12
        });

        elementos.forEach((elemento) => {
            observador.observe(elemento);
        });

    }

    // 3. Efecto de movimiento en las tarjetas.
    const tarjetas = document.querySelectorAll("[data-card]");

    tarjetas.forEach((tarjeta) => {

        tarjeta.addEventListener("mouseenter", () => {

            if (reducirMovimiento) return;

            tarjeta.animate(
                [
                    { transform: "translateY(0)" },
                    { transform: "translateY(-5px)" }
                ],
                {
                    duration: 180,
                    fill: "forwards",
                    easing: "ease-out"
                }
            );

        });

        tarjeta.addEventListener("mouseleave", () => {

            if (reducirMovimiento) return;

            tarjeta.animate(
                [
                    { transform: "translateY(-5px)" },
                    { transform: "translateY(0)" }
                ],
                {
                    duration: 180,
                    easing: "ease-out"
                }
            );

        });

    });

    // 4. Efecto al hacer clic en enlaces.
    document.addEventListener("click", (evento) => {

        if (reducirMovimiento) return;

        const enlace = evento.target.closest("a");

        if (!enlace) return;

        enlace.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(0.96)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 220,
                easing: "ease-out"
            }
        );

    });

    console.log("Animaciones de Acerca del proyecto cargadas correctamente.");

});
