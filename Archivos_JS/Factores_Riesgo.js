
document.addEventListener("DOMContentLoaded", () => {

    // Detectar la preferencia de movimiento del dispositivo.
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Seleccionar los elementos que aparecerán al desplazarse.
    const elementos = document.querySelectorAll("[data-reveal]");

    // Animar los elementos cuando entren en pantalla.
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

    // Agregar movimiento suave a las tarjetas.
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

    // Animar el contenido de los apartados desplegables.
    const detalles = document.querySelectorAll(".risk-details");

    detalles.forEach((detalle) => {

        detalle.addEventListener("toggle", () => {

            if (detalle.open && !reducirMovimiento) {

                const contenido = detalle.querySelector("p");

                if (contenido) {

                    contenido.animate(
                        [
                            {
                                opacity: 0,
                                transform: "translateY(-8px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 300,
                            easing: "ease-out"
                        }
                    );

                }

            }

        });

    });

    console.log("Página de Factores de Riesgo cargada correctamente.");

});
