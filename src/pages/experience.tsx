import Head from 'next/head';
import Image from 'next/image';
import ScreenViewer, { type Shot } from '@/components/screenViewer';

import styles from '@/styles/Home.module.css';
import myTeams from '../assets/my-teams.jpg';
import userAvatar from '../assets/user-avatar.jpg';
import myTeamsMobile from '../assets/my-teams-mobile.jpg';
import myModelsMobile from '../assets/my-models-mobile.jpg';
import myModels from '../assets/my-models.jpg';
import pastSessionsMobile from '../assets/past-sessions-mobile.jpg';
import sessionMobile from '../assets/session-mobile.jpg';
import modelBuilder from '../assets/model-builder.jpg';
import modelLibrary from '../assets/model-library.jpg';
import pastSessions from '../assets/past-sessions.jpg';
import createTeamOne from '../assets/create-team-one.jpg';
import createTeamTwo from '../assets/create-team-two.jpg';
import avybeLandingPage from '../assets/avybe-landing-page.jpg';
import avybeLandingPageTwo from '../assets/avybe-landing-page-two.jpg';
import avybeCollage from '../assets/avybe-collage.webp';
import creatorDashboard from '../assets/creator-dashboard.jpg';
import pennyThoughts from '../assets/penny-thoughts.jpg';


const AIRIN_DESKTOP: Shot[] = [
  { src: myTeams, caption: 'My Teams' },
  { src: myModels, caption: 'My Models' },
  { src: modelBuilder, caption: 'Model builder' },
  { src: modelLibrary, caption: 'Model library' },
  { src: pastSessions, caption: 'Past sessions' },
  { src: userAvatar, caption: 'Avatar picker' },
  { src: createTeamOne, caption: 'Create a team, step 1' },
  { src: createTeamTwo, caption: 'Create a team, step 2' },
];

const AIRIN_MOBILE: Shot[] = [
  { src: myTeamsMobile, caption: 'My Teams' },
  { src: myModelsMobile, caption: 'My Models' },
  { src: pastSessionsMobile, caption: 'Past sessions' },
  { src: sessionMobile, caption: 'A session' },
];

const AVYBE: Shot[] = [
  { src: avybeLandingPage, caption: 'Landing page' },
  { src: avybeLandingPageTwo, caption: 'Landing page, continued' },
  { src: creatorDashboard, caption: 'Creator dashboard', narrow: true },
  { src: avybeCollage, caption: 'Around the app' },
];

export default function Experience() {
  return (
    <>
      <Head>
        <title>Experience · Andrew Durrant</title>
        <meta
          name="description"
          content="Where Andrew Durrant has worked: servicing and payments tools at a fintech, an enterprise AI startup and a creator media platform."
        />
      </Head>

      <section className={styles.intro}>
        <p className={styles.kicker}>Experience</p>
        <h1 className={styles.headline}>Six years of shipping product.</h1>
      </section>

      <div className={styles.rack}>
        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>
              Arivo Acceptance
              <span className={styles.meta}>Software Engineer · Aug 2023 to now</span>
            </h2>
          </div>
          <p>
            Auto loan servicing fintech. I build the tools staff and borrowers use to manage loans
            and payments, end to end: user interviews, design, Vue front end, Go services and
            database migrations. I started in QA automation and moved into full-stack product work.
          </p>
          <ul className={styles.points}>
            <li>
              Rebuilt the main account-history screen for an 80+ column ledger: server-side
              pagination, saved and reorderable columns, CSV export and one-step transaction edits.
              Used by 200+ staff. My front-end RFC turned its column picker into a shared component
              other teams use.
            </li>
            <li>
              Moved staff payments to a new processor (stored payment methods, scheduled payments,
              autopay, bilingual text-to-pay links), then retired the old one.
            </li>
            <li>
              Shipped self-service payoff quotes in the borrower portal through a new Go service, so
              borrowers no longer call in for them.
            </li>
            <li>
              Interviewed Accounting staff, then built an account status lifecycle end to end (Go
              endpoint, migration, review step, audit trail). Corrections no longer need an engineer.
            </li>
            <li>
              Built procedurally generated notification sounds for collectors with the Web Audio
              API, after setting a real-user-monitoring baseline so we could tell whether they
              helped.
            </li>
          </ul>
          <p className={styles.stack}>
            Vue 3 · Nuxt · TypeScript · Pinia · Vuetify · Go · Python · Temporal · PostgreSQL ·
            Datadog · Cypress · AWS · GCP
          </p>
        </section>

        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>
              Airin
              <span className={styles.meta}>Frontend Engineer · Feb 2021 to Mar 2023</span>
            </h2>
          </div>
          <p>
            Enterprise AI SaaS startup building expert systems; clients included Google, Microsoft,
            Dealertrack and Accenture. I was one of the first front-end engineers on a small team,
            until the company closed in 2023. The screenshots are examples of my work at Airin.
          </p>
          <ul className={styles.points}>
            <li>
              Led the front-end testing overhaul: Cypress end-to-end tests, a GitLab CI/CD pipeline,
              and a testing strategy built with our manual testers.
            </li>
            <li>Built and published Angular libraries to npm, shared across several apps.</li>
            <li>Owned code health and dependency updates for every front-end repo.</li>
            <li>
              Turned Figma designs into components and front-end architecture; wrote user stories and
              wireframes with product and design.
            </li>
            <li>Onboarded new clients and sent them daily data reports.</li>
          </ul>
          <div className={styles.viewerRow}>
            <ScreenViewer shots={AIRIN_DESKTOP} company="Airin" label="Airin desktop screenshots" />
            <ScreenViewer shots={AIRIN_MOBILE} company="Airin" variant="phone" label="Airin mobile screenshots" />
          </div>
          <p className={styles.stack}>Angular · TypeScript · Sass · Node · Firebase · GCP · Docker</p>
        </section>

        <section className={`${styles.module} ${styles.wide}`}>
          <div className={styles.moduleHead}>
            <h2>
              Avybe
              <span className={styles.meta}>Full Stack Engineer · Sep 2020 to Jan 2021 · Remote</span>
            </h2>
          </div>
          <p>Media and monetization platform for content creators. I was the third engineer.</p>
          <ul className={styles.points}>
            <li>Designed and built Follow Creator across the mobile app and the API (video below).</li>
            <li>
              Expanded video history across client and API, and improved the streaming
              platform&apos;s scalability.
            </li>
            <li>Built new designs into the app and website with product and design.</li>
          </ul>
          <ScreenViewer shots={AVYBE} company="Avybe" variant="page" />
          <iframe
            className={styles.video}
            src="https://www.youtube-nocookie.com/embed/ZDsTW-cpoRo"
            title="Avybe Follow Creator feature demo"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
          <p className={styles.stack}>React · React Native · Next.js · Django · Python · AWS</p>
        </section>

        <section className={styles.module}>
          <div className={styles.moduleHead}>
            <h2>
              Thinkful
              <span className={styles.meta}>Full Stack Apprentice · Jan to Aug 2020</span>
            </h2>
          </div>
          <p>
            Full-time apprenticeship building and testing full-stack JavaScript apps, with daily pair
            programming and mentorship from a senior engineer.
          </p>
          <div className={styles.screens}>
            <figure className={styles.screen}>
              <Image
                src={pennyThoughts}
                alt="Penny Thoughts app landing page"
                sizes="(min-width: 900px) 22rem, 90vw"
              />
              <figcaption>Penny Thoughts, a cohort project</figcaption>
            </figure>
          </div>
          <p className={styles.stack}>JavaScript · React · Node · Express · PostgreSQL · Mocha · Jest</p>
        </section>
      </div>
    </>
  );
}
