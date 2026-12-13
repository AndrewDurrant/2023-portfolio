import { useSyncExternalStore } from 'react';
import styles from '@/styles/ThemeToggle.module.css';

type Theme = 'light' | 'dark';

const THEME_EVENT = 'themechange';

function currentTheme(): Theme {
  const set = document.documentElement.getAttribute('data-theme');
  if (set === 'light' || set === 'dark') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// The theme lives on <html data-theme> (set before paint in _document.tsx).
// Re-read it when the OS setting changes or when this switch flips it.
function subscribe(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    media.removeEventListener('change', onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

// On the server (static export) the theme is unknown until hydration.
const serverSnapshot = () => null;

// A two-position panel switch. The first click stores the choice;
// until then the site follows the operating system.
export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, currentTheme, serverSnapshot);

  function flip() {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private mode: the choice just won't persist.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const isDark = theme === 'dark';

  return (
    <div className={styles.toggle}>
      <span className={styles.legend} aria-hidden="true">
        Light
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        className={styles.switch}
        data-state={theme ?? 'unknown'}
        onClick={flip}
      >
        <span className={styles.lever} />
      </button>
      <span className={styles.legend} aria-hidden="true">
        Dark
      </span>
    </div>
  );
}
