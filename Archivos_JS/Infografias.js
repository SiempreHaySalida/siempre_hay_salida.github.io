
/* =====================================================
   SIEMPRE HAY SALIDA
   GALERÍA DE INFOGRAFÍAS
   ===================================================== */


/* ================= ELEMENTOS ================= */

const infographicButtons = document.querySelectorAll(".infographic-button");

const imageModal = document.getElementById("image-modal");

const modalImage = document.getElementById("modal-image");

const modalClose = document.getElementById("modal-close");

const modalPrevious = document.getElementById("modal-previous");

const modalNext = document.getElementById("modal-next");

const modalCounter = document.getElementById("modal-counter");

const modalTitle = document.getElementById("modal-title");


/* ================= VARIABLES ================= */

let currentImageIndex = 0;

const infographicImages = Array.from(infographicButtons).map(button => {

    return button.querySelector("img");

});


/* ================= ABRIR VISOR ================= */

infographicButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        currentImageIndex = index;

        openModal();

    });

});


/* ================= MOSTRAR IMAGEN ================= */

function showImage(index) {

    // Mantener el índice dentro de las 6 imágenes
    if (index < 0) {

        index = infographicImages.length - 1;

    }

    if (index >= infographicImages.length) {

        index = 0;

    }


    currentImageIndex = index;

    const selectedImage = infographicImages[currentImageIndex];


    // Obtener imagen seleccionada
    modalImage.src = selectedImage.src;

    modalImage.alt = selectedImage.alt;


    // Número de imagen
    modalCounter.textContent =
        `${currentImageIndex + 1} de ${infographicImages.length}`;


    // Título
    modalTitle.textContent =
        `Infografía ${currentImageIndex + 1}`;

}


/* ================= ABRIR MODAL ================= */

function openModal() {

    showImage(currentImageIndex);

    imageModal.classList.add("active");

    imageModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}


/* ================= CERRAR MODAL ================= */

function closeModal() {

    imageModal.classList.remove("active");

    imageModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* ================= IMAGEN ANTERIOR ================= */

modalPrevious.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


/* ================= SIGUIENTE IMAGEN ================= */

modalNext.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});


/* ================= BOTÓN CERRAR ================= */

modalClose.addEventListener("click", closeModal);


/* ================= CLIC FUERA ================= */

imageModal.addEventListener("click", (event) => {

    if (event.target === imageModal) {

        closeModal();

    }

});


/* ================= TECLADO ================= */

document.addEventListener("keydown", (event) => {

    // Solo actuar si el visor está abierto
    if (!imageModal.classList.contains("active")) {

        return;

    }


    // Cerrar con Escape
    if (event.key === "Escape") {

        closeModal();

    }


    // Anterior con flecha izquierda
    if (event.key === "ArrowLeft") {

        showImage(currentImageIndex - 1);

    }


    // Siguiente con flecha derecha
    if (event.key === "ArrowRight") {

        showImage(currentImageIndex + 1);

    }

});
