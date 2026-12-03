"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, type NavItem } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavBranch({ items, depth = 0 }: { items: NavItem[]; depth?: number }) {
  const pathname = usePathname();
  return (
    <ul className={depth === 0 ? "nav-root" : "nav-nested"} data-depth={depth}>
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        const hasChildren = Boolean(item.children?.length);
        return (
          <li key={item.href + item.label}>
            {hasChildren && depth === 0 ? (
              <div className="nav-group-label">{item.label}</div>
            ) : (
              <Link
                href={item.href}
                className={active ? "nav-link is-active" : "nav-link"}
                aria-current={active ? "page" : undefined}
              >
                <span>{item.label}</span>
                {item.badge === "soon" ? (
                  <span className="badge badge-soon">Soon</span>
                ) : null}
              </Link>
            )}
            {item.children ? (
              <NavBranch items={item.children} depth={depth + 1} />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Link href="/">
          <span className="brand-serif">praeparo.ai</span>
          <span className="brand-sub">SOC 2 2027 Lab</span>
        </Link>
      </div>
      <nav aria-label="Lab sections" className="sidebar-nav">
        <NavBranch items={NAV} />
      </nav>
      <p className="sidebar-foot muted text-sm">
        Mock examination · Proposed 2027 TSC · Not a real attestation
      </p>
    </aside>
  );
}
