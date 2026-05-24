import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fa-Me Café | Crafted Perfection in Every Cup",
  description:
    "Fa-Me Café — cozy coffee shop in Metro Manila. Specialty coffee, artisan pastries, and warm vibes. Open 2PM-2AM daily. Franchise opportunities available.",
  keywords: [
    "Fa-Me Café",
    "coffee shop",
    "Caloocan",
    "cafe",
    "franchise",
    "specialty coffee",
    "Metro Manila",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
