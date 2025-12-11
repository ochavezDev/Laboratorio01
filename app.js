const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    // Cambiar el ícono del botón
    if (body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️'; // Icono de sol
        toggleButton.setAttribute('aria-label', 'Cambiar a modo claro');
    } else {
        toggleButton.textContent = '🌙'; // Icono de luna
        toggleButton.setAttribute('aria-label', 'Cambiar a modo oscuro');
    }
});