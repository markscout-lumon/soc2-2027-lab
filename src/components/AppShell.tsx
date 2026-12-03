import Link from "next/link";
import { SiteNav } from "./SiteNav";
import { ThemeProvider } from "./ThemeProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="app">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <div className="main">
          <header className="topbar">
            <p className="topbar-note">
              Educational portfolio lab for{" "}
              <a href="https://markjanowski.dev" target="_blank" rel="noopener noreferrer">
                markjanowski.dev
              </a>
              . Proposed 2027 criteria reference · not an audit or compliance platform ·
              Security example only.
            </p>
          </header>
          <main id="main-content" className="content" tabIndex={-1}>
            {children}
          </main>
        </div>
        <footer className="site-footer">
          <ul className="site-footer-links">
            <li>
              <Link href="/criteria">Criteria</Link>
            </li>
            <li>
              <Link href="/">Lab overview</Link>
            </li>
            <li>
              <Link href="/report/cover">Mock report</Link>
            </li>
            <li>
              <a href="https://markjanowski.dev" target="_blank" rel="noopener noreferrer">
                markjanowski.dev
              </a>
            </li>
          </ul>
          <p style={{ margin: 0 }}>
            Educational lab only. Not an audit, attestation, or compliance platform.
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}
