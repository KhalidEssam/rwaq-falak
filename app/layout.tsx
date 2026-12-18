import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { companyCopy } from "@/content/company";
import { siteConfig } from "@/content/site-config";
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
        alternates: {
          canonical: "/",
        },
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
    ...(siteConfig.productionUrl ? { url: siteConfig.productionUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: companyCopy.metadata.title,
    description: companyCopy.metadata.description,
  },
  robots: siteConfig.productionUrl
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
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
