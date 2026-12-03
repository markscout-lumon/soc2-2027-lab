import Link from "next/link";
import { Sidebar } from "./Sidebar";
import { ThemeProvider } from "./ThemeProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="app">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Sidebar />
        <div className="main">
          <header className="topbar">
            <p className="topbar-note">
              Educational portfolio lab for{" "}
              <a href="https://markjanowski.dev" target="_blank" rel="noopener noreferrer">
                markjanowski.dev
              </a>
              . Proposed 2027 criteria lists and change notes · not an audit or compliance
              platform · Security example only.
            </p>
          </header>
          <main id="main-content" className="content" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <ul className="site-footer-links">
              <li>
                <Link href="/criteria">Criteria lists</Link>
              </li>
              <li>
                <Link href="/criteria/changes">Changes from 2017</Link>
              </li>
              <li>
                <Link href="/">Lab overview</Link>
              </li>
              <li>
                <a href="https://markjanowski.dev" target="_blank" rel="noopener noreferrer">
                  markjanowski.dev
                </a>
              </li>
            </ul>
            <p style={{ margin: 0 }}>
              Educational lab only. Does not republish AICPA draft text. Not an audit,
              attestation, or compliance platform.
            </p>
          </footer>
        </div>
      </div>
    </ThemeProvider>
  );
}
