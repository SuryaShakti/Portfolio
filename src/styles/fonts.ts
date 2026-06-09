import {
  JetBrains_Mono,
  Instrument_Sans,
  Instrument_Serif,
  Playfair_Display,
  Space_Grotesk,
} from 'next/font/google';

/**
 * Terminal fonts — used on the terminal landing page.
 *
 * JetBrains Mono: primary mono for all terminal text, code, labels.
 * Instrument Sans: display sans for editorial section headers + body.
 * Instrument Serif: accent italic for key words ("fast", "quietly", "inevitable").
 */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
  adjustFontFallback: false,
});

export const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif-accent',
  display: 'swap',
});

/**
 * Magazine fonts — used on the magazine experience.
 *
 * Playfair Display: display serif for headlines, monograms, drop caps.
 * Space Grotesk: body grotesk for descriptions, labels.
 * JetBrains Mono is shared — same variable as terminal.
 */
export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
});
