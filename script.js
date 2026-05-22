// === LOGÍSICA DEL GENERADOR QR ===
const qrText = document.getElementById('qr-text');
const generateBtn = document.getElementById('generate-btn');
const qrcodeContainer = document.getElementById('qrcode');

generateBtn.addEventListener('click', () => {
    const urlValue = qrText.value.trim();

    if (urlValue === "") {
        alert("Por favor, introduce un enlace válido.");
        qrText.focus();
        return;
    }

    qrcodeContainer.style.display = "block";
    qrcodeContainer.innerHTML = "";

    new QRCode(qrcodeContainer, {
        text: urlValue,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
});


// === EFECTO MATRIX LLUVIA BINARIA (010101) ===
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Ajustar tamaño del canvas al tamaño de la pantalla del navegador
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Solo usaremos 0 y 1 para cumplir con el estilo solicitado
const matrixChars = ['0', '1'];
const fontSize = 16;
// Calculamos la cantidad de columnas según el ancho de pantalla
let columns = canvas.width / fontSize;

// Array para guardar la posición Y vertical de cada columna
const rainDrops = [];
for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

function drawMatrix() {
    // Creamos un efecto de rastro semitransparente oscuro en cada frame
    ctx.fillStyle = 'rgba(5, 7, 15, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Color del texto (Verde brillante clásico)
    ctx.fillStyle = '#00ff46';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        // Elegimos de forma aleatoria un 0 o un 1
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        
        // Dibujamos el caracter en la coordenada correspondiente
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        // Si el bit llega al final de la pantalla, lo reseteamos arriba aleatoriamente
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        
        // Movemos el bit hacia abajo en el siguiente frame
        rainDrops[i]++;
    }
}

// Renderizar la animación continuamente a una tasa de refresco óptima
setInterval(drawMatrix, 30);