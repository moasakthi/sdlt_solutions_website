import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { PageLoader } from "../components/ui/PageLoader";

// Route-level code splitting keeps the first load small.
const HomePage = lazy(() => import("../pages/HomePage"));
const ServicesPage = lazy(() => import("../pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("../pages/ServiceDetailPage"));
const IndustriesPage = lazy(() => import("../pages/IndustriesPage"));
const IndustryDetailPage = lazy(() => import("../pages/IndustryDetailPage"));
const InsightsPage = lazy(() => import("../pages/InsightsPage"));
const InsightDetailPage = lazy(() => import("../pages/InsightDetailPage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const LeadershipPage = lazy(() => import("../pages/LeadershipPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));
const PrivacyPage = lazy(() => import("../pages/PrivacyPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

/** Keep older /services/:slug URLs working after the Solutions rename. */
function RedirectServiceSlug() {
  const { slug = "" } = useParams();
  return <Navigate to={`/solutions/${slug}`} replace />;
}

/** Application routes for the static marketing site. */
export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<ServicesPage />} />
          <Route path="/solutions/:slug" element={<ServiceDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/leadership" element={<LeadershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/services" element={<Navigate to="/solutions" replace />} />
          <Route path="/services/:slug" element={<RedirectServiceSlug />} />
          <Route path="/products" element={<Navigate to="/solutions" replace />} />
          <Route path="/products/:slug" element={<Navigate to="/solutions" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
