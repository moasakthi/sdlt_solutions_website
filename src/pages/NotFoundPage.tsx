import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./NotFoundPage.module.css";

/** In-app fallback for unknown routes. */
export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <section className={styles.page}>
      <Container>
        <p className={styles.eyebrow}>404</p>
        <h1>Page not found</h1>
        <p>The page you requested is not available.</p>
        <Button to="/">Back to home</Button>
      </Container>
    </section>
  );
}
