export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "almanar-theme";

const THEME_CHANGE_EVENT = "almanar-theme-change";

/**
 * Executed synchronously in <head> before first paint to prevent FOUC/theme flash.
 * Respects persisted localStorage choice first, then OS prefers-color-scheme.
 */
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var mode = (stored === "dark" || stored === "light")
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
  } catch (e) {}
})();
`.trim();

export function getActiveTheme(): ThemeMode {
  if (typeof document === "undefined") {
    return "dark";
  }

  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyTheme(mode: ThemeMode, persist: boolean): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.dataset.theme = mode;
  root.style.colorScheme = mode;

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage write errors in restricted privacy contexts
    }
  }

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = getActiveTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
  return next;
}

export function subscribeToTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleMediaChange = (event: MediaQueryListEvent) => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored !== "dark" && stored !== "light") {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    } catch {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  };

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      if (event.newValue === "dark" || event.newValue === "light") {
        applyTheme(event.newValue, false);
      }
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorageChange);
  mediaQuery.addEventListener("change", handleMediaChange);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorageChange);
    mediaQuery.removeEventListener("change", handleMediaChange);
  };
}
