import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PlausibleScript } from "@/components/PlausibleScript";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Curina",
    template: "%s · Curina",
  },
  description:
    "Curina helps premium teams hold memory, taste, and quiet belonging between stays. The goal is simple: guests should not feel machinery behind the relationship.",
  openGraph: {
    title: "Curina",
    description:
      "Curina helps premium teams hold memory, taste, and quiet belonging between stays. Guests should not feel machinery behind the relationship.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${interTight.variable}`}>
      <body className="min-h-screen flex flex-col font-sans text-anthracite antialiased">
        <PlausibleScript />
        <LenisProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LenisProvider>
      </body>
    </html>
  );
}
