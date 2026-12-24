import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const seo = JSON.parse(readFileSync(join(root, "src/seo/pages.json"), "utf8"));
const template = readFileSync(join(dist, "index.html"), "utf8");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function canonicalFor(page) {
  if (page.path === "/404") {
    return `${seo.siteUrl}/`;
  }

  return `${seo.siteUrl}${page.path === "/" ? "/" : page.path}`;
}

function upsertTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace("</head>", `    ${replacement}\n  </head>`);
}

/** Stamp unique crawl tags into a copy of the built SPA shell. */
function renderPage(page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const canonical = canonicalFor(page);
  const image = `${seo.siteUrl}${seo.defaultImage}`;
  const robots = page.robots ?? "index, follow";
  const ogType = page.ogType ?? "website";
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = upsertTag(
    html,
    /<meta\s+name="description"[\s\S]*?>/,
    `<meta name="description" content="${description}" />`,
  );
  html = upsertTag(html, /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, `<meta name="robots" content="${robots}" />`);
  html = upsertTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  html = upsertTag(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  html = upsertTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`,
  );
  html = upsertTag(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`);
  html = upsertTag(html, /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${ogType}" />`);
  html = upsertTag(html, /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`);
  html = upsertTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = upsertTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}" />`,
  );

  const noscript = `<noscript><main><h1>${title}</h1><p>${description}</p></main></noscript>`;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": ogType === "article" ? "Article" : "WebPage",
    name: page.title,
    description: page.description,
    url: canonical,
    isPartOf: { "@type": "WebSite", name: seo.siteName, url: seo.siteUrl },
    publisher: { "@type": "Organization", name: seo.siteName, url: seo.siteUrl },
  });
  html = html.replace(
    "</head>",
    `    <script id="sdlt-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`,
  );
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript}`);
  return html;
}

function writeRouteHtml(page) {
  const html = renderPage(page);
  if (page.path === "/") {
    writeFileSync(join(dist, "index.html"), html);
    return;
  }

  const folder = join(dist, page.path.slice(1));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), html);
}

const prerenderPages = seo.pages.filter((page) => !page.path.includes("?") && page.path !== "/404");
prerenderPages.forEach(writeRouteHtml);

const sitemapUrls = seo.pages
  .filter((page) => page.sitemap)
  .map((page) => {
    const loc = canonicalFor(page);
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  })
  .join("\n");

writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
);

writeFileSync(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${seo.siteUrl}/sitemap.xml\n`,
);

console.log(`Prerendered ${prerenderPages.length} routes, sitemap, and robots.txt`);
