import Head from 'next/head';
import { faGithub, faGitlab, faHackerrank, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';

import home from '@/styles/Home.module.css';
import styles from '@/styles/Contact.module.css';

config.autoAddCss = false;

// Each link is a patch point: a jack with its label screen-printed above.
const LINKS: { label: string; href: string; icon: IconDefinition; handle: string }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andrewdurrant/', icon: faLinkedinIn, handle: 'in/andrewdurrant' },
  { label: 'GitHub', href: 'https://github.com/AndrewDurrant', icon: faGithub, handle: 'AndrewDurrant' },
  { label: 'GitLab', href: 'https://gitlab.com/andrew.durrant', icon: faGitlab, handle: 'andrew.durrant' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/andrewrdurrant', icon: faHackerrank, handle: 'andrewrdurrant' },
];

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact · Andrew Durrant</title>
        <meta name="description" content="Where to find Andrew Durrant online." />
      </Head>

      <section className={home.intro}>
        <p className={home.kicker}>Contact</p>
        <h1 className={home.headline}>Patch in.</h1>
        <p className={home.lede}>LinkedIn is the best way to reach me.</p>
      </section>

      <ul className={styles.patchbay}>
        {LINKS.map(({ label, href, icon, handle }) => (
          <li key={label}>
            <a className={styles.jack} href={href} target="_blank" rel="noopener noreferrer">
              <span className={styles.label}>{label}</span>
              <span className={styles.socket} aria-hidden="true">
                <FontAwesomeIcon icon={icon} />
              </span>
              <span className={styles.handle}>{handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
