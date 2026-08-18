import { getPermalink } from './utils/permalinks';
import type { Lang } from './utils/i18n';

export const getHeaderData = (lang: Lang = 'zh') => {
  const isEn = lang === 'en';
  const prefix = isEn ? '/en' : '';

  return {
    links: [
      {
        text: isEn ? 'Home' : '首页',
        href: isEn ? '/en' : getPermalink('/'),
        icon: 'tabler:home',
      },
      {
        text: isEn ? 'Projects' : '项目展示',
        href: isEn ? '/en#projects' : '/#projects',
        icon: 'tabler:apps',
      },
      {
        text: isEn ? 'Services' : '外包服务',
        href: `${prefix}/services`,
        icon: 'tabler:tools',
      },
      {
        text: isEn ? 'About' : '关于我们',
        href: isEn ? '/en#about' : '/#about',
        icon: 'tabler:info-circle',
      },
      {
        text: isEn ? 'Contact' : '联系我们',
        href: `${prefix}/contact`,
        icon: 'tabler:mail',
      },
      {
        text: isEn ? 'Flash Tool' : '远程刷机',
        href: `${prefix}/ycsj`,
        icon: 'tabler:device-mobile',
      },
      {
        text: isEn ? 'Donate' : '捐赠我们',
        href: `${prefix}/donate`,
        icon: 'tabler:heart',
      },
    ],
    actions: [],
  };
};

export const headerData = getHeaderData('zh');

export const getFooterData = (lang: Lang = 'zh') => {
  const isEn = lang === 'en';
  return {
    links: [],
    secondaryLinks: [],
    socialLinks: [],
    footNote: `
      <div class="flex flex-col lg:flex-row items-center justify-between gap-6 py-6 border-t border-black/[0.04] dark:border-white/[0.06]">
        <!-- 版权信息 -->
        <div class="text-center lg:text-left">
          <span class="text-xs font-normal text-slate-500 dark:text-slate-400">
            © 2020-2026
            <span class="font-medium text-slate-800 dark:text-slate-200">
              ${isEn ? 'Lead And Create Studio' : '领创工作室'}
            </span>
            ${isEn ? '· All Rights Reserved' : '(Lead And Create Studio) · 保留所有权利'}
          </span>
        </div>

        <!-- 备案信息与链接 -->
        <div class="flex flex-wrap items-center justify-center gap-2 text-xs">
          <!-- ICP备案 -->
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-slate-600 dark:text-slate-300 transition-all"
            aria-label="查看ICP备案信息"
          >
            <svg class="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"></path>
            </svg>
            <span>辽ICP备2025056705号-1</span>
          </a>

          <!-- 公安网备 -->
          <a
            href="https://beian.mps.gov.cn/#/query/webSearch?code=21122402000219"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-slate-600 dark:text-slate-300 transition-all"
            aria-label="查看公安网备案信息"
          >
            <svg class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
            </svg>
            <span>辽公网安备21122402000219号</span>
          </a>

          <!-- 网站地图 -->
          <a
            href="https://www.lacs.cc/sitemap-0.xml"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-slate-600 dark:text-slate-300 transition-all"
          >
            <span>${isEn ? 'Sitemap' : '网站地图'}</span>
          </a>
        </div>
      </div>
    `,
  };
};

export const footerData = getFooterData('zh');
