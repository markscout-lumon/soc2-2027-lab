"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { NAV, type NavItem } from "@/lib/nav";
import { ThemeToggle } from "./ThemeToggle";

function navKey(item: NavItem) {
  return item.href + item.label;
}

function isActive(pathname: string, href: string) {
  if (
    href === "/" ||
    href === "/criteria" ||
    href === "/criteria/changes" ||
    href === "/testing" ||
    href === "/report/section-4"
  ) {
    return pathname === href || pathname === `${href}/`;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function branchContainsPath(item: NavItem, pathname: string): boolean {
  if (isActive(pathname, item.href)) return true;
  return item.children?.some((child) => branchContainsPath(child, pathname)) ?? false;
}

function collectOpenKeys(items: NavItem[], pathname: string, acc: Set<string>) {
  for (const item of items) {
    if (!item.children?.length) continue;
    // Top-level groups stay available; path-related branches auto-open.
    const selfActive = isActive(pathname, item.href);
    const childActive = item.children.some((child) =>
      branchContainsPath(child, pathname),
    );
    if (selfActive || childActive) {
      acc.add(navKey(item));
      collectOpenKeys(item.children, pathname, acc);
    }
  }
  return acc;
}

function defaultOpenKeys(items: NavItem[]) {
  const keys = new Set<string>();
  for (const item of items) {
    if (item.children?.length) {
      keys.add(navKey(item));
    }
  }
  return keys;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? "nav-chevron is-open" : "nav-chevron"}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 3.5 8.5 7 5 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavBranch({
  items,
  depth = 0,
  openKeys,
  onToggle,
}: {
  items: NavItem[];
  depth?: number;
  openKeys: Set<string>;
  onToggle: (key: string) => void;
}) {
  const pathname = usePathname();

  return (
    <ul className={depth === 0 ? "nav-root" : "nav-nested"} data-depth={depth}>
      {items.map((item) => {
        const key = navKey(item);
        const hasChildren = Boolean(item.children?.length);
        const open = hasChildren ? openKeys.has(key) : false;
        const active = isActive(pathname, item.href);
        const childActive =
          hasChildren &&
          (item.children?.some((child) => branchContainsPath(child, pathname)) ??
            false);
        const pureGroup = hasChildren && depth === 0;
        // Leaf gets the strong pill; parent of an active leaf gets a quieter mark.
        const linkClass = [
          "nav-link",
          active ? "is-active" : "",
          !active && childActive ? "is-active-parent" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <li key={key}>
            {pureGroup ? (
              <button
                type="button"
                className="nav-group-toggle"
                aria-expanded={open}
                onClick={() => onToggle(key)}
              >
                <span>{item.label}</span>
                <Chevron open={open} />
              </button>
            ) : hasChildren ? (
              <div className="nav-row">
                <Link
                  href={item.href}
                  className={linkClass}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="nav-link-label">{item.label}</span>
                  {item.badge === "soon" ? (
                    <span className="badge badge-soon">Soon</span>
                  ) : null}
                </Link>
                <button
                  type="button"
                  className="nav-expand"
                  aria-expanded={open}
                  aria-label={`${open ? "Collapse" : "Expand"} ${item.label}`}
                  onClick={() => onToggle(key)}
                >
                  <Chevron open={open} />
                </button>
              </div>
            ) : (
              <Link
                href={item.href}
                className={linkClass}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-link-label">{item.label}</span>
                {item.badge === "soon" ? (
                  <span className="badge badge-soon">Soon</span>
                ) : null}
              </Link>
            )}

            {hasChildren ? (
              <div className="nav-branch" hidden={!open}>
                <NavBranch
                  items={item.children!}
                  depth={depth + 1}
                  openKeys={openKeys}
                  onToggle={onToggle}
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const requiredOpen = useMemo(
    () => collectOpenKeys(NAV, pathname, new Set()),
    [pathname],
  );
  const defaults = useMemo(() => defaultOpenKeys(NAV), []);
  // Independent toggles: null = follow default/required, true/false = user override.
  const [manual, setManual] = useState<Record<string, boolean>>({});
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathSeen !== pathname) {
    setPathSeen(pathname);
    // Keep user-closed top-level groups; only clear overrides that block required path opens.
    setManual((prev) => {
      const next = { ...prev };
      for (const key of requiredOpen) {
        if (next[key] === false) delete next[key];
      }
      return next;
    });
  }

  const openKeys = useMemo(() => {
    const keys = new Set([...defaults, ...requiredOpen]);
    for (const [key, value] of Object.entries(manual)) {
      if (value) keys.add(key);
      else keys.delete(key);
    }
    return keys;
  }, [defaults, manual, requiredOpen]);

  const onToggle = (key: string) => {
    const currentlyOpen = openKeys.has(key);
    setManual((prev) => ({ ...prev, [key]: !currentlyOpen }));
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Link href="/" className="brand-lockup">
          <span className="brand-name">SOC 2 2027 Lab</span>
          <span className="brand-sub">Example examination · proposed 2027 TSC</span>
        </Link>
      </div>
      <nav aria-label="Lab sections" className="sidebar-nav">
        <NavBranch items={NAV} openKeys={openKeys} onToggle={onToggle} />
      </nav>
      <div className="sidebar-foot">
        <ThemeToggle />
        <p className="muted text-sm" style={{ margin: "16px 0 0" }}>
          Educational lab · Proposed 2027 TSC · Not an audit platform · Not a real
          attestation
        </p>
      </div>
    </aside>
  );
}
