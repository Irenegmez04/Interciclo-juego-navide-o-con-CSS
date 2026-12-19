
// Elementos de la página
const bolas = document.querySelectorAll(".bola");
const arbol = document.querySelector(".arbol");
const botonEmpezar = document.getElementById("btn-empezar");
const textoNivel = document.getElementById("nivel");
const textoRecord = document.getElementById("record");
const mensaje = document.getElementById("mensaje");
const contenedorNieve = document.querySelector(".nieve");

// Ajustes del juego
const TIEMPO_LUZ = 600;
const PAUSA_LUZ = 250;
const NUM_COPOS = 40;
const CLAVE_RECORD = "enciende-el-arbol-record";

// Variables del juego
let secuencia = [];
let paso = 0;
let nivel = 0;
let record = 0;

// Lee el récord guardado
function leerRecord() {
    try {
        return Number(localStorage.getItem(CLAVE_RECORD)) || 0;
    } catch {
        return 0;
    }
}

// Guarda el nuevo récord
function guardarRecord(valor) {
    try {
        localStorage.setItem(CLAVE_RECORD, valor);
    } catch {
        // El juego sigue funcionando aunque no se pueda guardar
    }
}

// Espera el tiempo indicado
function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Bloquea o desbloquea las bolas
function bloquearBolas(bloquear) {
    bolas.forEach((bola) => {
        bola.disabled = bloquear;
    });
}

// Reinicia una animación
function reiniciarAnimacion(elemento, clase) {
    elemento.classList.remove(clase);
    void elemento.offsetWidth;
    elemento.classList.add(clase);
}

// Muestra un mensaje en pantalla
function mostrarMensaje(texto) {
    mensaje.textContent = texto;
    reiniciarAnimacion(mensaje, "aparece");
}

// Enciende una bola
function encender(id) {
    reiniciarAnimacion(bolas[id], "encendida");
}

// Muestra la secuencia de luces
async function mostrarSecuencia() {
    bloquearBolas(true);
    mostrarMensaje("👀 Mira bien...");
    await esperar(700);

    for (const id of secuencia) {
        encender(id);
        await esperar(TIEMPO_LUZ + PAUSA_LUZ);
    }

    paso = 0;
    bloquearBolas(false);
    mostrarMensaje("🎅 ¡Tu turno!");
}

// Empieza una nueva ronda
function nuevaRonda() {
    nivel++;
    textoNivel.textContent = nivel;

    const luzNueva = Math.floor(Math.random() * bolas.length);
    secuencia.push(luzNueva);

    mostrarSecuencia();
}

// Inicia una nueva partida
function empezar() {
    secuencia = [];
    nivel = 0;
    textoNivel.textContent = nivel;
    botonEmpezar.disabled = true;

    nuevaRonda();
}

// Comprueba la bola que pulsa el jugador
function pulsarBola(evento) {
    const id = Number(evento.currentTarget.dataset.id);
    encender(id);

    if (id !== secuencia[paso]) {
        finDelJuego();
        return;
    }

    paso++;

    // Comprueba si ha completado la secuencia
    if (paso === secuencia.length) {
        bloquearBolas(true);
        mostrarMensaje("✨ ¡Muy bien!");
        setTimeout(nuevaRonda, 1000);
    }
}

// Termina la partida y comprueba el récord
function finDelJuego() {
    bloquearBolas(true);
    reiniciarAnimacion(arbol, "temblor");

    const rondasSuperadas = nivel - 1;

    if (rondasSuperadas > record) {
        record = rondasSuperadas;
        guardarRecord(record);
        textoRecord.textContent = record;

        mostrarMensaje(`🏆 ¡Nuevo récord! Has superado ${rondasSuperadas} rondas.`);
    } else {
        mostrarMensaje(`❄️ ¡Fallaste! Has superado ${rondasSuperadas} rondas.`);
    }

    botonEmpezar.textContent = "Jugar otra vez";
    botonEmpezar.disabled = false;
}

// Crea los copos de nieve del fondo
function crearNieve() {
    for (let i = 0; i < NUM_COPOS; i++) {
        const copo = document.createElement("span");
        copo.className = "copo";

        copo.style.setProperty("--x", Math.random() * 100 + "vw");
        copo.style.setProperty("--tam", 3 + Math.random() * 5 + "px");
        copo.style.setProperty("--duracion", 6 + Math.random() * 8 + "s");
        copo.style.setProperty("--retraso", -Math.random() * 14 + "s");

        contenedorNieve.appendChild(copo);
    }
}

// Eventos de los botones
bolas.forEach((bola) => {
    bola.addEventListener("click", pulsarBola);
});

botonEmpezar.addEventListener("click", empezar);

// Configuración inicial
bloquearBolas(true);
crearNieve();

record = leerRecord();
textoRecord.textContent = record;
