<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>站点地图 · lacs.cc</title>
        <style>
          :root { color-scheme: light; }
          * { box-sizing: border-box; }
          body { margin: 0; padding: 40px 24px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background: #f7f8fa; color: #1f2937; }
          .wrap { max-width: 960px; margin: 0 auto; }
          h1 { font-size: 24px; margin: 0 0 6px; }
          p.sub { margin: 0 0 24px; color: #6b7280; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,.04); }
          th, td { text-align: left; padding: 12px 16px; border-bottom: 1px solid #f0f1f3; font-size: 14px; }
          th { background: #fafbfc; color: #6b7280; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; }
          tr:last-child td { border-bottom: none; }
          a { color: #1781ff; text-decoration: none; }
          a:hover { text-decoration: underline; }
          .tag { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: #eaf3ff; color: #1781ff; margin: 2px 4px 2px 0; }
          .muted { color: #9ca3af; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>站点地图 · Sitemap</h1>
          <p class="sub">领创工作室官网 lacs.cc — 共 <xsl:value-of select="count(//s:loc)"/> 条地址</p>
          <table>
            <thead>
              <tr>
                <th>页面地址</th>
                <th>语言版本 (hreflang)</th>
                <th>更新时间</th>
                <th>更新频率</th>
                <th>权重</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="//s:url">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td>
                    <xsl:for-each select="xhtml:link">
                      <span class="tag"><xsl:value-of select="@hreflang"/>: <xsl:value-of select="@href"/></span>
                    </xsl:for-each>
                  </td>
                  <td class="muted"><xsl:value-of select="s:lastmod"/></td>
                  <td class="muted"><xsl:value-of select="s:changefreq"/></td>
                  <td class="muted"><xsl:value-of select="s:priority"/></td>
                </tr>
              </xsl:for-each>
              <xsl:for-each select="//s:sitemap">
                <tr>
                  <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
                  <td colspan="4" class="muted">Sitemap 索引文件</td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
