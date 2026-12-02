
document.addEventListener("DOMContentLoaded", () => {

    // Detectar si el usuario prefiere reducir las animaciones.
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Seleccionar los elementos que aparecerán al desplazarse.
    const elementos = document.querySelectorAll("[data-reveal]");

    // Animaciones de entrada al aparecer en pantalla.
    if ("IntersectionObserver" in window && !reducirMovimiento) {

        const observador = new IntersectionObserver((entradas, observer) => {

            entradas.forEach((entrada) => {

                if (entrada.isIntersecting) {

                    entrada.target.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(25px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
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
            threshold: 0.15
        });

        elementos.forEach((elemento) => {
            observador.observe(elemento);
        });

    }

    // Efectos suaves al pasar el cursor por las tarjetas.
    const tarjetas = document.querySelectorAll("[data-card]");

    tarjetas.forEach((tarjeta) => {

        if (!reducirMovimiento) {

            tarjeta.addEventListener("mouseenter", () => {

                tarjeta.animate(
                    [
                        { transform: "translateY(0)" },
                        { transform: "translateY(-6px)" }
                    ],
                    {
                        duration: 200,
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

            });

            tarjeta.addEventListener("mouseleave", () => {

                tarjeta.animate(
                    [
                        { transform: "translateY(-6px)" },
                        { transform: "translateY(0)" }
                    ],
                    {
                        duration: 200,
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

            });

        }

    });

    // Animación de énfasis para los datos estadísticos.
    const estadisticas = document.querySelectorAll(".statistic-card strong");

    if (!reducirMovimiento) {

        estadisticas.forEach((dato) => {

            dato.animate(
                [
                    {
                        opacity: 0.5,
                        transform: "scale(0.96)"
                    },
                    {
                        opacity: 1,
                        transform: "scale(1)"
                    }
                ],
                {
                    duration: 700,
                    easing: "ease-out"
                }
            );

        });

    }

    console.log("Página de Consecuencias cargada correctamente.");

});
