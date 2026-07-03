import type { Metadata } from "next";
import { Barlow_Condensed, Poppins } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";
import { METADATA } from "@/lib/event-data";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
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
    "Acres of Diamond",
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
    <html lang="en" className={`${barlowCondensed.variable} ${poppins.variable}`}>
      <body className="bg-white font-body text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
