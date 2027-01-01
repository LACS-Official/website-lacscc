/**
 * 半自动同步公众号文章（路线 D）：
 *   node scripts/grab-article.js <文章链接> [--top]
 *   node scripts/grab-article.js --remove <文章链接>
 *
 * 抓取文章页的 og:title / og:description / og:image 与发布时间，
 * 去重后写入 public/data/news.json（top 优先，按日期倒序）。
 * 更新后提交推送，Vercel 自动重建后站点与首页 Hero 轮播即生效。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'public', 'data', 'news.json');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

function fail(msg) {
  console.error('✗ ' + msg);
  process.exit(1);
}

const args = process.argv.slice(2);
const removeMode = args[0] === '--remove';
const url = args.find((a) => !a.startsWith('--'));
const top = args.includes('--top');

if (removeMode) {
  if (!url) fail('用法: node scripts/grab-article.js --remove <文章链接>');
}

if (!removeMode && !url) {
  fail('用法: node scripts/grab-article.js <文章链接> [--top]\n      node scripts/grab-article.js --remove <文章链接>');
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  fail('链接格式不合法: ' + url);
}

if (!removeMode && !/(^|\.)qq\.com$/.test(parsed.hostname)) {
  fail('仅支持微信公众号文章链接（mp.weixin.qq.com），当前: ' + parsed.hostname);
}

function load() {
  if (!fs.existsSync(DATA_FILE)) return { updatedAt: '', articles: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(db) {
  // top 优先，再按日期倒序
  db.articles.sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0) || (b.date || '').localeCompare(a.date || ''));
  db.updatedAt = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2) + '\n', 'utf8');
}

function metaOf(html, prop) {
  const re = new RegExp(
    `<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']+)["']`,
    'i'
  );
  const m = html.match(re);
  if (m) return decode(m[1]);
  // content 在 property 之前的写法
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${prop}["']`,
    'i'
  );
  const m2 = html.match(re2);
  return m2 ? decode(m2[1]) : '';
}

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function pickDate(html, url) {
  const m = html.match(/var\s+createTime\s*=\s*['"]([^'"]+)['"]/);
  if (m) {
    const d = m[1].match(/\d{4}-\d{1,2}-\d{1,2}/);
    if (d) return d[0];
  }
  const em = html.match(/id="publish_time"[^>]*>([^<]+)</);
  if (em) {
    const m2 = em[1].match(/(\d{4})年?(\d{1,2})月?(\d{1,2})?/);
    if (m2) {
      const y = m2[1];
      const mo = m2[2].padStart(2, '0');
      const da = (m2[3] || '01').padStart(2, '0');
      return `${y}-${mo}-${da}`;
    }
  }
  // 兜底：今天
  return new Date().toISOString().slice(0, 10);
}

async function grab(target) {
  console.log('抓取中: ' + target);
  const res = await fetch(target, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' },
    redirect: 'follow',
  });
  if (!res.ok) fail('HTTP ' + res.status + '，请确认链接有效且文章未被删除');
  const html = await res.text();

  const title = metaOf(html, 'og:title') || decode((html.match(/<h1[^>]*id="activity-name"[^>]*>([\s\S]*?)<\/h1>/) || ['', ''])[1].replace(/<[^>]+>/g, ''));
  if (!title) fail('未能提取标题，请手动补录');

  let digest = metaOf(html, 'og:description') || metaOf(html, 'description');
  if (!digest) {
    const body = (html.match(/id="js_content"[\s\S]*?<\/div>/) || [''])[0].replace(/<[^>]+>/g, ' ');
    digest = decode(body).replace(/\s+/g, ' ').slice(0, 54);
  }

  const cover = metaOf(html, 'og:image') || metaOf(html, 'twitter:image');
  const date = pickDate(html, target);

  return {
    id: 'wx-' + (target.match(/[?&]sn=([^&]+)/)?.[1] || Date.now()),
    title,
    digest,
    cover,
    url: target,
    date,
    top: false,
    source: '微信公众号',
  };
}

const db = load();

if (removeMode) {
  const before = db.articles.length;
  db.articles = db.articles.filter((a) => a.url !== url);
  if (db.articles.length === before) fail('未找到该链接: ' + url);
  save(db);
  console.log('✓ 已删除，剩余 ' + db.articles.length + ' 条');
} else {
  const article = await grab(url);
  if (top) article.top = true;
  const existing = db.articles.findIndex((a) => a.url === article.url);
  if (existing >= 0) {
    db.articles[existing] = article;
    console.log('✓ 已更新现有条目');
  } else {
    db.articles.push(article);
    console.log('✓ 已追加新条目');
  }
  save(db);
  console.log(JSON.stringify(article, null, 2));
}

console.log('\n下一步：git add public/data/news.json && git commit && git push，Vercel 重建后自动生效。');
