import type { ReactNode } from 'react';
import Navigation from './navigation';
import Title from './title';
import ThemeToggle from './themeToggle';
import styles from '@/styles/Layout.module.css';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.chassis}>
      <div className={styles.panel}>
        <header className={styles.header}>
          <Title />
          <div className={styles.controls}>
            <Navigation />
            <ThemeToggle />
          </div>
        </header>
        <main className={styles.main}>{children}</main>
        <footer className={styles.footer}>
          <span>Andrew Durrant</span>
          <span>andrewdurrant.com</span>
        </footer>
      </div>
    </div>
  );
}
