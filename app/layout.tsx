import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { companyCopy } from "@/content/company";
import { isIndexable, siteConfig } from "@/content/site-config";
import "./globals.css";

const urbanist = localFont({
  src: [
    {
      path: "../public/brand/urbanist/urbanist-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../public/brand/urbanist/urbanist-latin-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-urbanist",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  ...(siteConfig.productionUrl
    ? {
        metadataBase: new URL(siteConfig.productionUrl),
      }
    : {}),
  title: {
    default: companyCopy.metadata.title,
    template: `%s — ${siteConfig.companyName}`,
  },
  description: companyCopy.metadata.description,
  applicationName: siteConfig.companyName,
  robots: isIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.locale}
      dir={siteConfig.dir}
      className={urbanist.variable}
    >
      <body className="flex min-h-dvh flex-col bg-[var(--surface-canvas)] text-[var(--text-secondary)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
