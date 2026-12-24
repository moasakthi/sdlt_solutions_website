import { useMemo, useState, type ReactNode } from "react";
import { applyTheme, getDocumentTheme, type Theme } from "./theme";
import { ThemeContext } from "./theme-context";

type ThemeProviderProps = {
  children: ReactNode;
};

/** Provides light/dark theme state for the marketing site. */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(getDocumentTheme);

  const value = useMemo(
    () => ({
      theme,
      setTheme: (next: Theme) => {
        applyTheme(next);
        setThemeState(next);
      },
      toggleTheme: () => {
        const next = theme === "dark" ? "light" : "dark";
        applyTheme(next);
        setThemeState(next);
      },
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
