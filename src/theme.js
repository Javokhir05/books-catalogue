import sunIcon from './assets/icons/sun.svg';
import moonIcon from './assets/icons/moon.svg';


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
            ? moonIcon
            : sunIcon;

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
