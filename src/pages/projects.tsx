import Head from 'next/head';
import ScreenViewer, { type Shot } from '@/components/screenViewer';

import styles from '@/styles/Home.module.css';
import hardwireSound from '../assets/hardwire-sound.jpg';
import hardwireLearn from '../assets/hardwire-learn.jpg';
import hardwireCode from '../assets/hardwire-code.jpg';
import hardwireResults from '../assets/hardwire-results.jpg';

const HARDWIRE_URL = 'https://andrewdurrant.github.io/hardwire/';
const HARDWIRE_REPO = 'https://github.com/AndrewDurrant/hardwire';

const HARDWIRE: Shot[] = [
  { src: hardwireSound, caption: 'Practice with the sound panel open' },
  { src: hardwireLearn, caption: 'A lesson, with the finger guide' },
  { src: hardwireCode, caption: 'Code mode: a Vue component' },
  { src: hardwireResults, caption: 'A passed lesson' },
];

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects · Andrew Durrant</title>
        <meta
          name="description"
          content="Things Andrew Durrant builds for himself, including Hardwire, a touch-typing trainer with Web Audio sound that works offline."
        />
      </Head>

      <section className={styles.intro}>
        <p className={styles.kicker}>Projects</p>
        <h1 className={styles.headline}>Things I build for myself.</h1>
      </section>

      <div className={styles.rack}>
        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>
              Hardwire
              <span className={styles.meta}>Touch-typing trainer · Dec 2026</span>
            </h2>
          </div>
          <p>
            I wanted to type faster and cleaner, so I built my own trainer. Hardwire teaches touch
            typing with guided lessons, writes practice text around your weakest keys, runs timed
            tests and has a code mode for Vue, TypeScript, Go and Python. It runs entirely in the
            browser: no account, and your progress stays on your device.
          </p>
          <ul className={styles.points}>
            <li>
              Sound designed with the Web Audio API: three key-sound styles, a click track
              scheduled on the audio clock, and pink, brown or binaural background noise with
              slow, analog-style drift. Keys and background run on separate signal paths, each
              with its own filtering and level.
            </li>
            <li>
              An event-driven typing engine. A Pinia store announces each keystroke; sound and
              animation listen. The engine knows nothing about either.
            </li>
            <li>
              Measured, not guessed: a keystroke renders in under half a millisecond, and the
              font CSS went from 35 kB to 6 kB gzipped. Motion uses only transform and opacity and
              respects reduced-motion settings.
            </li>
            <li>
              Installable and offline: a service worker caches the whole app (about 300 KB) and
              offers updates only between runs, never mid-typing.
            </li>
            <li>
              48 tests in Vitest, strict TypeScript and accessibility linting, deployed by GitHub
              Actions on every push.
            </li>
          </ul>
          <p className={styles.links}>
            <a className={styles.textLink} href={HARDWIRE_URL} target="_blank" rel="noopener noreferrer">
              Try Hardwire
            </a>{' '}
            ·{' '}
            <a className={styles.textLink} href={HARDWIRE_REPO} target="_blank" rel="noopener noreferrer">
              Source on GitHub
            </a>
          </p>
          <ScreenViewer shots={HARDWIRE} company="Hardwire" label="Hardwire screenshots" />
          <p className={styles.stack}>
            Vue 3 · TypeScript · Pinia · Tailwind · Web Audio API · IndexedDB · Vite · Vitest · PWA
          </p>
        </section>
      </div>
    </>
  );
}
