import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "./globals.css";
import "./system.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://finoveda.com"),
  title: { default: "Finoveda — Finance, one step ahead", template: "%s | Finoveda" },
  description: "A complete finance, compliance and CFO function for ambitious Indian startups—from incorporation to IPO.",
  openGraph: { title: "Finoveda — Finance, one step ahead", description: "One accountable finance function for ambitious startups.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en"><body><Header /><main>{children}</main><Footer /></body></html>
  );
}
