import type { APIRoute } from 'astro';
import { fetchWithRetry } from '~/utils/utils';
import { ui } from '~/utils/i18n';
import newsData from '../../../public/data/news.json';

export const prerender = false;

const API_BASE = 'https://api-g.lacs.cc/api/info-management';

interface SearchItem {
  title: string;
  desc?: string;
  url: string;
  group: 'pages' | 'projects' | 'sites' | 'media' | 'groups' | 'news';
  external?: boolean;
  keywords?: string;
}

// SSR 进程内缓存 5 分钟，避免每次打开命令面板都回源 4 个接口
let cached: { data: SearchItem[]; at: number; lang: 'zh' | 'en' } | null = null;
const TTL = 5 * 60 * 1000;

const fetchJson = async (endpoint: string): Promise<unknown[]> => {
  try {
    const res = await fetchWithRetry(`${API_BASE}/${endpoint}`, {}, 1, 400, 3000);
    if (res && res.ok) {
      const json = (await res.json()) as { success?: boolean; data?: unknown[] };
      if (json.success && Array.isArray(json.data)) return json.data;
    }
  } catch {
    // 单个接口失败不影响整体索引
  }
  return [];
};

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

const buildIndex = async (lang: 'zh' | 'en'): Promise<SearchItem[]> => {
  const dict = ui[lang] as Record<string, string>;
  const t = (key: string) => dict[key] ?? (ui.zh as Record<string, string>)[key] ?? '';
  const en = lang === 'en';
  const base = en ? '/en' : '';

  // 站内页面锚点
  const pages: SearchItem[] = [
    { title: t('nav.home'), url: en ? '/en' : '/', group: 'pages' },
    { title: t('nav.news') || t('news.title'), url: `${base}/news`, group: 'pages' },
    { title: t('section.news.title'), url: `${base}/#news`, group: 'pages' },
    { title: t('section.sites.title'), url: `${base}/#sites`, group: 'pages' },
    { title: t('section.friends.title'), url: `${base}/#friends`, group: 'pages' },
    { title: t('nav.contact'), url: `${base}/contact`, group: 'pages' },
    { title: t('contact.media.title'), url: `${base}/contact#media-platforms`, group: 'pages' },
    { title: t('contact.groups.title'), url: `${base}/contact#qun-group`, group: 'pages' },
    { title: t('nav.services'), url: `${base}/services`, group: 'pages' },
    { title: t('nav.ycsj'), url: `${base}/ycsj`, group: 'pages' },
    { title: t('nav.donate'), url: `${base}/donate`, group: 'pages' },
  ];

  // 新闻文章（半自动同步的微信公众号文章）
  interface NewsArticle {
    id: string;
    title: string;
    digest?: string;
    url: string;
    date?: string;
    top?: boolean;
  }
  const rawNews: NewsArticle[] = Array.isArray(newsData)
    ? (newsData as NewsArticle[])
    : ((newsData as { articles?: NewsArticle[] })?.articles ?? []);
  const newsItems: SearchItem[] = rawNews
    .filter((a) => a.url)
    .map((a) => ({
      title: a.title,
      desc: a.digest || a.date || '',
      url: a.url,
      group: 'news' as const,
      external: true,
      keywords: `${a.title} ${a.digest || ''} ${a.date || ''}`.toLowerCase(),
    }));

  const [projects, sites, platforms, groups] = await Promise.all([
    fetchJson('projects'),
    fetchJson('sub-sites'),
    fetchJson('media-platforms'),
    fetchJson('group-chats'),
  ]);

  const projectItems: SearchItem[] = projects.map((raw) => {
    const p = raw as Record<string, unknown>;
    const title = str(p.title);
    const desc = str(p.description);
    const platform = str(p.platform);
    const langs = Array.isArray(p.pLanguage) ? p.pLanguage.map(str).join(' ') : '';
    const link = str(p.link);
    return {
      title,
      desc: [platform, desc].filter(Boolean).join(' · '),
      url: link && link !== '#' ? link : `${base}/#projects`,
      group: 'projects',
      external: Boolean(link && link !== '#'),
      keywords: `${title} ${desc} ${platform} ${langs} ${str(p.categoryName)}`.toLowerCase(),
    };
  });

  const siteItems: SearchItem[] = sites
    .filter((raw) => (raw as Record<string, unknown>).isActive !== false)
    .map((raw) => {
      const s = raw as Record<string, unknown>;
      const name = str(s.name);
      const domain = str(s.domain);
      const url = domain ? (domain.startsWith('http') ? domain : `https://${domain}`) : `${base}/#sites`;
      return {
        title: name,
        desc: str(s.description) || str(s.category),
        url,
        group: 'sites',
        external: !!domain,
        keywords: `${name} ${str(s.description)} ${str(s.category)}`.toLowerCase(),
      };
    });

  const mediaItems: SearchItem[] = platforms.map((raw) => {
    const m = raw as Record<string, unknown>;
    const name = str(m.name);
    const link = str(m.link);
    return {
      title: name,
      desc: `${str(m.account)} ${str(m.accountId)}`.trim(),
      url: link || `${base}/contact#media-platforms`,
      group: 'media',
      external: !!link,
      keywords: `${name} ${str(m.account)} ${str(m.accountId)} ${str(m.id)}`.toLowerCase(),
    };
  });

  const groupItems: SearchItem[] = groups.map((raw) => {
    const g = raw as Record<string, unknown>;
    const name = str(g.name);
    const link = str(g.joinLink);
    const num = str(g.groupNumber);
    return {
      title: name,
      desc: `${str(g.limit)} ${num}`.trim(),
      url: link || `${base}/contact#qun-group`,
      group: 'groups',
      external: !!link,
      keywords: `${name} ${num} ${str(g.limit)}`.toLowerCase(),
    };
  });

  return [...pages, ...newsItems, ...projectItems, ...siteItems, ...mediaItems, ...groupItems];
};

export const GET: APIRoute = async ({ url, request }) => {
  const paramLang = url.searchParams.get('lang');
  const referer = request.headers.get('referer') || '';
  let refererPath = '';
  try {
    refererPath = referer ? new URL(referer).pathname : '';
  } catch {
    refererPath = '';
  }
  const lang: 'zh' | 'en' =
    paramLang === 'en' || paramLang === 'zh'
      ? paramLang
      : refererPath === '/en' || refererPath.startsWith('/en/')
        ? 'en'
        : 'zh';
  // 中英文索引分开缓存，避免串语言
  const now = Date.now();
  if (cached && now - cached.at < TTL && cached.lang === lang) {
    return new Response(JSON.stringify(cached.data), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=120' },
    });
  }
  const data = await buildIndex(lang);
  cached = { data, at: now, lang };
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=120' },
  });
};
