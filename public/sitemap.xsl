<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap — Let Us Simulation</title>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #fafafa; color: #09090b; }
          .wrap { max-width: 1080px; margin: 0 auto; }
          h1 { font-size: 1.5rem; margin: 0 0 0.4rem; }
          p { color: #52525b; margin: 0 0 1.5rem; font-size: 0.95rem; }
          table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; }
          th, td { text-align: left; padding: 0.65rem 0.9rem; border-bottom: 1px solid #e4e4e7; font-size: 0.88rem; }
          th { background: #f4f4f5; font-weight: 600; color: #27272a; }
          tr:hover td { background: #f8fafc; }
          a { color: #0284c7; text-decoration: none; word-break: break-all; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>Let Us Simulation — XML Sitemap</h1>
          <p>
            Total indexed URLs: <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong>
            (across 16 languages; hreflang alternates are declared in HTML).
          </p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>URL</th>
                <th>Priority</th>
                <th>Last Modified</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td><xsl:value-of select="sitemap:priority"/></td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
