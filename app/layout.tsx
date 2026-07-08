import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";
import { METADATA } from "@/lib/event-data";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://mbsbootcamp.com";
const ogImage = `${siteUrl}/images/mbsb-logo.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: METADATA.title,
  description: METADATA.description,
  keywords: [
    "MBSB",
    "Mainland Business Strategy Bootcamp",
    "business masterclass Lagos",
    "business strategy Nigeria",
  ],
  openGraph: {
    title: METADATA.title,
    description: METADATA.description,
    url: siteUrl,
    siteName: "Mainland Business Strategy Bootcamp",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "MBSB, Mainland Business Strategy Bootcamp" }],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: METADATA.title,
    description: METADATA.description,
    images: [ogImage],
  },
  icons: {
    icon: "/images/mbsb-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body className="bg-white font-body text-ink antialiased pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
