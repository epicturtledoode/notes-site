// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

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
  markdown: {
    processor: unified({
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex]
    }),
  }
});