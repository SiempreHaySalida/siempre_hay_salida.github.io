
document.addEventListener("DOMContentLoaded", () => {

  // Detectar si el usuario prefiere reducir las animaciones.
  const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Seleccionar los elementos que tendrán animaciones de entrada.
  const elementos = document.querySelectorAll("[data-reveal]");

  // Animaciones al aparecer los elementos en pantalla.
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

  // Efectos de movimiento en las tarjetas.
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
            fill: "forwards",
            easing: "ease-out"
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
            fill: "forwards",
            easing: "ease-out"
          }
        );

      });

    }

  });

  // Animación al desplegar información adicional.
  const apartados = document.querySelectorAll(".type-details");

  apartados.forEach((apartado) => {

    apartado.addEventListener("toggle", () => {

      if (apartado.open && !reducirMovimiento) {

        const contenido = apartado.querySelector("p");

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

  console.log("Página de Tipos de Adicciones cargada correctamente.");

});
