import { Outlet, useLocation } from "react-router-dom";
import { useAnalyticsPageView } from "../../hooks/useAnalyticsPageView";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import { Footer } from "./Footer";
import { Header } from "./Header";
import styles from "./PageLayout.module.css";

/** Shared chrome for every public page. */
export function PageLayout() {
  const { pathname } = useLocation();
  useScrollToTop();
  useAnalyticsPageView();

  return (
    <div className={styles.layout}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className={styles.main} key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
