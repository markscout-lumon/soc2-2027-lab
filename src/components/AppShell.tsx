import { Sidebar } from "./Sidebar";
import { ThemeProvider } from "./ThemeProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="shell">
        <Sidebar />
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
          <main className="content">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
}
