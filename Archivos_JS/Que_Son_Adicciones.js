
/* ==========================================
   SIEMPRE HAY SALIDA
   Página: ¿Qué son las adicciones?
   JavaScript exclusivo de esta página
   ========================================== */


document.addEventListener("DOMContentLoaded", function () {


    // ==========================================
    // 1. CONFIGURACIÓN GENERAL
    // ==========================================

    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // 2. ANIMACIÓN DE APARICIÓN
    // ==========================================

    const secciones = document.querySelectorAll("[data-reveal]");

    if (!reducirMovimiento && "IntersectionObserver" in window) {

        const observador = new IntersectionObserver(function (entradas, observador) {

            entradas.forEach(function (entrada) {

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
                            duration: 600,
                            easing: "ease-out",
                            fill: "both"
                        }
                    );

                    observador.unobserve(entrada.target);

                }

            });

        }, {
            threshold: 0.12
        });


        secciones.forEach(function (seccion) {
            observador.observe(seccion);
        });

    }


    // ==========================================
    // 3. EFECTO EN LAS TARJETAS
    // ==========================================

    const tarjetas = document.querySelectorAll("[data-card]");

    tarjetas.forEach(function (tarjeta) {

        tarjeta.addEventListener("pointerenter", function () {

            if (reducirMovimiento) {
                return;
            }

            tarjeta.animate(
                [
                    {
                        transform: "translateY(0)"
                    },
                    {
                        transform: "translateY(-6px)"
                    }
                ],
                {
                    duration: 220,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

        });


        tarjeta.addEventListener("pointerleave", function () {

            if (reducirMovimiento) {
                return;
            }

            tarjeta.animate(
                [
                    {
                        transform: "translateY(-6px)"
                    },
                    {
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 220,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );

        });

    });


    // ==========================================
    // 4. PESTAÑAS INTERACTIVAS DE CONCEPTOS
    // ==========================================

    const pestañas = document.querySelectorAll("[data-concept-tab]");

    const paneles = document.querySelectorAll("[data-concept-panel]");


    function activarPestana(pestanaSeleccionada, moverEnfoque = false) {

        pestañas.forEach(function (pestana) {

            const seleccionada = pestana === pestanaSeleccionada;

            pestana.setAttribute(
                "aria-selected",
                seleccionada ? "true" : "false"
            );

            pestana.tabIndex = seleccionada ? 0 : -1;

        });


        paneles.forEach(function (panel) {

            const esPanelActivo =
                panel.id === pestanaSeleccionada.getAttribute("aria-controls");

            panel.hidden = !esPanelActivo;

            if (esPanelActivo && !reducirMovimiento) {

                panel.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(10px)"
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

        });


        if (moverEnfoque) {
            pestanaSeleccionada.focus();
        }

    }


    pestañas.forEach(function (pestana, indice) {

        // Cambiar de concepto al hacer clic
        pestana.addEventListener("click", function () {

            activarPestana(pestana);

        });


        // Permitir cambiar de pestaña con las flechas del teclado
        pestana.addEventListener("keydown", function (evento) {

            let nuevoIndice = indice;

            if (evento.key === "ArrowRight") {

                nuevoIndice = (indice + 1) % pestañas.length;

            } else if (evento.key === "ArrowLeft") {

                nuevoIndice = (indice - 1 + pestañas.length) % pestañas.length;

            } else if (evento.key === "Home") {

                nuevoIndice = 0;

            } else if (evento.key === "End") {

                nuevoIndice = pestañas.length - 1;

            } else {

                return;

            }


            evento.preventDefault();

            activarPestana(pestañas[nuevoIndice], true);

        });

    });


    // ==========================================
    // 5. ANIMACIÓN DEL GLOSARIO
    // ==========================================

    const definiciones = document.querySelectorAll(".glossary details");

    definiciones.forEach(function (definicion) {

        definicion.addEventListener("toggle", function () {

            if (!definicion.open || reducirMovimiento) {
                return;
            }

            const contenido = definicion.querySelector("p");

            if (contenido) {

                contenido.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(-5px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 250,
                        easing: "ease-out"
                    }
                );

            }

        });

    });


    // ==========================================
    // 6. MENSAJE DE CONFIRMACIÓN
    // ==========================================

    console.log(
        "Siempre Hay Salida: página ¿Qué son las adicciones? cargada correctamente."
    );


});