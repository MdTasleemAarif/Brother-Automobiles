import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import Footer from "@/components/footer";
import Header from "@/components/header";
import MobileStickyCTA from "@/components/mobile-sticky-cta";
import { defaultMetadata } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${manrope.variable} ${sora.variable} bg-background font-sans text-foreground antialiased`}
      >
        <Header />
        <main className="min-h-screen overflow-hidden">{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
