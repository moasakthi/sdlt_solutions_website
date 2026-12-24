import { useEffect } from "react";
import { siteConfig } from "../data/site";
import { getCanonicalUrl, getSeoPage, seoSite, type SeoPage } from "../seo/catalog";
import { buildJsonLd } from "../seo/jsonld";

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", href);
}

function upsertJsonLd(page: SeoPage) {
  let script = document.getElementById("sdlt-jsonld");

  if (!script) {
    script = document.createElement("script");
    script.id = "sdlt-jsonld";
    script.setAttribute("type", "application/ld+json");
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(buildJsonLd(page));
}

/** Keep title, description, canonical, social tags, and JSON-LD in sync with the route. */
export function usePageSeo(pathname: string, search = "") {
  useEffect(() => {
    const page = getSeoPage(pathname, search);
    const canonical = getCanonicalUrl(page, siteConfig.url);
    const image = `${siteConfig.url.replace(/\/$/, "")}${seoSite.image}`;
    const robots = page.robots ?? "index, follow";

    document.title = page.title;
    upsertMeta("name", "description", page.description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "googlebot", robots);
    upsertCanonical(canonical);

    upsertMeta("property", "og:title", page.title);
    upsertMeta("property", "og:description", page.description);
    upsertMeta("property", "og:type", page.ogType ?? "website");
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:site_name", seoSite.name);
    upsertMeta("property", "og:locale", seoSite.locale);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", page.title);
    upsertMeta("name", "twitter:description", page.description);
    upsertMeta("name", "twitter:image", image);

    upsertJsonLd(page);
  }, [pathname, search]);
}
