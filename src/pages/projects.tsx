import Head from 'next/head';
import ScreenViewer, { type Shot } from '@/components/screenViewer';

import styles from '@/styles/Home.module.css';
import hardwireSound from '../assets/hardwire-sound.jpg';
import hardwireLearn from '../assets/hardwire-learn.jpg';
import hardwireCode from '../assets/hardwire-code.jpg';
import hardwireResults from '../assets/hardwire-results.jpg';
import heirloomPanel from '../assets/heirloom-panel.jpg';
import heirloomDrag from '../assets/heirloom-drag.jpg';
import heirloomLibrary from '../assets/heirloom-library.jpg';

const HARDWIRE_URL = 'https://andrewdurrant.github.io/hardwire/';
const HARDWIRE_REPO = 'https://github.com/AndrewDurrant/hardwire';

const HEIRLOOM: Shot[] = [
  { src: heirloomPanel, caption: 'A patch: S/H to cutoff, LFO to pulse width' },
  { src: heirloomDrag, caption: 'Carrying a cable lights the jacks that accept it' },
  { src: heirloomLibrary, caption: 'The patch library: tags, notes, import and export' },
];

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
          content="Things Andrew Durrant builds for himself: Heirloom, a playable patch notebook for the Moog Grandmother, and Hardwire, a touch-typing trainer with Web Audio sound."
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
              Heirloom
              <span className={styles.meta}>Synth and patch notebook · In progress</span>
            </h2>
          </div>
          <p>
            A patch notebook for the Moog Grandmother that you can play. I wanted to try patch
            ideas anywhere and then recreate them on the real instrument, so the panel matches the
            hardware exactly: every jack, knob, switch and normal on the front and rear. The sound
            only has to be close enough that a patch&apos;s idea comes through. It&apos;s an
            unofficial project, not affiliated with Moog Music.
          </p>
          <ul className={styles.points}>
            <li>
              Drag-to-patch cables, one plug per jack as on the hardware. While you carry a cable,
              the jacks that can take it light up and the rest dim.
            </li>
            <li>
              The whole voice runs in a single AudioWorklet: PolyBLEP oscillators, a ladder filter,
              ADSR, glide, an LFO with sample and hold, and a spring reverb. The DSP is plain
              TypeScript, so the same code runs in the browser and in offline test renders.
            </li>
            <li>
              Play it from the on-screen keyboard, a computer keyboard or a MIDI controller, with
              the arpeggiator and sequencer from the hardware.
            </li>
            <li>
              Patches save to a local library with tags and notes, and export and import as JSON.
              No account and no server. It installs as an offline app on the iPad.
            </li>
            <li>
              About 340 unit tests, including DSP checks such as pitch within a cent and filter
              self-oscillation, plus 22 Playwright end-to-end tests.
            </li>
          </ul>
          <p className={styles.links}>Public beta coming soon.</p>
          <ScreenViewer shots={HEIRLOOM} company="Heirloom" label="Heirloom screenshots" />
          <p className={styles.stack}>
            Vue 3 · TypeScript · Pinia · Web Audio API · AudioWorklet · Web MIDI · IndexedDB · Vite ·
            Vitest · Playwright · PWA
          </p>
        </section>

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
