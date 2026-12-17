import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '@/styles/Navigation.module.css';

const LINKS = [
  { href: '/', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

// Nav buttons with a status LED that lights on the current page.
export default function Navigation() {
  const { pathname } = useRouter();

  return (
    <nav aria-label="Main" className={styles.navigation}>
      {LINKS.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={styles.button}
            aria-current={active ? 'page' : undefined}
          >
            <span className={styles.led} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
