const BODY = document.getElementById("main-body");
const SCREEN_MENU = document.getElementById("screen-seleccion");
const SCREEN_JUEGO = document.getElementById("screen-juego");
const WRAPPER_JUEGO = document.getElementById("wrapper-juego");

const BOX_STATS = document.getElementById("box-stats");
const BOX_PERSONALIDAD = document.getElementById("box-personalidad");
const TXT_PERSONALIDAD = document.getElementById("personalidad");

const BTN_VOLVER = document.getElementById("btn-volver");
const MEDIA_JUEGO = document.getElementById("contenedor-media-juego");
const BTNS_ACCION = document.querySelectorAll(".js-btn");

const GALLERY_CARD = document.getElementById("gallery-card");
const MENU_TITLE = document.getElementById("gallery-title");
const MENU_MEDIA = document.getElementById("gallery-media");
const MENU_DESC = document.getElementById("gallery-desc");
const NAV_PREV = document.getElementById("nav-prev");
const NAV_NEXT = document.getElementById("nav-next");
const BTN_SELECT = document.getElementById("btn-seleccionar");

let indexSelector = 0;
let tamagotchiActual = null;
let temporizadorSegundos = null;
let datosMascotaActiva = null;

const MAPA_ACCIONES = {
    duchar: "ducha",
    alimentar: "comida",
    jugar: "juegoss",
    dormir: "sueño",
    reprender: "regaño",
    acariciar: "caricia",
};

const dibujarMedia = (contenedor, ruta, esVideo, claseSombra = "") => {
    if (esVideo) {
        contenedor.innerHTML = `<video src="${ruta}" autoplay loop muted playsinline class="js-img animate-float w-full h-full max-h-[20vh] md:max-h-[25vh] object-contain rounded-xl ${claseSombra}"></video>`;
    } else {
        contenedor.innerHTML = `<img src="${ruta}" class="js-img animate-float w-full h-full max-h-[20vh] md:max-h-[25vh] object-contain rounded-xl ${claseSombra}" alt="Mascota" />`;
    }
};

const aplicarEstilosMenu = (cfg) => {
    BODY.className = `bg-gradient-to-tr animate-gradient flex items-center justify-center min-h-screen p-2 md:p-4 tracking-widest transition-all duration-500 select-none touch-manipulation ${cfg.estilos.body}`;
    GALLERY_CARD.className = `border-4 p-4 md:p-8 rounded-3xl w-full text-center flex flex-col items-center justify-between min-h-[50vh] md:min-h-[60vh] transition-all duration-300 ${cfg.estilos.cardMenu}`;
    BTN_SELECT.className = `py-2.5 px-10 text-xs uppercase rounded-xl cursor-pointer font-black tracking-widest transition-all border shadow-sm active:scale-110 ${cfg.estilos.btnMenu}`;
    NAV_PREV.className = `text-xl w-12 h-12 flex items-center justify-center rounded-xl cursor-pointer transition-all shrink-0 border shadow-md font-bold active:scale-110 ${cfg.estilos.navBtns}`;
    NAV_NEXT.className = `text-xl w-12 h-12 flex items-center justify-center rounded-xl cursor-pointer transition-all shrink-0 border shadow-md font-bold active:scale-110 ${cfg.estilos.navBtns}`;
};

const renderizarMenuSelector = () => {
    const datos = ARRAY_TAMAGOTCHIS[indexSelector];
    MENU_TITLE.innerText = datos.nombre;
    MENU_DESC.innerText = datos.resumen;

    dibujarMedia(MENU_MEDIA, datos.imagen, datos.esVideo);
    aplicarEstilosMenu(datos);
};

const refrescarPantallaStats = () => {
    const stats = ["felicidad", "salud", "limpieza", "energia"];

    stats.forEach((stat) => {
        const valor = tamagotchiActual[stat];
        document.getElementById(stat).innerHTML =
            valor > 0
                ? "⭐".repeat(valor)
                : "<span class='opacity-40'>💀</span>";
    });

    TXT_PERSONALIDAD.innerText = tamagotchiActual.descripcion;
};

const verificarEstadoVital = () => {
    tamagotchiActual.comprobarVida();
    refrescarPantallaStats();

    if (!tamagotchiActual.enVida) {
        clearInterval(temporizadorSegundos);

        BTNS_ACCION.forEach((btn) => {
            btn.removeEventListener("click", procesarClickAccion);
            btn.classList.add("btn-disabled");
        });

        dibujarMedia(
            MEDIA_JUEGO,
            `${datosMascotaActiva.carpeta}/img/muerte${datosMascotaActiva.extAcciones}`,
            datosMascotaActiva.esVideo,
            datosMascotaActiva.estilos.shadowImg,
        );
        TXT_PERSONALIDAD.innerText = datosMascotaActiva.despedida;
    }
};

const procesarClickAccion = (e) => {
    const accion = e.currentTarget.getAttribute("data-action");
    if (!tamagotchiActual || !tamagotchiActual.enVida || !accion) return;

    tamagotchiActual[accion]();

    dibujarMedia(
        MEDIA_JUEGO,
        `${datosMascotaActiva.carpeta}/img/${MAPA_ACCIONES[accion]}${datosMascotaActiva.extAcciones}`,
        datosMascotaActiva.esVideo,
        datosMascotaActiva.estilos.shadowImg,
    );
    verificarEstadoVital();
};

const aplicarEstilosJuego = (cfg) => {
    WRAPPER_JUEGO.className = `border-4 p-4 md:p-8 rounded-3xl w-full transition-all duration-300 ${cfg.estilos.wrapper}`;
    BOX_STATS.className = `w-full flex-1 space-y-2 md:space-y-4 rounded-xl p-4 md:p-6 border-2 ${cfg.estilos.boxStats}`;
    BOX_PERSONALIDAD.className = `p-3 border w-full rounded-xl transition-all duration-300 ${cfg.estilos.boxPersonalidad}`;
    BTN_VOLVER.className = `mb-4 text-[10px] md:text-xs font-bold uppercase border-b cursor-pointer pb-0.5 inline-block transition-all active:opacity-60 ${cfg.estilos.btnVolver}`;

    BTNS_ACCION.forEach((btn) => {
        btn.className = `js-btn py-3 md:flex-1 text-[10px] md:text-xs uppercase border font-bold rounded-xl cursor-pointer transition-all duration-75 active:scale-110 ${cfg.estilos.botones}`;
    });
};

const iniciarJuegoTamagotchi = () => {
    datosMascotaActiva = ARRAY_TAMAGOTCHIS[indexSelector];

    tamagotchiActual = new Tamagotchi(
        datosMascotaActiva.nombre,
        datosMascotaActiva.descripcion,
        datosMascotaActiva.imagen,
    );

    aplicarEstilosJuego(datosMascotaActiva);
    dibujarMedia(
        MEDIA_JUEGO,
        datosMascotaActiva.imagen,
        datosMascotaActiva.esVideo,
        datosMascotaActiva.estilos.shadowImg,
    );

    SCREEN_MENU.classList.add("hidden");
    SCREEN_JUEGO.classList.remove("hidden");

    refrescarPantallaStats();

    BTNS_ACCION.forEach((btn) => {
        btn.classList.remove("btn-disabled");
        btn.addEventListener("click", procesarClickAccion);
    });

    temporizadorSegundos = setInterval(() => {
        tamagotchiActual.restarVida();
        verificarEstadoVital();
    }, 5000);
};

const regresarAlMenuPrincipal = () => {
    if (temporizadorSegundos) clearInterval(temporizadorSegundos);
    BTNS_ACCION.forEach((btn) =>
        btn.removeEventListener("click", procesarClickAccion),
    );

    SCREEN_JUEGO.classList.add("hidden");
    SCREEN_MENU.classList.remove("hidden");
    renderizarMenuSelector();
};

NAV_PREV.addEventListener("click", () => {
    indexSelector =
        (indexSelector - 1 + ARRAY_TAMAGOTCHIS.length) %
        ARRAY_TAMAGOTCHIS.length;
    renderizarMenuSelector();
});

NAV_NEXT.addEventListener("click", () => {
    indexSelector = (indexSelector + 1) % ARRAY_TAMAGOTCHIS.length;
    renderizarMenuSelector();
});

BTN_SELECT.addEventListener("click", iniciarJuegoTamagotchi);
BTN_VOLVER.addEventListener("click", regresarAlMenuPrincipal);

document.addEventListener("DOMContentLoaded", renderizarMenuSelector);
