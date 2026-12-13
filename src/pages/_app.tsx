import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Layout from '@/components/layout';
import { fontVariables } from '@/utils/fonts';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Andrew Durrant, Product Engineer" />
        <meta
          property="og:description"
          content="Product engineer who starts with the people using the software and ships the whole feature."
        />
        <meta property="og:url" content="https://www.andrewdurrant.com/" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={fontVariables}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  );
}
