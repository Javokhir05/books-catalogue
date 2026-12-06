
const THEME_KEY = 'library-theme';

export function initTheme() {
    const themeToggle = document.querySelector('#theme-toggle');

    const savedTheme = localStorage.getItem(THEME_KEY);

    let currentTheme = savedTheme === 'dark'
        ? 'dark'
        : 'light';

    function applyTheme() {
        document.documentElement.dataset.theme = currentTheme;

        const isDark = currentTheme === 'dark';

        const icon = themeToggle.querySelector('img');

        icon.src = isDark
            ? 'src/assets/icons/moon.svg'
            : 'src//assets/icons/sun.svg';

        icon.alt = '';

        themeToggle.setAttribute(
            'aria-label',
            isDark
                ? 'Switch to light mode'
                : 'Switch to dark mode'
        );

        themeToggle.setAttribute(
            'aria-pressed',
            String(isDark)
        );
    }

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light'
            ? 'dark'
            : 'light';

        localStorage.setItem(THEME_KEY, currentTheme);

        applyTheme();
    });

    applyTheme();
}
