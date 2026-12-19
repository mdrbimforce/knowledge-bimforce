import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';
import leja from './src/brand/tailwind-preset.cjs';

// Kleuren, letter, breekpunten en prose komen uit het Leja-stijlpakket (src/brand, een kopie
// uit leja-brain; bijwerken met brand/scripts/sync-to-site.mjs). De oude namen (navy, bf-red,
// teal-deep, ...) kent de preset nog. Breekpunten: sm 640, md 960, lg 1280.
export default {
  presets: [leja],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  plugins: [typography],
} satisfies Config;
