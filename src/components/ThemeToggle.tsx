"use client";

import { useTheme, type ThemeMode } from "./ThemeProvider";

const LABELS: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 1.5v1.75M8 12.75V14.5M1.5 8h1.75M12.75 8H14.5M3.22 3.22l1.24 1.24M11.54 11.54l1.24 1.24M12.78 3.22l-1.24 1.24M4.46 11.54l-1.24 1.24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.5 9.1A5.75 5.75 0 0 1 6.9 2.5 5.9 5.9 0 1 0 13.5 9.1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="8.5" rx="1.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ThemeToggle() {
  const { mode, cycleMode } = useTheme();
  const Icon = mode === "dark" ? MoonIcon : mode === "light" ? SunIcon : SystemIcon;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={cycleMode}
      aria-label={`Color theme: ${LABELS[mode]}. Click to change.`}
      title={`Theme: ${LABELS[mode]}`}
      suppressHydrationWarning
    >
      <Icon />
      <span className="theme-toggle-label" suppressHydrationWarning>
        {LABELS[mode]}
      </span>
    </button>
  );
}
