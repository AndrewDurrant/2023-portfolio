import Link from 'next/link';
import Image from 'next/image';

import styles from '@/styles/Title.module.css';
import portrait from '../assets/brickwall-image.jpg';

export default function Title() {
  return (
    <Link href="/" className={styles.brand}>
      <Image src={portrait} alt="" width={64} height={64} className={styles.portrait} priority />
      <span className={styles.nameplate}>
        <span className={styles.name}>Andrew Durrant</span>
        <span className={styles.model}>Product Engineer</span>
      </span>
    </Link>
  );
}
