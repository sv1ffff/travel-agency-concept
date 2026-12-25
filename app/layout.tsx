import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://travel-agency.pages.dev"),
  title: "Travel agency. — Flights, hotels and transfers",
  description:
    "Book flights, hotels and transfers in one place. Compare fares across leading airlines, hold a room in seconds and manage every trip from a single account.",
  keywords: [
    "flight booking",
    "hotel booking",
    "travel agency",
    "cheap flights",
    "airline tickets",
  ],
  openGraph: {
    title: "Travel agency. — Convenient online flight booking services",
    description:
      "Compare fares across leading airlines, book hotels and manage every trip in one place.",
    type: "website",
    locale: "en_US",
    siteName: "Travel agency.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Travel agency." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel agency. — Convenient online flight booking services",
    description: "Flights, hotels and transfers in one place.",
    images: ["/og.jpg"],
  },
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#d9eeff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
