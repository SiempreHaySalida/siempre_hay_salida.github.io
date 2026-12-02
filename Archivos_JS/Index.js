
/* =====================================================
   SIEMPRE HAY SALIDA
   JAVASCRIPT - PÁGINA DE INICIO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Detectar si el usuario prefiere reducir movimiento
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ==========================================
       1. APARICIÓN PROGRESIVA DE LAS SECCIONES
    ========================================== */

    const secciones = document.querySelectorAll("[data-reveal]");

    if (!reducirMovimiento && "IntersectionObserver" in window) {

        const observador = new IntersectionObserver(
            (entradas, observer) => {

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

            },
            {
                threshold: 0.12
            }
        );

        secciones.forEach((seccion) => {
            observador.observe(seccion);
        });

    }


    /* ==========================================
       2. EFECTO VISUAL DE LOS BOTONES
    ========================================== */

    const botones = document.querySelectorAll(
        ".hero-button, .card-button, .notice-button"
    );

    botones.forEach((boton) => {

        boton.addEventListener("pointerdown", () => {

            if (reducirMovimiento) {
                return;
            }

            boton.animate(
                [
                    {
                        transform: "scale(1)"
                    },
                    {
                        transform: "scale(0.97)"
                    },
                    {
                        transform: "scale(1)"
                    }
                ],
                {
                    duration: 160,
                    easing: "ease-in-out"
                }
            );

        });

    });


    /* ==========================================
       3. MENSAJE DE COMPROBACIÓN
    ========================================== */

    console.log(
        "Siempre Hay Salida: página de inicio cargada correctamente."
    );

});
