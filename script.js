const peliculasSlider = [
    "opc2.jpg",
    "flc.jpg",
    "dnc.jpg"
];

let indiceActual = 0;
const sliderImgElement = document.getElementById('slider-img');

// --- CREACIÓN DE LOS PUNTITOS INDICADORES ---
if (sliderImgElement) {
    const sliderContainer = document.querySelector('.slider-container');
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'slider-dots';

    peliculasSlider.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = index === 0 ? 'dot active' : 'dot';
        dotsContainer.appendChild(dot);
    });

    sliderContainer.appendChild(dotsContainer);
}

// --- FUNCIÓN CON ANIMACIÓN HACIA LA IZQUIERDA Y ACTUALIZACIÓN DE PUNTOS ---
function cambiarImagenSlider() {
    if (sliderImgElement) { // Verificamos si el elemento existe en la página actual
        const listaPuntitos = document.querySelectorAll('.dot');

        // Efecto de deslizamiento hacia la izquierda (salida)
        sliderImgElement.style.opacity = '0';
        sliderImgElement.style.transform = 'translateX(-30px)';

        setTimeout(() => {
            // Cambiamos la imagen actual
            sliderImgElement.src = peliculasSlider[indiceActual];
            
            // Posicionamos la imagen a la derecha para que entre deslizándose
            sliderImgElement.style.transform = 'translateX(30px)';
            
            setTimeout(() => {
                sliderImgElement.style.opacity = '1';
                sliderImgElement.style.transform = 'translateX(0)';
            }, 50);

            // Actualizamos los puntitos reflectors
            listaPuntitos.forEach((dot, index) => {
                if (index === indiceActual) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            // Incrementamos el índice para la próxima vuelta
            indiceActual++;
            if (indiceActual >= peliculasSlider.length) {
                indiceActual = 0; // Regresa al inicio
            }

        }, 300); // Espera que termine la animación de salida
    }
}

// Ejecutar la rotación cada 3.5 segundos (3500 milisegundos)
if (sliderImgElement) {
    cambiarImagenSlider(); // Carga la primera imagen inmediatamente
    var intervaloSlider = setInterval(cambiarImagenSlider, 3500); // Guardado en variable para poder reiniciarlo
}


// =========================================================================
// --- NUEVAS FUNCIONES AGREGADAS: FLECHAS Y REDIRECCIÓN DE IMAGEN ---
// =========================================================================

// CORREGIDO: Redirección a páginas exclusivas para estrenos del carrusel
const enlacesPeliculas = [
    "estreno1.html", // Información exclusiva Estreno 1
    "estreno2.html", // Información exclusiva Estreno 2
    "estreno3.html"  // Información exclusiva Estreno 3
];

if (sliderImgElement) {
    const sliderContainer = document.querySelector('.slider-container');

    // Hacer que al hacer clic sobre la propia imagen te redirija
    sliderImgElement.style.cursor = 'pointer';
    sliderImgElement.addEventListener('click', () => {
        // Obtenemos el índice real actual (restando 1 debido al auto-incremento previo)
        let indiceReal = (indiceActual === 0) ? peliculasSlider.length - 1 : indiceActual - 1;
        window.location.href = enlacesPeliculas[indiceReal];
    });

    // 1. Crear las Flechas de Navegación Manual
    const flechaIzquierda = document.createElement('button');
    flechaIzquierda.className = 'slider-arrow arrow-left';
    flechaIzquierda.innerHTML = '&#10094;'; // Carácter de flecha izquierda ❮

    const flechaDerecha = document.createElement('button');
    flechaDerecha.className = 'slider-arrow arrow-right';
    flechaDerecha.innerHTML = '&#10095;'; // Carácter de flecha derecha ❯

    sliderContainer.appendChild(flechaIzquierda);
    sliderContainer.appendChild(flechaDerecha);

    // 2. Lógica para controlar los clics manuales en las flechas
    function navegarManual(direccion) {
        // Limpiamos el temporizador actual para que no cambie solo inmediatamente
        clearInterval(intervaloSlider);

        // Ajustamos el índice real actual antes de operar matemáticamente
        let indexAux = (indiceActual === 0) ? peliculasSlider.length - 1 : indiceActual - 1;

        if (direccion === 'derecha') {
            indexAux = (indexAux + 1) % peliculasSlider.length;
        } else if (direccion === 'izquierda') {
            indexAux = (indexAux - 1 + peliculasSlider.length) % peliculasSlider.length;
        }

        // Seteamos el nuevo índice e invocamos el cambio manual
        indiceActual = indexAux;
        cambiarImagenSlider();

        // Volvemos a activar el intervalo automático para que siga corriendo solo
        intervaloSlider = setInterval(cambiarImagenSlider, 3500);
    }

    // Eventos de los botones de las flechas
    flechaDerecha.addEventListener('click', () => navegarManual('derecha'));
    flechaIzquierda.addEventListener('click', () => navegarManual('izquierda'));
}