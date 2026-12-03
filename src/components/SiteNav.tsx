"use client";

import { CaretDown, List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { NAV, type NavItem } from "@/lib/nav";
import { ThemeToggle } from "./ThemeToggle";

function navKey(item: NavItem) {
  return item.href + item.label;
}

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
      acc.add(navKey(item));
      collectOpenKeys(item.children, pathname, acc);
    }
  }
  return acc;
}

function sectionIsActive(item: NavItem, pathname: string) {
  if (item.href === "/lab") {
    return (
      pathname === "/" ||
      [
        "/controls",
        "/frameworks",
        "/policies",
        "/evidence",
        "/agent",
        "/integrations",
      ].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
    );
  }
  if (item.href === "/report") {
    return pathname.startsWith("/report");
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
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

function useOpenKeys(pathname: string, scopeItems: NavItem[]) {
  const requiredOpen = useMemo(
    () => collectOpenKeys(scopeItems, pathname, new Set()),
    [pathname, scopeItems],
  );
  const [manual, setManual] = useState<Record<string, boolean>>({});
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathSeen !== pathname) {
    setPathSeen(pathname);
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

  return { openKeys, onToggle };
}

function NavBranch({
  items,
  depth = 0,
  openKeys,
  onToggle,
  onNavigate,
  treatRootAsLinks = false,
}: {
  items: NavItem[];
  depth?: number;
  openKeys: Set<string>;
  onToggle: (key: string) => void;
  onNavigate?: () => void;
  /** In dropdowns, top-level children are links/rows, not pure group headers. */
  treatRootAsLinks?: boolean;
}) {
  const pathname = usePathname();

  return (
    <ul className={depth === 0 ? "nav-root" : "nav-nested"} data-depth={depth}>
      {items.map((item) => {
        const key = navKey(item);
        const hasChildren = Boolean(item.children?.length);
        const open = hasChildren ? openKeys.has(key) : false;
        const active = isActive(pathname, item.href);
        const pureGroup = hasChildren && depth === 0 && !treatRootAsLinks;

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
                  treatRootAsLinks={treatRootAsLinks}
                />
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function NavTree({
  items,
  onNavigate,
  treatRootAsLinks = false,
}: {
  items: NavItem[];
  onNavigate?: () => void;
  treatRootAsLinks?: boolean;
}) {
  const pathname = usePathname();
  const { openKeys, onToggle } = useOpenKeys(pathname, items);

  return (
    <NavBranch
      items={items}
      openKeys={openKeys}
      onToggle={onToggle}
      onNavigate={onNavigate}
      treatRootAsLinks={treatRootAsLinks}
    />
  );
}

function PrimaryDropdown({
  item,
  open,
  onOpenChange,
}: {
  item: NavItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const active = sectionIsActive(item, pathname);
  const children = item.children ?? [];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <li
      ref={rootRef}
      className={open ? "nav-dropdown is-open" : "nav-dropdown"}
    >
      <button
        type="button"
        className={
          active || open
            ? "nav-dropdown-trigger is-active"
            : "nav-dropdown-trigger"
        }
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="menu"
        onClick={() => onOpenChange(!open)}
      >
        <span>{item.label}</span>
        <CaretDown
          className={open ? "nav-dropdown-caret is-open" : "nav-dropdown-caret"}
          size={14}
          weight="bold"
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div id={panelId} className="nav-dropdown-panel" role="menu">
          <div className="nav-dropdown-panel-inner">
            <NavTree
              items={children}
              treatRootAsLinks
              onNavigate={() => onOpenChange(false)}
            />
          </div>
        </div>
      ) : null}
    </li>
  );
}

function MobilePanel({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={open ? "nav-overlay is-open" : "nav-overlay"}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="site-nav-panel"
        className={open ? "nav-panel is-open" : "nav-panel"}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <div className="nav-panel-head">
          <h2 className="nav-panel-title">Browse the lab</h2>
          <button
            type="button"
            className="nav-panel-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={18} weight="regular" aria-hidden="true" />
          </button>
        </div>
        {children}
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

export function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathSeen !== pathname) {
    setPathSeen(pathname);
    setMenuOpen(false);
    setOpenSection(null);
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand-lockup">
            <span className="brand-name">SOC 2 2027 Lab</span>
            <span className="brand-sub">Example examination · proposed 2027 TSC</span>
          </Link>

          <ul className="site-nav-primary" aria-label="Primary">
            {NAV.map((item) => (
              <PrimaryDropdown
                key={navKey(item)}
                item={item}
                open={openSection === navKey(item)}
                onOpenChange={(next) =>
                  setOpenSection(next ? navKey(item) : null)
                }
              />
            ))}
          </ul>

          <div className="site-header-actions">
            <ThemeToggle compact className="header-theme" />
            <button
              type="button"
              className="nav-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-nav-panel"
              onClick={() => {
                setOpenSection(null);
                setMenuOpen(true);
              }}
            >
              <List size={18} weight="regular" aria-hidden="true" />
              <span className="nav-menu-label">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobilePanel open={menuOpen} onClose={() => setMenuOpen(false)}>
        <nav aria-label="Lab sections">
          <NavTree items={NAV} onNavigate={() => setMenuOpen(false)} />
        </nav>
      </MobilePanel>
    </>
  );
}
