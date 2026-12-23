import { useEffect } from "react";
import { siteConfig } from "../data/site";

/** Keep the browser tab title in sync with the current page. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  }, [title]);
}
