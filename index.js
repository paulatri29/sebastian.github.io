// Conectar los botones del HTML
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Tamaños iniciales
let tamañoYes = 40;
let tamañoNo = 40;

// Lista de mensajes para el botón "no"
let mensajes = [
    "¿seguro?",
    "Piénsalo bien...",
    "¿De verdad no?",
    "yo sé que quieres",
    "Última oportunidad",
    "Di que sí",
    "segurisimo?",
    "no te vas a arrepentir",
];

let contador = 0;

// Cuando hacen clic en "no"
noBtn.addEventListener("click", function() {

    // Hacer crecer el botón "sí"
    tamañoYes += 15;
    yesBtn.style.fontSize = tamañoYes + "px";

    // Hacer más pequeño el botón "no"
    tamañoNo -= 5;
    noBtn.style.fontSize = tamañoNo + "px";

    // Cambiar el texto
    if (contador < mensajes.length) {
        noBtn.textContent = mensajes[contador];
        contador++;
    }

    // Si se hace muy pequeño, desaparecer
    if (tamañoNo <= 1) {
        noBtn.style.display = "none";
    }
});

// Cuando hacen clic en "sí"
yesBtn.addEventListener("click", function() {
    alert("yo sabía que me ibas a decir que si ajsja 💌");
});