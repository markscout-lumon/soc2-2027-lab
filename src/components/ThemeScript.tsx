"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { themeInitScript } from "@/lib/theme";

export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <script
        id="soc2-lab-theme-init"
        dangerouslySetInnerHTML={{ __html: themeInitScript }}
      />
    );
  });

  return null;
}
