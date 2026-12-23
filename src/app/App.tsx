import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "../components/layout/ErrorBoundary";
import { AppRouter } from "./router";

/** Root application shell. */
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
