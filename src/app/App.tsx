import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "../components/layout/ErrorBoundary";
import { SiteIntro } from "../components/layout/SiteIntro";
import { ThemeProvider } from "../theme/ThemeProvider";
import { AppRouter } from "./router";

/** Root application shell. */
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <SiteIntro>
            <AppRouter />
          </SiteIntro>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
