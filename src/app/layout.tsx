import type { Metadata } from "next";
import { Open_Sans, IBM_Plex_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const ibmPlex = IBM_Plex_Mono({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "SOC 2 2027 Lab",
    template: "%s · SOC 2 2027 Lab",
  },
  description:
    "Educational portfolio lab for the proposed 2027 SOC 2 Trust Services Criteria and Description Criteria, with downloadable markdown, 2017→2027 change notes, and a clearly labeled mock report example. Not an audit or compliance platform.",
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
      className={`${openSans.variable} ${ibmPlex.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeScript />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
