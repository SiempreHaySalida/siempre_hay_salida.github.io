
/* =====================================================
   SIEMPRE HAY SALIDA - SISTEMA DE ENCUESTA
   ===================================================== */


/* 1. CONFIGURACIÓN DE EMAILJS */

const EMAILJS_PUBLIC_KEY = "8JNICryUc3ZBdKV2d";
const EMAILJS_SERVICE_ID = "service_13wemxe";
const EMAILJS_TEMPLATE_ID = "template_nzizgbl";


/* 2. INICIALIZAR EMAILJS */

let emailJSDisponible = false;

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });

    emailJSDisponible = true;
}


/* 3. PREGUNTAS DE LA ENCUESTA */

const preguntas = [

    {
        titulo: "¿Qué entiendes por una adicción?",
        descripcion: "Selecciona la opción que consideres más adecuada.",
        opciones: [
            "A) Un hábito que se puede abandonar fácilmente.",
            "B) Una dependencia que puede afectar la salud y la vida cotidiana.",
            "C) Una actividad que se realiza por diversión.",
            "D) Una decisión que no tiene consecuencias."
        ]
    },

    {
        titulo: "¿Las adicciones únicamente están relacionadas con el consumo de sustancias?",
        descripcion: "Piensa en los diferentes tipos de adicciones.",
        opciones: [
            "A) Sí, solamente con drogas.",
            "B) No, también pueden relacionarse con ciertos comportamientos.",
            "C) Sí, porque las conductas no generan dependencia.",
            "D) Ninguna de las anteriores."
        ]
    },

    {
        titulo: "¿Cuál de los siguientes puede ser un factor de riesgo para desarrollar una adicción?",
        descripcion: "Identifica los factores que pueden influir.",
        opciones: [
            "A) La presión social.",
            "B) La falta de información.",
            "C) Algunas situaciones emocionales difíciles.",
            "D) Todas las anteriores."
        ]
    },

    {
        titulo: "¿Cómo puede influir el entorno social en una persona?",
        descripcion: "Considera la influencia de familiares, amistades y otras personas.",
        opciones: [
            "A) Nunca influye en sus decisiones.",
            "B) Puede generar presión para adoptar conductas perjudiciales.",
            "C) Siempre evita las adicciones.",
            "D) No tiene ninguna relación con las adicciones."
        ]
    },

    {
        titulo: "¿Por qué puede ser difícil reconocer una adicción?",
        descripcion: "Reflexiona sobre las señales y comportamientos.",
        opciones: [
            "A) Porque siempre presenta señales evidentes.",
            "B) Porque algunas personas pueden normalizar sus comportamientos.",
            "C) Porque únicamente afecta a adultos.",
            "D) Porque no tiene consecuencias."
        ]
    },

    {
        titulo: "¿Qué aspectos de la vida pueden verse afectados por una adicción?",
        descripcion: "Piensa en las diferentes áreas de la vida cotidiana.",
        opciones: [
            "A) La salud física y emocional.",
            "B) Las relaciones familiares y sociales.",
            "C) El rendimiento escolar o laboral.",
            "D) Todas las anteriores."
        ]
    },

    {
        titulo: "¿De qué manera puede afectar una adicción al entorno familiar?",
        descripcion: "Considera las relaciones y la convivencia.",
        opciones: [
            "A) Puede generar conflictos y dificultades de comunicación.",
            "B) Siempre fortalece las relaciones.",
            "C) No tiene ningún efecto.",
            "D) Solamente afecta a la persona que la desarrolla."
        ]
    },

    {
        titulo: "¿Qué relación existe entre las emociones y las adicciones?",
        descripcion: "Reflexiona sobre la salud emocional.",
        opciones: [
            "A) Las emociones nunca influyen.",
            "B) Algunas personas pueden recurrir a ciertas conductas para afrontar emociones difíciles.",
            "C) Las emociones son la única causa de las adicciones.",
            "D) No existe ninguna relación."
        ]
    },

    {
        titulo: "¿Cuál es una medida importante para prevenir las adicciones?",
        descripcion: "Identifica acciones que favorecen la prevención.",
        opciones: [
            "A) Evitar hablar del tema.",
            "B) Informarse y desarrollar habilidades para tomar decisiones responsables.",
            "C) Seguir siempre las decisiones de otras personas.",
            "D) Ignorar los factores de riesgo."
        ]
    },

    {
        titulo: "¿Qué sería lo más adecuado al identificar que alguien necesita ayuda?",
        descripcion: "Piensa en cómo ofrecer apoyo de manera respetuosa.",
        opciones: [
            "A) Criticarlo por sus decisiones.",
            "B) Alejarse sin ofrecer orientación.",
            "C) Escucharlo sin juzgar y orientarlo hacia ayuda profesional.",
            "D) Minimizar su situación."
        ]
    },

    {
        titulo: "¿Por qué es importante evitar los prejuicios hacia las personas que enfrentan una adicción?",
        descripcion: "Considera la importancia del respeto y la comprensión.",
        opciones: [
            "A) Porque pueden dificultar que busquen apoyo.",
            "B) Porque las adicciones no son un problema.",
            "C) Porque todas las personas viven la misma situación.",
            "D) Porque no es necesario hablar del tema."
        ]
    },

    {
        titulo: "¿Dónde se puede buscar orientación confiable sobre las adicciones?",
        descripcion: "Identifica fuentes de información y apoyo.",
        opciones: [
            "A) En profesionales de la salud.",
            "B) En instituciones especializadas.",
            "C) En fuentes oficiales de información.",
            "D) Todas las anteriores."
        ]
    },

    {
        titulo: "Después de conocer más sobre las adicciones, ¿cuál consideras que es el aprendizaje más importante?",
        descripcion: "Selecciona la reflexión con la que estés más de acuerdo.",
        opciones: [
            "A) Las adicciones solamente afectan a determinadas personas.",
            "B) La prevención, la información y el apoyo pueden marcar una diferencia.",
            "C) Las personas con adicciones no pueden recibir ayuda.",
            "D) Es mejor evitar hablar sobre las adicciones."
        ]
    }

];


/* 4. ELEMENTOS HTML */

const surveyIntroduction = document.getElementById("survey-introduction");
const surveyForm = document.getElementById("survey-form");
const questionContent = document.getElementById("question-content");

const startButton = document.getElementById("start-button");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const submitButton = document.getElementById("submit-button");
const restartButton = document.getElementById("restart-button");

const questionCounter = document.getElementById("question-counter");
const progressPercentage = document.getElementById("progress-percentage");
const progressBar = document.getElementById("progress-bar");

const validationMessage = document.getElementById("validation-message");
const surveyCompletion = document.getElementById("survey-completion");
const completionMessage = document.getElementById("completion-message");


/* 5. ESTADO DE LA ENCUESTA */

let preguntaActual = 0;

let respuestas = new Array(preguntas.length).fill(null);

let envioCompletado = false;
let enviando = false;


/* 6. COMENZAR ENCUESTA */

startButton.addEventListener("click", function () {

    surveyIntroduction.hidden = true;
    surveyForm.hidden = false;

    mostrarPregunta();

});


/* 7. MOSTRAR PREGUNTA ACTUAL */

function mostrarPregunta() {

    const pregunta = preguntas[preguntaActual];

    const numeroPregunta = preguntaActual + 1;

    const progreso = Math.round(
        (numeroPregunta / preguntas.length) * 100
    );

    questionCounter.textContent =
        `Pregunta ${numeroPregunta} de ${preguntas.length}`;

    progressPercentage.textContent = `${progreso}%`;

    progressBar.style.width = `${progreso}%`;


    // Construir contenido de la pregunta

    questionContent.innerHTML = `

        <div class="question-card">

            <span class="question-number">
                PREGUNTA ${numeroPregunta}
            </span>

            <h2 class="question-title">
                ${pregunta.titulo}
            </h2>

            <p class="question-description">
                ${pregunta.descripcion}
            </p>

            <div class="answer-options">

                ${pregunta.opciones.map((opcion, index) => `

                    <label class="answer-option ${
                        respuestas[preguntaActual] === opcion ? "selected" : ""
                    }">

                        <input
                            type="radio"
                            name="respuesta"
                            value="${index}"
                            ${respuestas[preguntaActual] === opcion ? "checked" : ""}
                        >

                        <span>${opcion}</span>

                    </label>

                `).join("")}

            </div>

        </div>

    `;


    // Registrar selección

    const opciones = questionContent.querySelectorAll(".answer-option");

    opciones.forEach((opcion) => {

        const input = opcion.querySelector("input");

        input.addEventListener("change", function () {

            const indice = Number(input.value);

            respuestas[preguntaActual] =
                pregunta.opciones[indice];

            opciones.forEach((elemento) => {
                elemento.classList.remove("selected");
            });

            opcion.classList.add("selected");

            validationMessage.textContent = "";

        });

    });


    // Controlar botones

    previousButton.disabled = preguntaActual === 0;

    const esUltimaPregunta =
        preguntaActual === preguntas.length - 1;

    nextButton.hidden = esUltimaPregunta;

    submitButton.hidden = !esUltimaPregunta;

    validationMessage.textContent = "";

}


/* 8. BOTÓN ANTERIOR */

previousButton.addEventListener("click", function () {

    if (preguntaActual > 0) {

        preguntaActual--;

        mostrarPregunta();

    }

});


/* 9. BOTÓN SIGUIENTE */

nextButton.addEventListener("click", function () {

    if (!respuestas[preguntaActual]) {

        validationMessage.textContent =
            "Selecciona una respuesta antes de continuar.";

        return;

    }

    if (preguntaActual < preguntas.length - 1) {

        preguntaActual++;

        mostrarPregunta();

    }

});


/* 10. PREPARAR DATOS PARA EMAILJS */

function obtenerDatosEncuesta() {

    const datos = {};

    respuestas.forEach((respuesta, index) => {

        datos[`pregunta_${index + 1}`] = respuesta;

    });

    datos.total_preguntas = preguntas.length;

    datos.fecha = new Date().toLocaleString("es-MX", {
        dateStyle: "long",
        timeStyle: "short"
    });

    return datos;

}


/* 11. ENVIAR RESPUESTAS A EMAILJS */

async function enviarEncuesta() {

    if (enviando || envioCompletado) {
        return;
    }

    if (respuestas.some(respuesta => respuesta === null)) {

        completionMessage.textContent =
            "Falta responder alguna pregunta. Revisa tus respuestas.";

        return;

    }

    if (!emailJSDisponible) {

        completionMessage.textContent =
            "No se pudo cargar EmailJS. Comprueba tu conexión a internet y vuelve a intentarlo.";

        restartButton.textContent = "Intentar enviar nuevamente";

        return;

    }

    enviando = true;

    submitButton.disabled = true;
    restartButton.disabled = true;

    completionMessage.textContent =
        "Enviando tus respuestas. Por favor, espera...";

    try {

        const datosEncuesta = obtenerDatosEncuesta();

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            datosEncuesta
        );

        envioCompletado = true;

        completionMessage.textContent =
            "¡Tus respuestas se enviaron correctamente! Gracias por participar en Siempre Hay Salida.";

        restartButton.textContent =
            "Volver a realizar la encuesta";

    } catch (error) {

        console.error("Error al enviar la encuesta:", error);

        completionMessage.textContent =
            "No fue posible enviar tus respuestas. Comprueba tu conexión e inténtalo nuevamente.";

        restartButton.textContent =
            "Intentar enviar nuevamente";

    } finally {

        enviando = false;

        submitButton.disabled = false;
        restartButton.disabled = false;

    }

}


/* 12. FINALIZAR ENCUESTA */

surveyForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!respuestas[preguntaActual]) {

        validationMessage.textContent =
            "Selecciona una respuesta antes de finalizar.";

        return;

    }

    surveyForm.hidden = true;

    surveyCompletion.hidden = false;

    completionMessage.textContent =
        "Preparando el envío de tus respuestas...";

    enviarEncuesta();

});


/* 13. REINTENTAR ENVÍO O REINICIAR ENCUESTA */

restartButton.addEventListener("click", function () {

    // Si todavía no se enviaron las respuestas, reintentar

    if (!envioCompletado) {

        enviarEncuesta();

        return;

    }

    // Reiniciar encuesta después de un envío exitoso

    preguntaActual = 0;

    respuestas = new Array(preguntas.length).fill(null);

    envioCompletado = false;

    enviando = false;

    surveyCompletion.hidden = true;

    surveyIntroduction.hidden = false;

    surveyForm.reset();

    validationMessage.textContent = "";

    completionMessage.textContent =
        "Preparando el envío de tus respuestas...";

    restartButton.textContent =
        "Volver a realizar la encuesta";

    mostrarPregunta();

});
