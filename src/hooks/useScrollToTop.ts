import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Reset scroll position on route change, or move to a hash target when present. */
export function useScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1);
    let attempts = 0;
    let timer = 0;

    // Lazy routes may not have mounted the target section on the first paint.
    const scrollToHash = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      attempts += 1;
      if (attempts < 20) {
        timer = window.setTimeout(scrollToHash, 50);
        return;
      }

      window.scrollTo(0, 0);
    };

    scrollToHash();
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);
}
