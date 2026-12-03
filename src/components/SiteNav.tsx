"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { NAV, type NavItem } from "@/lib/nav";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  if (href === "/" || href === "/criteria" || href === "/criteria/changes") {
    return pathname === href;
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
    const selfActive = isActive(pathname, item.href);
    const childActive = item.children.some((child) =>
      branchContainsPath(child, pathname),
    );
    if (selfActive || childActive) {
      acc.add(item.href + item.label);
      collectOpenKeys(item.children, pathname, acc);
    }
  }
  return acc;
}

function primaryHref(item: NavItem) {
  if (item.href === "/lab") return "/";
  if (item.href === "/report") return "/report/cover";
  return item.href;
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
  onNavigate,
}: {
  items: NavItem[];
  depth?: number;
  openKeys: Set<string>;
  onToggle: (key: string) => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <ul className={depth === 0 ? "nav-root" : "nav-nested"} data-depth={depth}>
      {items.map((item) => {
        const key = item.href + item.label;
        const hasChildren = Boolean(item.children?.length);
        const open = hasChildren ? openKeys.has(key) : false;
        const active = isActive(pathname, item.href);
        const pureGroup = hasChildren && depth === 0;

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
              <div className={active ? "nav-row is-active" : "nav-row"}>
                <Link
                  href={item.href}
                  className={active ? "nav-link is-active" : "nav-link"}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <span>{item.label}</span>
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
                className={active ? "nav-link is-active" : "nav-link"}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
              >
                <span>{item.label}</span>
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
                  onNavigate={onNavigate}
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const requiredOpen = useMemo(
    () => collectOpenKeys(NAV, pathname, new Set()),
    [pathname],
  );
  const [manual, setManual] = useState<Record<string, boolean>>({});
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathSeen !== pathname) {
    setPathSeen(pathname);
    setMenuOpen(false);
    setManual((prev) => {
      const next = { ...prev };
      for (const key of requiredOpen) {
        delete next[key];
      }
      return next;
    });
  }

  const openKeys = useMemo(() => {
    const keys = new Set(requiredOpen);
    for (const [key, value] of Object.entries(manual)) {
      if (value) keys.add(key);
      else keys.delete(key);
    }
    return keys;
  }, [manual, requiredOpen]);

  const onToggle = (key: string) => {
    const currentlyOpen = openKeys.has(key);
    setManual((prev) => ({ ...prev, [key]: !currentlyOpen }));
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand-lockup">
            <span className="brand-name">SOC 2 2027 Lab</span>
            <span className="brand-sub">Example examination · proposed 2027 TSC</span>
          </Link>

          <ul className="site-nav-primary" aria-label="Primary">
            {NAV.map((item) => {
              const href = primaryHref(item);
              const active =
                item.href === "/lab"
                  ? pathname === "/" ||
                    ["/controls", "/frameworks", "/policies", "/evidence", "/agent", "/integrations"].some(
                      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
                    )
                  : item.href === "/report"
                    ? pathname.startsWith("/report")
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={href}
                    className={active ? "is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="site-header-actions">
            <ThemeToggle compact className="header-theme" />
            <button
              type="button"
              className="nav-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-nav-panel"
              onClick={() => setMenuOpen(true)}
            >
              <List size={18} weight="regular" aria-hidden="true" />
              <span className="nav-menu-label">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={menuOpen ? "nav-overlay is-open" : "nav-overlay"}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="site-nav-panel"
        className={menuOpen ? "nav-panel is-open" : "nav-panel"}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="nav-panel-head">
          <h2 className="nav-panel-title">Browse the lab</h2>
          <button
            type="button"
            className="nav-panel-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} weight="regular" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Lab sections">
          <NavBranch
            items={NAV}
            openKeys={openKeys}
            onToggle={onToggle}
            onNavigate={() => setMenuOpen(false)}
          />
        </nav>
        <div className="nav-panel-foot">
          <ThemeToggle />
          <p className="muted text-sm" style={{ margin: "16px 0 0" }}>
            Educational lab · Proposed 2027 TSC · Not an audit platform · Not a real
            attestation
          </p>
        </div>
      </aside>
    </>
  );
}
