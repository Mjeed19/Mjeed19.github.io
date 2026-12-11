// The page GitHub shows for an address that doesn't exist. Paths start with "/" because it can be shown at any depth.
export const notFound = ({ set }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found · الصفحة غير موجودة</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/img/ball.webp">
<style>
@font-face{font-family:Archivo;src:url(/fonts/archivo.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Alexandria;src:url(/fonts/alexandria-ar.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{display:grid;place-items:center;padding:24px;background:#f2f1ed url(/img/grain.png);color:#111;font:400 18px/1.5 Archivo,Alexandria,Arial,sans-serif;text-align:center}
b{display:block;font-size:clamp(96px,22vw,180px);line-height:.9;font-weight:800;letter-spacing:-.04em}b::after{content:"";display:inline-block;width:.16em;height:.16em;margin-inline-start:.06em;border-radius:50%;background:#ff7a12}
p{margin:18px 0 0;color:#62605b}p[lang=ar]{font-family:Alexandria,Arial,sans-serif;margin-top:6px}
nav{display:flex;gap:10px;justify-content:center;margin-top:30px}
a{display:inline-flex;align-items:center;height:46px;padding:0 20px;border-radius:9px;background:#111;color:#faf7f3;text-decoration:none;font-weight:500}a+a{background:#faf7f3;color:#111;box-shadow:inset 0 0 0 1px rgba(17,17,17,.14)}a[lang=ar]{font-family:Alexandria,Arial,sans-serif}
a:focus-visible{outline:3px solid #ff7a12;outline-offset:3px}
</style>
</head>
<body>
<main><b>404</b><p>This page doesn't exist.</p><p lang="ar" dir="rtl">هذه الصفحة غير موجودة.</p><nav><a href="/">Home</a><a href="/ar.html" lang="ar">الرئيسية</a></nav></main>
</body>
</html>
`;

// Tells search engines what to read, and where the two pages are.
export const robots = (base) => `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
export const sitemap = (base, day) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[['', 'en'], ['ar.html', 'ar']].map(([path]) => `  <url>
    <loc>${base}/${path}</loc>
    <lastmod>${day}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${base}/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${base}/ar.html"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>
  </url>`).join('\n')}
</urlset>
`;
