// Elementos del DOM
const alphaElement = document.getElementById('alpha');
const betaElement = document.getElementById('beta');
const gammaElement = document.getElementById('gamma');
const bubbleElement = document.getElementById('bubble');
const statusElement = document.getElementById('status');
const permissionButton = document.getElementById('requestPermission');

// 1. Verificar soporte de la API
if (!window.DeviceOrientationEvent) {
    statusElement.textContent = "❌ Tu navegador no soporta la API de Orientación del Dispositivo.";
    permissionButton.style.display = 'none';
} else {
    statusElement.textContent = "✅ API soportada. Haz clic en 'Activar Sensor'.";
}

// 2. Activar sensor tras interacción del usuario
permissionButton.addEventListener('click', () => {
    statusElement.textContent = "Sensor activado. Gira tu dispositivo.";
    permissionButton.style.display = 'none';

    // 3. Escuchar orientación del dispositivo
    window.addEventListener('deviceorientation', (event) => {
        const alpha = Math.round(event.alpha);
        const beta = Math.round(event.beta);
        const gamma = Math.round(event.gamma);

        // 4. Actualizar valores en pantalla
        alphaElement.textContent = `${alpha}°`;
        betaElement.textContent = `${beta}°`;
        gammaElement.textContent = `${gamma}°`;

        // 5. Mover la burbuja
        const maxTilt = 45; // límite visual
        const posX = Math.max(Math.min(gamma / maxTilt * 150, 150), -150);
        const posY = Math.max(Math.min(beta / maxTilt * 150, 150), -150);

        bubbleElement.style.transform =
            `translate(-50%, -50%) translate(${posX}px, ${posY}px)`;
    });
});

// Registrar Service Worker opcional para convertirlo en PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(err => {
        console.log("Error al registrar el Service Worker:", err);
    });
}
