import { useContext } from "react";
import { ThemeContext } from "./theme-context";

/** Access the current theme and toggle helpers. */
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
