import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import site from './site.config.json' with { type: 'json' };
import { publicationPlugins } from './src/lib/publication-html.mjs';

export default defineConfig({
  output: 'static',
  site: site.siteUrl,
  trailingSlash: 'always',
  markdown: { processor: unified({ rehypePlugins: publicationPlugins }) },
});
