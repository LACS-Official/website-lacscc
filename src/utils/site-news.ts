/**
 * 官网动态数据源：优先读取 api-g.lacs.cc 的动态接口（honoapi 管理面板"前台内容·动态管理"维护），
 * 请求失败时降级为 public/data/news.json（本地兜底数据）。
 */
import { fetchWithRetry } from '~/utils/utils';
import newsJson from '../../public/data/news.json';

export interface NewsArticle {
  id: string;
  title: string;
  digest?: string;
  cover?: string;
  url: string;
  date?: string;
  top?: boolean;
  source?: string;
}

const NEWS_API = 'https://api-g.lacs.cc/api/info-management/news';

// API 字段归一化：top 在数据库中为 0/1，统一为 boolean
const normalize = (raw: Record<string, unknown>): NewsArticle => {
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  return {
    id: String(raw.id ?? ''),
    title: str(raw.title) || '未命名动态',
    digest: str(raw.digest),
    cover: str(raw.cover),
    url: str(raw.url) || '#',
    date: str(raw.date),
    top: raw.top === 1 || raw.top === true,
    source: str(raw.source) || '微信公众号',
  };
};

const fromLocalJson = (): NewsArticle[] => {
  const local = Array.isArray(newsJson)
    ? (newsJson as NewsArticle[])
    : ((newsJson as { articles?: NewsArticle[] })?.articles ?? []);
  return local.filter((a) => a.url);
};

// 按置顶优先 + 日期倒序
export const sortNews = (items: NewsArticle[]): NewsArticle[] =>
  items
    .slice()
    .sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0) || (b.date || '').localeCompare(a.date || ''));

// SSR 进程内缓存 60 秒：接口成功结果短缓存，失败路径不缓存（下次请求重试）
// 窗口短一些，确保后台「动态管理」更新后很快能在官网看到
let cache: { data: NewsArticle[]; at: number } | null = null;
const TTL = 60 * 1000;

export const loadSiteNews = async (): Promise<NewsArticle[]> => {
  if (cache && Date.now() - cache.at < TTL) return cache.data;
  try {
    const res = await fetchWithRetry(NEWS_API, {}, 1, 400, 4000);
    if (res && res.ok) {
      const result = (await res.json()) as { success?: boolean; data?: unknown[] };
      if (result?.success && Array.isArray(result.data)) {
        const data = result.data.map(normalize).filter((a) => a.url && a.url !== '#');
        cache = { data, at: Date.now() };
        return data;
      }
    }
  } catch {
    // 接口不可用时降级为本地数据
  }
  return fromLocalJson();
};
