
document.addEventListener("DOMContentLoaded", () => {

    // Detectar la preferencia de movimiento del usuario.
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

    // 2. Animaciones al aparecer los elementos.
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

    // 4. Animación de las preguntas frecuentes.
    const preguntas = document.querySelectorAll(".support-details");

    preguntas.forEach((pregunta) => {

        pregunta.addEventListener("toggle", () => {

            if (reducirMovimiento || !pregunta.open) return;

            const respuesta = pregunta.querySelector("p");

            if (respuesta) {
                respuesta.animate(
                    [
                        { opacity: 0, transform: "translateY(-8px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    {
                        duration: 300,
                        easing: "ease-out"
                    }
                );
            }

        });

    });

    // 5. Efecto al hacer clic en elementos interactivos.
    document.addEventListener("click", (evento) => {

        if (reducirMovimiento) return;

        const elemento = evento.target.closest(
            "a, button, summary"
        );

        if (!elemento) return;

        elemento.animate(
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

    console.log("Animaciones de Busca Apoyo cargadas correctamente.");

});
