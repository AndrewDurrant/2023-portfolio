import Head from 'next/head';
import Link from 'next/link';
import {
  faVuejs,
  faReact,
  faAngular,
  faJs,
  faGolang,
  faPython,
  faNodeJs,
  faAws,
  faDocker,
  faFigma,
} from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import styles from '@/styles/Home.module.css';

config.autoAddCss = false;

const SKILLS: { label: string; icon?: IconDefinition }[] = [
  { label: 'Vue 3 / Nuxt', icon: faVuejs },
  { label: 'TypeScript' },
  { label: 'JavaScript', icon: faJs },
  { label: 'Pinia' },
  { label: 'Go', icon: faGolang },
  { label: 'Python', icon: faPython },
  { label: 'SQL / PostgreSQL' },
  { label: 'React / Next.js', icon: faReact },
  { label: 'Angular', icon: faAngular },
  { label: 'Node', icon: faNodeJs },
  { label: 'Temporal' },
  { label: 'AWS', icon: faAws },
  { label: 'GCP' },
  { label: 'Docker', icon: faDocker },
  { label: 'Datadog' },
  { label: 'Cypress' },
  { label: 'Web Audio API' },
  { label: 'Figma', icon: faFigma },
];

export default function About() {
  return (
    <>
      <Head>
        <title>Andrew Durrant, Product Engineer</title>
        <meta
          name="description"
          content="Andrew Durrant is a product engineer who starts with the people using the software and ships the whole feature."
        />
      </Head>

      <section className={styles.intro}>
        <p className={styles.kicker}>Product engineer · Vue, TypeScript, Go</p>
        <h1 className={styles.headline}>I start with the people using the software.</h1>
        <p className={styles.lede}>
          Then I ship the whole feature: the design, the API contract, the database migration, the
          Vue front end and the Go or Python service behind it. Then I measure whether it helped.
        </p>
      </section>

      <div className={styles.rack}>
        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>How I work</h2>
          </div>
          <p>
            I like to sit with the people who use what I build. I&apos;ve run side-by-side sessions
            with collectors and interviewed accounting staff, and that&apos;s where the best
            features start. From there I work out what the business needs, mock up the design,
            define the API contract, make the database changes and build the front end. Then I test
            it, demo it and watch how it does in production.
          </p>
          <p>
            Some days I&apos;m deep in a feature; other days I&apos;m talking with users about what
            gets in their way. I want both. See the <Link className={styles.textLink} href="/experience">experience</Link> page
            for what that has looked like at a fintech and two startups.
          </p>
        </section>

        <section className={styles.module}>
          <div className={styles.moduleHead}>
            <h2>Tools</h2>
          </div>
          <ul className={styles.keys}>
            {SKILLS.map(({ label, icon }) => (
              <li key={label}>
                {icon && <FontAwesomeIcon icon={icon} aria-hidden="true" />}
                {label}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.module}>
          <div className={styles.moduleHead}>
            <h2>My stoke</h2>
          </div>
          <ul className={styles.points}>
            <li>Playing the cello, guitar or one of my synthesizers.</li>
            <li>Early morning standup paddle boarding.</li>
            <li>Mountain biking with friends.</li>
            <li>Summiting a peak with my family.</li>
            <li>Cooking and dancing with my spouse.</li>
            <li>Rockhounding in the Utah desert.</li>
            <li>Learning C++ and audio programming.</li>
          </ul>
        </section>

        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>Past lives</h2>
          </div>
          <ul className={`${styles.points} ${styles.columns}`}>
            <li><b>Surf instructor</b> · Pawleys Island, S.C.</li>
            <li><b>Organic chemistry technician</b> · Burlington, WA</li>
            <li><b>Trainer and team lead at a BPO</b> · Orem, UT</li>
            <li><b>Breakfast cook</b> · Bellingham, WA</li>
            <li><b>Farm manager</b> · Deming, WA</li>
            <li><b>Botany, mycology and ecology</b> · Olympia, WA</li>
            <li><b>Musician</b> · Honolulu, HI and Myrtle Beach, S.C.</li>
            <li><b>Mountain operations</b> · Snowbird, UT</li>
          </ul>
        </section>
      </div>
    </>
  );
}
