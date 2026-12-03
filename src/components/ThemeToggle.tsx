"use client";

import { Desktop, Moon, Sun } from "@phosphor-icons/react";
import { useTheme, type ThemeMode } from "./ThemeProvider";

const OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function ThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { mode, setMode } = useTheme();
  const Icon = mode === "dark" ? Moon : mode === "light" ? Sun : Desktop;

  return (
    <label className={["theme-select", className].filter(Boolean).join(" ")}>
      {compact ? null : <span className="theme-select-label">Appearance</span>}
      <span className="theme-select-control">
        <Icon size={16} weight="regular" aria-hidden="true" />
        <select
          className="theme-select-native"
          aria-label="Color theme"
          value={mode}
          onChange={(event) => setMode(event.target.value as ThemeMode)}
          suppressHydrationWarning
        >
          {OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="theme-select-value" suppressHydrationWarning>
          {OPTIONS.find((option) => option.value === mode)?.label ?? "System"}
        </span>
      </span>
    </label>
  );
}
