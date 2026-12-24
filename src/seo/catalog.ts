import pagesFile from "./pages.json";

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
  robots?: string;
  sitemap?: boolean;
};

type SeoFile = {
  siteName: string;
  siteUrl: string;
  defaultImage: string;
  locale: string;
  pages: SeoPage[];
};

const seoFile = pagesFile as SeoFile;

export const seoSite = {
  name: seoFile.siteName,
  url: seoFile.siteUrl,
  image: seoFile.defaultImage,
  locale: seoFile.locale,
} as const;

export const seoPages = seoFile.pages;

const pagesByPath = new Map(seoPages.map((page) => [page.path, page]));

/** Drop a trailing slash so /about and /about/ share one SEO record. */
export function normalizePath(pathname: string) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

/** Resolve unique title, description, and robots rules for the current URL. */
export function getSeoPage(pathname: string, search = ""): SeoPage {
  const path = normalizePath(pathname);
  const query = search.startsWith("?") ? search : search ? `?${search}` : "";
  const exact = pagesByPath.get(`${path}${query}`);
  if (exact) {
    return exact;
  }

  return pagesByPath.get(path) ?? pagesByPath.get("/404")!;
}

export function getCanonicalUrl(page: SeoPage, siteUrl = seoSite.url) {
  const origin = siteUrl.replace(/\/$/, "");
  if (page.path === "/404") {
    return `${origin}/`;
  }

  return `${origin}${page.path === "/" ? "/" : page.path}`;
}

export function getSitemapPages() {
  return seoPages.filter((page) => page.sitemap);
}
