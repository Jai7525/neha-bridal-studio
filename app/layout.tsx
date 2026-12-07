import type { Metadata } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Manrope } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/content/site";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} ${siteConfig.brand.tagline} — ${siteConfig.meta.titleSuffix}`,
  description: siteConfig.meta.description,
  icons: {
    icon: "/brand/neha-monogram.svg",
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
      data-type="service"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${bodoniModa.variable} h-full antialiased`}
    >
      <body className="min-h-dvh bg-ivory text-charcoal font-sans selection:bg-kumkum selection:text-ivory">
        <div aria-hidden="true" className="neha-grain" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
