export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "sdlt-theme";

/** Read the theme already applied by the boot script in index.html. */
export function getDocumentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

/** Persist and apply the selected color theme. */
export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}
