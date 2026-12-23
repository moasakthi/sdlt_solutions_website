import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "../ui/Button";
import styles from "./ErrorBoundary.module.css";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

/** Catches render errors and shows a recoverable fallback. */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.fallback}>
          <h1>Something went wrong</h1>
          <p>Please refresh the page or return home and try again.</p>
          <div className={styles.actions}>
            <Button onClick={this.handleReset}>Try again</Button>
            <Button to="/" variant="ghost">
              Go home
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
