import { Barlow_Condensed, IBM_Plex_Sans, Space_Mono } from 'next/font/google';

// Self-hosted at build time by next/font: no request to Google from visitors,
// and no layout shift while fonts load.

// Screen-printed panel labels: headings, nav, switch legends.
export const labelFont = Barlow_Condensed({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-label',
  display: 'swap',
});

// Body copy.
export const bodyFont = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

// Small captions and stack lines, like the fine print on a rear panel.
export const monoFont = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const fontVariables = [labelFont.variable, bodyFont.variable, monoFont.variable].join(' ');
