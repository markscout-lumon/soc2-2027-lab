"use client";

import { Desktop, Moon, Sun } from "@phosphor-icons/react";
import { useTheme, type ThemeMode } from "./ThemeProvider";

const LABELS: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

export function ThemeToggle({ className }: { className?: string }) {
  const { mode, cycleMode } = useTheme();
  const Icon = mode === "dark" ? Moon : mode === "light" ? Sun : Desktop;

  return (
    <button
      type="button"
      className={["theme-toggle", className].filter(Boolean).join(" ")}
      onClick={cycleMode}
      aria-label={`Color theme: ${LABELS[mode]}. Click to change.`}
      title={`Theme: ${LABELS[mode]}`}
      suppressHydrationWarning
    >
      <Icon size={16} weight="regular" aria-hidden="true" />
      <span className="theme-toggle-label" suppressHydrationWarning>
        {LABELS[mode]}
      </span>
    </button>
  );
}
