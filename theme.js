const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = 'Modo escuro';
} else {
    themeToggle.textContent = 'Modo claro';
}

themeToggle.addEventListener('click', () => {
    const isLight = body.classList.toggle('light-mode');
    if (isLight) {
        themeToggle.textContent = 'Modo escuro';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.textContent = 'Modo claro';
        localStorage.setItem('theme', 'dark');
    }
});