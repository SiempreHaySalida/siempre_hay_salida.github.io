
document.addEventListener("DOMContentLoaded", () => {

    // Detectar si el usuario prefiere reducir las animaciones.
    const reducirMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Animación al entrar a la página.
    const contenidoPrincipal = document.querySelector(".page-content");

    if (contenidoPrincipal && !reducirMovimiento) {
        contenidoPrincipal.animate(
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
                duration: 800,
                easing: "ease-out"
            }
        );
    }

    // 2. Animación de aparición al desplazarse por la página.
    const elementosRevelar = document.querySelectorAll("[data-reveal]");

    if (!reducirMovimiento && "IntersectionObserver" in window) {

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
            threshold: 0.12
        });

        elementosRevelar.forEach((elemento) => {
            observador.observe(elemento);
        });

    }

    // 3. Efecto al pasar el cursor sobre las tarjetas.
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

    // 4. Animación al abrir o cerrar los apartados desplegables.
    const apartados = document.querySelectorAll(".prevention-details");

    apartados.forEach((apartado) => {

        apartado.addEventListener("toggle", () => {

            if (reducirMovimiento || !apartado.open) return;

            const contenido = apartado.querySelector("p, ul, ol");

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

        });

    });

    // 5. Actualizar el progreso de las actividades de prevención.
    const casillas = document.querySelectorAll(".plan-checkbox");
    const textoProgreso = document.querySelector("#plan-progress-text");
    const barraProgreso = document.querySelector("#plan-progress-bar");
    const rellenoProgreso = document.querySelector("#plan-progress-fill");

    function actualizarProgreso() {

        const total = casillas.length;

        if (total === 0) return;

        const completadas = document.querySelectorAll(
            ".plan-checkbox:checked"
        ).length;

        const porcentaje = (completadas / total) * 100;

        if (textoProgreso) {
            textoProgreso.textContent =
                `${completadas} de ${total} actividades completadas`;
        }

        if (barraProgreso) {
            barraProgreso.setAttribute(
                "aria-valuenow",
                porcentaje
            );
        }

        if (rellenoProgreso) {

            if (reducirMovimiento) {
                rellenoProgreso.style.width = `${porcentaje}%`;
            } else {
                rellenoProgreso.animate(
                    [
                        { width: rellenoProgreso.style.width || "0%" },
                        { width: `${porcentaje}%` }
                    ],
                    {
                        duration: 450,
                        fill: "forwards",
                        easing: "ease-out"
                    }
                );
            }

        }

    }

    casillas.forEach((casilla) => {
        casilla.addEventListener("change", actualizarProgreso);
    });

    actualizarProgreso();

    // 6. Efecto al hacer clic en botones, enlaces y elementos interactivos.
    document.addEventListener("click", (evento) => {

        if (reducirMovimiento) return;

        const elemento = evento.target.closest(
            "a, button, summary, .plan-item"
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

    console.log("Animaciones de Prevención cargadas correctamente.");

});
