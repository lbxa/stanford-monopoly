import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';

// The course builds app/ separately. Only a public build has a canonical URL.
function sharingTags(site) {
  if (!site) return [];
  const url = new URL(site);
  const image = new URL('stanford.webp',url);
  return [
    {tag:'link',attrs:{rel:'canonical',href:url.href}},
    {tag:'meta',attrs:{property:'og:url',content:url.href}},
    {tag:'meta',attrs:{property:'og:image',content:image.href}},
    {tag:'meta',attrs:{property:'og:image:alt',content:'Stanford Monopoly board. What should you buy? Four million simulated rolls.'}},
    {tag:'meta',attrs:{name:'twitter:card',content:'summary_large_image'}},
  ];
}

export default defineConfig({
  // No client-side routes. Missing images and pages must return 404.
  appType: 'mpa',
  base: './',
  plugins: [react(), {
    name: 'campus-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html,context) {
        // Bun 1.3 treats a multi-width srcset as a single filename. Keep
        // its src fallback and let Vite resolve all three responsive URLs.
        return {
          html: html.replace('data-srcset=', 'srcset='),
          tags: context.server ? [] : sharingTags(process.env.SITE_URL),
        };
      },
    },
  }],
  resolve: {alias: [
    {find:'@',replacement:fileURLToPath(new URL('./dev',import.meta.url))},
    // Bun imports GLSL as text. Ask Vite for the same shader source.
    {find:/\.glsl$/,replacement:'.glsl?raw'},
  ]},
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Cache Three's math and geometry independently of the campus model.
          if (id.endsWith('/three/build/three.core.js')) return 'three-core';
          if (id.endsWith('/app/tableSounds.json')) return 'table-sounds';
          if (id.endsWith('/dev/baySounds.json')) return 'bay-sounds';
        },
      },
    },
  },
});
