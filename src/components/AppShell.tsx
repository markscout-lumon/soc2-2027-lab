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
              Portfolio lab for{" "}
              <a href="https://markjanowski.dev" target="_blank" rel="noopener noreferrer">
                markjanowski.dev
              </a>
              . Security only · Availability / Confidentiality / AIUC-1 coming soon.
            </p>
          </header>
          <main className="content">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
}
