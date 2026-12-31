import { globSync } from 'node:fs';

import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { getSlugs } from 'fumadocs-core/source';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { defineConfig } from 'vite';

import { analytics } from './plugins/analytics.ts';
import { iconCatalog } from './plugins/icon-catalog.ts';
import { notices } from './plugins/notices.ts';

const base = process.env.SITE_BASE_PATH || '/';

// The gallery draws icons with @soundor/icons' browser implementation, which
// Vite selects by default (the package's `default` export condition): no
// resolver configuration, and no Soundor runtime.
export default defineConfig({
  base,
  plugins: [
    analytics(),
    notices(),
    iconCatalog(),
    fumadocsMdx(),
    tailwindcss(),
    tanstackStart({
      router: { basepath: base },
      pages: [
        // GitHub Pages serves this file for missing URLs.
        { path: '/404', prerender: { outputPath: '/404.html' } },
        { path: '/search-index.json' },
        { path: '/sitemap.xml' },
        { path: '/llms.txt' },
        { path: '/llms-full.txt' },
        ...globSync('**/*.{md,mdx}', { cwd: 'content/docs' }).map((file) => ({
          path: `${['', 'docs', ...getSlugs(file)].join('/')}.md`,
        })),
      ],
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // /browse?c=… and the like are one page: the gallery reads the URL in
        // the browser.
        filter: ({ path }) =>
          !path.includes('?') && !path.includes('/licenses/'),
      },
    }),
    react(),
  ],
  build: {
    // Material Symbols' variants are chunks of 1–2 MB, loaded on demand.
    chunkSizeWarningLimit: 2600,
  },
});
