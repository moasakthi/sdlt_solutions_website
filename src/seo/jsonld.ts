import { leaders } from "../data/leadership";
import { siteConfig } from "../data/site";
import { getCanonicalUrl, seoSite, type SeoPage } from "./catalog";

type JsonLd = Record<string, unknown>;

function organizationNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": `${seoSite.url}/#organization`,
    name: seoSite.name,
    url: seoSite.url,
    logo: `${seoSite.url}/brand/logo-dark.png`,
    image: `${seoSite.url}${seoSite.image}`,
    email: siteConfig.email,
    description:
      "SDLT Solutions designs and ships AI and data systems, Forward Deployed Engineering, and cloud on AWS, Azure, and GCP.",
  };
}

function websiteNode(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": `${seoSite.url}/#website`,
    name: seoSite.name,
    url: seoSite.url,
    publisher: { "@id": `${seoSite.url}/#organization` },
    inLanguage: "en",
  };
}

function breadcrumbNode(page: SeoPage): JsonLd | null {
  if (page.path === "/" || page.path === "/404") {
    return null;
  }

  const crumbs = [{ name: "Home", path: "/" }];
  const segments = page.path.split("?")[0].split("/").filter(Boolean);
  let current = "";

  segments.forEach((segment, index) => {
    current += `/${segment}`;
    const isLast = index === segments.length - 1;
    crumbs.push({
      name: isLast ? page.title.replace(" | SDLT Solutions", "") : labelForSegment(segment),
      path: current,
    });
  });

  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${seoSite.url}${crumb.path === "/" ? "/" : crumb.path}`,
    })),
  };
}

function labelForSegment(segment: string) {
  const labels: Record<string, string> = {
    solutions: "Solutions",
    industries: "Industries",
    insights: "Insights",
    about: "About",
    leadership: "Leadership",
    contact: "Contact",
    privacy: "Privacy",
    telecom: "Telecom",
  };

  return labels[segment] ?? segment;
}

/** Build JSON-LD for the current page without inventing ratings, addresses, or phone numbers. */
export function buildJsonLd(page: SeoPage): JsonLd {
  const url = getCanonicalUrl(page);
  const graph: JsonLd[] = [organizationNode(), websiteNode()];
  const crumbs = breadcrumbNode(page);
  if (crumbs) {
    graph.push(crumbs);
  }

  graph.push({
    "@type": page.ogType === "article" ? "Article" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": `${seoSite.url}/#website` },
    about: { "@id": `${seoSite.url}/#organization` },
    inLanguage: "en",
  });

  if (page.path.startsWith("/solutions/") && page.path !== "/solutions") {
    graph.push({
      "@type": "Service",
      name: page.title.replace(" | SDLT Solutions", ""),
      description: page.description,
      provider: { "@id": `${seoSite.url}/#organization` },
      url,
    });
  }

  if (page.path === "/about/leadership") {
    graph.push({
      "@type": "ItemList",
      name: "SDLT Solutions leadership",
      itemListElement: leaders.map((leader, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Person",
          name: leader.name,
          jobTitle: leader.role,
          worksFor: { "@id": `${seoSite.url}/#organization` },
          ...(leader.linkedinUrl ? { sameAs: [leader.linkedinUrl] } : {}),
          ...(leader.photo ? { image: `${seoSite.url}${leader.photo}` } : {}),
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
