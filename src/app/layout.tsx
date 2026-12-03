import type { Metadata } from "next";
import { Instrument_Serif, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { ThemeScript } from "@/components/ThemeScript";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

const ibmPlex = IBM_Plex_Mono({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "praeparo · SOC 2 2027 Lab",
    template: "%s · praeparo Lab",
  },
  description:
    "Interactive portfolio lab: Drata/Vanta-style GRC platform and mock SOC 2 Type 2 report on the proposed 2027 Trust Services Criteria (Security).",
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
      className={`${sourceSans.variable} ${instrument.variable} ${ibmPlex.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeScript />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
