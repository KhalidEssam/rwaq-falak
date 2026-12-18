import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { companyCopy } from "@/content/company";
import { isIndexable, siteConfig } from "@/content/site-config";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  style: ["normal", "italic"],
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
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.companyName,
    title: companyCopy.metadata.title,
    description: companyCopy.metadata.description,
  },
  twitter: {
    card: "summary",
    title: companyCopy.metadata.title,
    description: companyCopy.metadata.description,
  },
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
