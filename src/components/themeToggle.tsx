import { useEffect, useState } from 'react';
import styles from '@/styles/ThemeToggle.module.css';

type Theme = 'light' | 'dark';

function currentTheme(): Theme {
  const set = document.documentElement.getAttribute('data-theme');
  if (set === 'light' || set === 'dark') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// A two-position panel switch. The first click stores the choice;
// until then the site follows the operating system.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setTheme(currentTheme());
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function flip() {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private mode: the choice just won't persist.
    }
    setTheme(next);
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
