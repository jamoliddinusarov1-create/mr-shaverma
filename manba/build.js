// Mr. Shaverma — yig'uvchi skript (build).
// Ishga tushirish: npm run build   →  natija ../sayt papkasida (serverga shu yuklanadi)
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const { minify: minifyHtml } = require("html-minifier-terser");
const { optimize: svgo } = require("svgo");
const { SITE, CONTACT, RIBBON, MENU } = require("./src/config.js");
const CREDITS = require("./src/credits.json");

const SRC = path.join(__dirname, "src");
const OUT = path.join(__dirname, "..", "sayt");
const read = f => fs.readFileSync(path.join(SRC, f), "utf8");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = n => n.toLocaleString("ru-RU").replace(/\s/g, " ");

const ALL = MENU.flatMap(c => c.items.map(it => ({ ...it, cat: c.cat })));

// ---------- HTML bo'laklari ----------
const tabsHtml =
  `<button class="tab active" data-f="all">⭐ Hammasi <small>${ALL.length}</small></button>` +
  MENU.map(c => `<button class="tab" data-f="${esc(c.cat)}">${c.emoji} ${esc(c.cat)} <small>${c.items.length}</small></button>`).join("");

const cardHtml = (it, i) => {
  const badge = it.badge ? `<span class="badge ${it.badgeType || ""}">${esc(it.badge)}</span>` : "";
  const price = it.sizes
    ? `<div class="price">${fmt(it.sizes[0][1])}<small>dan</small></div>`
    : `<div class="price">${fmt(it.price)}<small>so'm</small></div>`;
  const specs = it.sizes
    ? `<div class="sizes">${it.sizes.map(s => `<div class="size"><span>${esc(s[0])}</span><b>${fmt(s[1])}</b><em>${esc(s[2])}</em></div>`).join("")}</div>`
    : `<div class="specs"><span class="spec">⚖️ ${esc(it.weight)}</span><span class="spec">📏 ${esc(it.length)}</span></div>`;
  return `<article class="item c-${esc(it.cat)}" data-cat="${esc(it.cat)}" style="animation-delay:${(i % 8) * 40}ms">` +
    `<div class="item-img"><img src="${esc(it.img)}" alt="${esc(it.name)}" width="400" height="300" loading="lazy" decoding="async">${badge}</div>` +
    `<div class="item-body"><div class="item-top"><h3>${esc(it.name)}</h3>${price}</div><p>${esc(it.desc)}</p>${specs}</div></article>`;
};
const menuHtml = ALL.map(cardHtml).join("");

// Rasmlar mualliflari — faqat saytda hali ishlatilayotgan suratlar ko'rsatiladi
const usedImgs = new Set(MENU.flatMap(c => c.items.map(it => it.img)));
const credits = CREDITS.filter(c => usedImgs.has(c.img));
const creditsHtml = credits.length ? `<details class="credits"><summary>📷 Rasmlar manbasi</summary><ul>${credits.map(c =>
  `<li>${esc(ALL.find(it => it.img === c.img).name)}: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.author || "muallif")}</a>, ` +
  (c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)) +
  ` · Wikimedia Commons</li>`).join("")}</ul></details>` : "";

const ribbonRow = RIBBON.map(w => `<span>${esc(w)}</span>`).join("");
const ribbonHtml = ribbonRow.repeat(4);

const { lat, lon } = SITE.geo;
const mapEmbed = `https://yandex.uz/map-widget/v1/?ll=${lon}%2C${lat}&z=17&pt=${lon}%2C${lat}%2Cpm2rdl&lang=uz_UZ`;

const minPrice = it => (it.sizes ? it.sizes[0][1] : it.price);
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: SITE.name,
  url: SITE.url,
  image: SITE.url + "og.jpg",
  logo: SITE.url + "images/logo.webp",
  telephone: CONTACT.phone1,
  servesCuisine: ["Shaurma", "Hot-dog", "Burger"],
  priceRange: `${fmt(Math.min(...ALL.map(minPrice)))}–${fmt(Math.max(...ALL.map(it => it.sizes ? it.sizes.at(-1)[1] : it.price)))} so'm`,
  address: { "@type": "PostalAddress", streetAddress: SITE.addressShort, addressLocality: SITE.city, addressCountry: "UZ" },
  geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lon },
  hasMap: SITE.yandexLink,
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: SITE.opens, closes: SITE.closes }],
  sameAs: [CONTACT.instagram],
  hasMenu: { "@type": "Menu", hasMenuSection: MENU.map(c => ({ "@type": "MenuSection", name: c.cat,
    hasMenuItem: c.items.map(it => ({ "@type": "MenuItem", name: it.name, description: it.desc,
      offers: { "@type": "Offer", price: minPrice(it), priceCurrency: "UZS" } })) })) },
};

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const css = (await esbuild.transform(read("fonts.css") + read("style.css"), { loader: "css", minify: true })).code;
  const js = (await esbuild.transform(read("app.js"), { loader: "js", minify: true, target: "es2019" })).code;

  let html = read("template.html");
  const vars = {
    CSS: css, JS: js, TABS: tabsHtml, MENU: menuHtml, RIBBON: ribbonHtml,
    MAP_EMBED: esc(mapEmbed), MAP_LINK: esc(SITE.yandexLink), YEAR: String(new Date().getFullYear()),
    ADDRESS: esc(SITE.address), CREDITS: creditsHtml, SITE_URL: SITE.url,
    JSONLD: `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  };
  html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
  // Telefon va havolalar HTML'ga to'g'ridan-to'g'ri yoziladi (JavaScript'siz ham ishlaydi)
  html = html.replace(/data-call="(\w+)" href="#"/g, (m, k) => `data-call="${k}" href="tel:${CONTACT[k]}"`);
  html = html.replace(/data-link="(\w+)" href="#"/g, (m, k) => `data-link="${k}" href="${esc(CONTACT[k])}"`);
  if (/\{\{\w+\}\}|href="#"(?! class)/.test(html.replace(/<a href="#" class="brand">/, ""))) console.warn("⚠️  To'ldirilmagan joy qoldi");

  html = await minifyHtml(html, { collapseWhitespace: true, conservativeCollapse: true, removeComments: true,
    removeRedundantAttributes: true, minifyJS: false, minifyCSS: false, sortAttributes: true });
  fs.writeFileSync(path.join(OUT, "index.html"), html);

  // Rasmlar va shriftlar
  const copyDir = (from, to) => {
    fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(from)) {
      const a = path.join(from, f), b = path.join(to, f);
      if (fs.statSync(a).isDirectory()) copyDir(a, b);
      else if (f.endsWith(".svg")) fs.writeFileSync(b, svgo(fs.readFileSync(a, "utf8"), { multipass: true }).data);
      else fs.copyFileSync(a, b);
    }
  };
  copyDir(path.join(SRC, "images"), path.join(OUT, "images"));
  copyDir(path.join(SRC, "fonts"), path.join(OUT, "fonts"));
  for (const f of ["og.jpg", "_headers", ".htaccess"]) if (fs.existsSync(path.join(SRC, f))) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE.url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`);

  // Hisobot
  const size = p => fs.statSync(p).isDirectory() ? fs.readdirSync(p).reduce((a, f) => a + size(path.join(p, f)), 0) : fs.statSync(p).size;
  const kb = b => (b / 1024).toFixed(1) + " KB";
  const gz = require("zlib").gzipSync(html).length;
  console.log(`✅ Tayyor: ${OUT}`);
  console.log(`   index.html: ${kb(html.length)} (gzip: ${kb(gz)})`);
  console.log(`   rasmlar: ${kb(size(path.join(OUT, "images")))}, shriftlar: ${kb(size(path.join(OUT, "fonts")))}`);
  console.log(`   jami: ${kb(size(OUT))}`);
})().catch(e => { console.error(e); process.exit(1); });
