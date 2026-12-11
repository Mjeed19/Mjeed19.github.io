// The picture shown when the site link is shared (WhatsApp, LinkedIn, X): 1200 × 630.
// Built from the same content as the site, so a new photo, name or title shows up here too.
import { esc } from './helpers.mjs';

export const shareCard = ({ en, ar, set, assets }) => {
  const nameEn = en.seoTitle.split(',')[0].trim();
  const nameAr = ar.seoTitle.split('،')[0].trim();
  const host = (set.siteUrl || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const [first, ...rest] = nameEn.split(' ');
  const a = (path) => esc(assets + path);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(${a('fonts/archivo.woff2')});font-weight:100 900}
@font-face{font-family:Alexandria;src:url(${a('fonts/alexandria-ar.woff2')});font-weight:100 900}
html,body{margin:0}body{width:1200px;height:630px;overflow:hidden;background:#f2f1ed url(${a('img/grain.png')});font-family:Archivo,sans-serif;color:#111;position:relative}
.txt{position:absolute;left:72px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;width:590px}
.ar{font-family:Alexandria;font-size:30px;font-weight:600;color:#ff7a12;direction:rtl;text-align:left;margin-bottom:14px}
h1{margin:0;font-size:76px;line-height:.92;font-weight:800;letter-spacing:-.03em;text-transform:uppercase}
.role{margin-top:22px;font-size:34px;font-weight:500;letter-spacing:-.02em}
.url{margin-top:44px;display:inline-flex;align-self:flex-start;align-items:center;gap:12px;background:#111;color:#faf7f3;border-radius:12px;padding:14px 22px;font-size:26px;font-weight:600;letter-spacing:-.01em}
.url i{width:12px;height:12px;border-radius:50%;background:#ff7a12}
.card{position:absolute;right:72px;top:63px;width:440px;height:504px;border-radius:26px;overflow:hidden;background:#f57a1c;box-shadow:0 30px 60px rgba(80,35,0,.22)}
.card img{width:100%;height:100%;object-fit:cover}
.s{position:absolute;background-size:600% 600%}
.n{width:96px;height:96px;background-image:url(${a('img/neuron.webp')});background-position:20% 0%;left:22px;top:30px}
.c{width:74px;height:74px;background-image:url(${a('img/cube.webp')});background-position:40% 0%;right:470px;bottom:40px}
</style></head><body>
<i class="s n"></i>
<div class="txt"><div class="ar">${esc(nameAr)}</div><h1>${esc(first)}${rest.length ? `<br>${esc(rest.join(' '))}` : ''}</h1><div class="role">${esc(en.hero.title)}</div>${host ? `<div class="url"><i></i>${esc(host)}</div>` : ''}</div>
<div class="card"><img src="${a(set.photo)}" alt=""></div><i class="s c"></i>
</body></html>`;
};
