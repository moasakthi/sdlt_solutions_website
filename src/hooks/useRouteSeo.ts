import { useLocation } from "react-router-dom";
import { usePageSeo } from "./usePageSeo";

/** Apply the SEO record that matches the current route. */
export function useRouteSeo() {
  const { pathname, search } = useLocation();
  usePageSeo(pathname, search);
}
