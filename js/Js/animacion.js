const pokebola = document.getElementById("pokebola");
const luz = document.getElementById("luz");
const impacto = document.getElementById("impacto");
const flash = document.getElementById("flash");
const sonidoVueltas = document.getElementById("clickFinal");
const sonidoAbrir = document.getElementById("sonidoCaptura");
let audioHabilitado = false;

function activarAudio() {
    if (audioHabilitado) return;
    audioHabilitado = true;

    [sonidoVueltas, sonidoAbrir].forEach(audio => {
        if (!audio) return;
        audio.muted = false;
        audio.volume = 1;
    });
}

document.addEventListener("pointerdown", activarAudio, { once: true });
document.addEventListener("keydown", activarAudio, { once: true });

function reproducirSonido(audio) {
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
}

function prenderLuz(expandir = false) {
    luz.style.opacity = "1";

    if (expandir) {
        luz.style.transition = "all .45s ease-out";
        luz.style.transform = "translate(-50%, -50%) scale(3)";
        luz.style.boxShadow = "0 0 15px #ff0000, 0 0 35px #ff0000, 0 0 60px rgba(255,0,0,.9)";
    } else {
        luz.style.transition = "all .15s ease-out";
        luz.style.transform = "translate(-50%, -50%) scale(1.8)";
        luz.style.boxShadow = "0 0 6px #ff0000, 0 0 15px #ff0000, 0 0 25px rgba(255,0,0,.8)";
    }
}

function apagarLuz() {
    luz.style.transition = "all .2s ease-in";
    luz.style.opacity = "0";
    luz.style.transform = "translate(-50%, -50%) scale(0)";
}

function cubrirPantalla() {
    reproducirSonido(sonidoAbrir);
    flash.style.transition = "opacity .35s ease";
    flash.style.opacity = "1";
    luz.style.opacity = "1";
    luz.style.transition = "transform 1.1s cubic-bezier(.15,.8,.25,1), opacity .2s";
    luz.style.transform = "translate(-50%, -50%) scale(220)";
    luz.style.boxShadow = "0 0 30px #ff0000, 0 0 80px #ff0000, 0 0 180px #ff0000, 0 0 350px #ff0000, 0 0 700px #ff0000";
}

function sacudir(expandir = false) {
    prenderLuz(expandir);

    pokebola.animate([
        { transform: "translateX(-50%) rotate(0deg)" },
        { transform: "translateX(-50%) rotate(-18deg)" },
        { transform: "translateX(-50%) rotate(18deg)" },
        { transform: "translateX(-50%) rotate(0deg)" }
    ], {
        duration: 350,
        easing: "ease-in-out"
    });

    if (!expandir) {
        setTimeout(apagarLuz, 180);
    }
}

function ondaImpacto() {
    impacto.style.animation = "none";
    void impacto.offsetWidth;
    impacto.style.animation = "onda .45s ease-out";
}

function iniciarAnimacion() {
    setTimeout(() => {
        ondaImpacto();
        if (navigator.vibrate) {
            navigator.vibrate(80);
        }
    }, 2300);

    setTimeout(() => {
        reproducirSonido(sonidoVueltas);
        sacudir(false);
    }, 2600);

    setTimeout(() => {
        sacudir(false);
    }, 3600);

    setTimeout(() => {
        reproducirSonido(sonidoAbrir);
        sacudir(true);
    }, 4800);

    setTimeout(() => {
        cubrirPantalla();
    }, 5200);

    setTimeout(() => {
        try{
            sessionStorage.setItem('animationPlayed','1');
        }catch(e){}
        window.location.href = "invitacion.html";
    }, 6300);
}

iniciarAnimacion();