import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SOC 2 2027 Lab",
    template: "%s · SOC 2 2027 Lab",
  },
  description:
    "Educational portfolio lab for the proposed 2027 SOC 2 Trust Services Criteria and Description Criteria, with downloadable markdown, 2017→2027 change notes, and a clearly labeled mock report example. Not an audit or compliance platform.",
  openGraph: {
    title: "SOC 2 2027 Lab",
    description:
      "Proposed 2027 Trust Services and Description Criteria reference with downloadable markdown and a labeled mock report. Educational lab only.",
    type: "website",
    siteName: "SOC 2 2027 Lab",
  },
  twitter: {
    card: "summary",
    title: "SOC 2 2027 Lab",
    description:
      "Proposed 2027 criteria reference and mock report lab. Not an audit platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeScript />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
