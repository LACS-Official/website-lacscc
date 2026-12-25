import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import fontBase64 from '~/assets/fonts/og-simhei.ttf?inline';

export const prerender = false;

// 字体以 data URI 内联进产物，避免 Vercel Serverless 下找不到外部字体文件
const fontData = Buffer.from(String(fontBase64).split(',')[1] || '', 'base64');

const wrapText = (text: string, maxUnits: number, maxLines: number): string[] => {
  const lines: string[] = [];
  let line = '';
  let units = 0;
  const unitOf = (ch: string) => (/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch) ? 2 : 1);
  for (const ch of text.trim()) {
    const u = unitOf(ch);
    if (units + u > maxUnits && line) {
      lines.push(line.trim());
      if (lines.length >= maxLines) break;
      line = '';
      units = 0;
    }
    if (lines.length < maxLines) {
      line += ch;
      units += u;
    }
  }
  if (line && lines.length < maxLines) lines.push(line.trim());
  return lines;
};

export const GET: APIRoute = async ({ url }) => {
  const title = (url.searchParams.get('title') || '领创工作室 · Lead And Create Studio').slice(0, 80);
  const desc = (url.searchParams.get('desc') || '数码科技与创意内容平台').slice(0, 120);
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';
  const brand = lang === 'en' ? 'LACS · Lead And Create Studio' : '领创工作室 · LACS';
  const tagline = lang === 'en' ? 'Digital Tech & Creative Content' : '数码科技与创意内容平台';
  const subtitle = desc === tagline ? '' : desc;

  const titleLines = wrapText(title, 34, 2);
  const subtitleLines = subtitle ? wrapText(subtitle, 48, 2) : [];

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          background: 'linear-gradient(135deg, #08142b 0%, #102a5c 55%, #0a1a3a 100%)',
          color: '#ffffff',
          fontFamily: 'OGSimHei',
          padding: '68px 76px',
        },
        children: [
          // 右上角装饰光晕
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: '-160px',
                right: '-120px',
                width: '560px',
                height: '560px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(59,130,246,0) 70%)',
              },
            },
          },
          // 左下角装饰光晕
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                bottom: '-200px',
                left: '-140px',
                width: '520px',
                height: '520px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0) 70%)',
              },
            },
          },
          // 顶部品牌行
          {
            type: 'div',
            props: {
              style: { display: 'flex', alignItems: 'center', gap: '16px', zIndex: 1 },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px',
                      fontWeight: 700,
                    },
                    children: 'L',
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: { fontSize: '24px', fontWeight: 700, letterSpacing: '0.02em', color: '#e2e8f0' },
                    children: brand,
                  },
                },
              ],
            },
          },
          // 中部主标题 + 副标题
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexDirection: 'column', gap: '22px', zIndex: 1, marginTop: '18px' },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      fontSize: titleLines.length > 1 ? '62px' : '72px',
                      fontWeight: 700,
                      lineHeight: 1.22,
                      letterSpacing: '-0.01em',
                      color: '#ffffff',
                    },
                    children: titleLines.map((line) => ({
                      type: 'div',
                      props: { style: { display: 'flex' }, children: line },
                    })),
                  },
                },
                ...(subtitleLines.length
                  ? [
                      {
                        type: 'div',
                        props: {
                          style: {
                            display: 'flex',
                            flexDirection: 'column',
                            fontSize: '28px',
                            lineHeight: 1.45,
                            color: '#93c5fd',
                          },
                          children: subtitleLines.map((line: string) => ({
                            type: 'div',
                            props: { style: { display: 'flex' }, children: line },
                          })),
                        },
                      },
                    ]
                  : []),
              ],
            },
          },
          // 底部域名行
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(255,255,255,0.14)',
                paddingTop: '22px',
                zIndex: 1,
              },
              children: [
                {
                  type: 'div',
                  props: { style: { fontSize: '22px', color: '#94a3b8' }, children: tagline },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#60a5fa',
                      fontFamily: 'OGSimHei',
                    },
                    children: 'lacs.cc',
                  },
                },
              ],
            },
          },
        ],
      },
    } as unknown as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'OGSimHei', data: fontData, weight: 400, style: 'normal' }],
    }
  );

  if (url.searchParams.get('format') === 'svg') {
    return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
  }
  // satori 已将文字转为矢量路径，sharp 渲染不依赖服务器系统字体
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(png, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800',
    },
  });
};
