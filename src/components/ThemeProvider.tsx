"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

type ThemeContextValue = {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
  cycleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_EVENT = "soc2-lab-theme";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "light" || stored === "dark" || stored === "system") {
    return stored;
  }
  return "system";
}

function resolveMode(mode: ThemeMode): ResolvedTheme {
  return mode === "system" ? getSystemTheme() : mode;
}

function applyResolved(resolved: ResolvedTheme) {
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}

function emitThemeChange() {
  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribeTheme(onStoreChange: () => void) {
  const onChange = () => onStoreChange();
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    mq.removeEventListener("change", onChange);
  };
}

function getModeSnapshot(): ThemeMode {
  return readStoredMode();
}

function getServerModeSnapshot(): ThemeMode {
  return "system";
}

function getResolvedSnapshot(): ResolvedTheme {
  return resolveMode(readStoredMode());
}

function getServerResolvedSnapshot(): ResolvedTheme {
  return "light";
}

function writeMode(nextMode: ThemeMode) {
  const next = resolveMode(nextMode);
  window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
  applyResolved(next);
  emitThemeChange();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(
    subscribeTheme,
    getModeSnapshot,
    getServerModeSnapshot,
  );
  const resolved = useSyncExternalStore(
    subscribeTheme,
    getResolvedSnapshot,
    getServerResolvedSnapshot,
  );

  // Re-apply after React Strict Mode remount clears data-theme in development.
  useLayoutEffect(() => {
    applyResolved(resolveMode(readStoredMode()));
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    writeMode(nextMode);
  }, []);

  const cycleMode = useCallback(() => {
    const order: ThemeMode[] = ["system", "light", "dark"];
    const current = readStoredMode();
    const next = order[(order.indexOf(current) + 1) % order.length];
    writeMode(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, resolved, setMode, cycleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
