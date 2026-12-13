import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import Image, { type StaticImageData } from 'next/image';
import styles from '@/styles/ScreenViewer.module.css';

export type Shot = {
  src: StaticImageData;
  caption: string;
  /** Narrow captures (a phone-width page) sit centered instead of filling the screen. */
  narrow?: boolean;
};

type Props = {
  shots: Shot[];
  company: string;
  /**
   * desktop: wide screen, every shot the same shape.
   * phone: a phone-shaped screen.
   * page: full-page captures, scrolled inside a fixed screen.
   */
  variant?: 'desktop' | 'phone' | 'page';
  label?: string;
};

// One screenshot at a time in a display bezel, with numbered step buttons
// underneath like a sequencer. Arrow keys step through when the viewer has focus.
export default function ScreenViewer({ shots, company, variant = 'desktop', label }: Props) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const shot = shots[index];
  const count = shots.length;

  const bezel = useRef<HTMLDivElement>(null);

  // Each full-page capture starts at its top.
  useEffect(() => {
    if (bezel.current) bezel.current.scrollTop = 0;
  }, [index]);

  const go = (next: number) => setIndex((next + count) % count);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  }

  return (
    <div
      className={`${styles.viewer} ${styles[variant]}`}
      role="group"
      aria-roledescription="screenshot viewer"
      aria-label={label ?? `${company} screenshots`}
      onKeyDown={onKeyDown}
    >
      <div
        ref={bezel}
        className={styles.bezel}
        // The page variant scrolls, so it needs to be reachable by keyboard.
        tabIndex={variant === 'page' ? 0 : undefined}
        aria-label={variant === 'page' ? `${shot.caption}, scrollable` : undefined}
      >
        <div key={index} className={`${styles.screen} ${shot.narrow ? styles.narrow : ''}`}>
          <Image
            src={shot.src}
            alt={`${company}: ${shot.caption}`}
            sizes={variant === 'phone' ? '18rem' : '(min-width: 1100px) 60rem, 95vw'}
            priority={index === 0}
          />
        </div>
      </div>

      <div className={styles.readout}>
        <span id={`${id}-caption`} className={styles.caption} aria-live="polite">
          {shot.caption}
        </span>
        <span className={styles.counter}>
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.controls}>
        <div className={styles.steps}>
          {shots.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              className={styles.step}
              aria-pressed={i === index}
              aria-label={`Show ${s.caption}`}
              onClick={() => setIndex(i)}
            >
              <span className={styles.led} aria-hidden="true" />
              {i + 1}
            </button>
          ))}
        </div>
        {count > 1 && (
          <div className={styles.transport}>
            <button type="button" className={styles.step} aria-label="Previous screenshot" onClick={() => go(index - 1)}>
              ◀
            </button>
            <button type="button" className={styles.step} aria-label="Next screenshot" onClick={() => go(index + 1)}>
              ▶
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
