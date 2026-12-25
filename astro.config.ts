import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig } from 'astro/config';

import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import vercel from '@astrojs/vercel';
import type { AstroIntegration } from 'astro';

import astrowind from './vendor/integration';

import { readingTimeRemarkPlugin, responsiveTablesRehypePlugin, lazyImagesRehypePlugin } from './src/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  trailingSlash: 'ignore',

  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      xslURL: '/sitemap.xsl',
      serialize(item) {
        const urlStr = item.url as string;
        const parsed = new URL(urlStr);
        // 规范化路径：去掉末尾斜杠，便于中英配对
        const path = parsed.pathname.replace(/\/+$/, '') || '/';
        const isEn = path === '/en' || path.startsWith('/en/');
        const zhPath = isEn ? path.replace(/^\/en(?=\/|$)/, '') || '/' : path;
        const enPath = isEn ? path : `/en${path === '/' ? '' : path}`;
        const site = parsed.origin;
        // 与 Astro 生成的 <loc> 保持一致：首页中文不带尾斜杠
        const zhUrl = zhPath === '/' ? site : `${site}${zhPath}`;
        const enUrl = enPath === '/en' ? `${site}/en` : `${site}${enPath}`;

        // 中英互指 + x-default（指向默认语言中文），与 <loc> 规范化形式保持一致
        item.links = [
          { url: zhUrl, lang: 'zh-CN' },
          { url: enUrl, lang: 'en' },
          { url: zhUrl, lang: 'x-default' },
        ];

        const isHome = path === '/' || path === '/en';
        item.changefreq = isHome ? ChangeFreqEnum.WEEKLY : ChangeFreqEnum.MONTHLY;
        item.priority = isHome ? 1.0 : 0.8;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
    mdx(),
    react(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      CSS: true,
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  markdown: {
    remarkPlugins: [readingTimeRemarkPlugin],
    rehypePlugins: [responsiveTablesRehypePlugin, lazyImagesRehypePlugin],
  },

  vite: {
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
    ssr: {
      noExternal: ['gsap', '@gsap/react'],
    },
  },
});
