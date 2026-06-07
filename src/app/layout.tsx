import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { AppProvider } from "@/providers/AppProvider";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${siteConfig.businessName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.businessName}`
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.businessName,
    description: siteConfig.description,
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: siteConfig.businessName,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: siteConfig.mainAddress,
    openingHours: siteConfig.openingHours
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProvider>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
          <Header />
          <main className="pb-20 md:pb-0">{children}</main>
          <Footer />
          <MobileBottomBar />
        </AppProvider>
      </body>
    </html>
  );
}
