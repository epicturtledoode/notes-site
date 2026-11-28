// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  fonts: [
    {provider: fontProviders.google(),
      name: "IBM Plex Serif",
      cssVariable: "--font-ibm-plex-serif",
      styles: ["normal", "italic"] 
    },
    {provider: fontProviders.google(),
      name: "IBM Plex Mono",
      cssVariable: "--font-ibm-plex-mono",
      weights: [400,600], 
    },
  ],
});