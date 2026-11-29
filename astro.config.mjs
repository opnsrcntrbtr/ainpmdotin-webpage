import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { PAGE_UPDATED } from './src/data/updated.mjs';

// Real "last modified" dates for the sitemap, so crawlers can trust them.
// Articles: read from frontmatter. Other pages: set here when their content changes.
const lastmod = { ...PAGE_UPDATED };
const dir = './src/content/articles';
for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const m = readFileSync(`${dir}/${f}`, 'utf8').match(/^updatedDate:\s*(\S+)/m);
  if (m) lastmod[`/articles/${f.replace(/\.md$/, '')}/`] = m[1];
}

// https://astro.build/config
export default defineConfig({
  // Pages that moved. Static builds write a forwarding page at each old address.
  redirects: {
    '/work/compliance-detective/': '/work/compliance-jasoos/',
    '/work/artifacts/compliance-detective/': '/work/artifacts/compliance-jasoos/',
  },
  site: 'https://ainpm.in',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Utility pages that must not be indexed
      filter: (page) => !page.includes('/kite/') && !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (lastmod[path]) item.lastmod = new Date(lastmod[path]).toISOString();
        return item;
      },
    }),
  ],
});
