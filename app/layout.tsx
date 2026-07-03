import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: {
    default: "Fashion Showroom — Luxury Digital Showrooms for Boutiques",
    template: "%s | Fashion Showroom",
  },
  description:
    "Discover premium fashion collections, lookbooks, and style inspiration from the finest boutiques. A luxury digital showroom experience.",
  keywords: [
    "fashion",
    "boutique",
    "luxury",
    "showroom",
    "collections",
    "lookbooks",
    "style",
    "Ethiopian fashion",
  ],
  authors: [{ name: "Fashion Showroom" }],
  creator: "Fashion Showroom",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Fashion Showroom",
    title: "Fashion Showroom — Luxury Digital Showrooms for Boutiques",
    description:
      "Discover premium fashion collections, lookbooks, and style inspiration from the finest boutiques.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fashion Showroom",
    description:
      "Luxury digital showrooms for boutique fashion stores.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
