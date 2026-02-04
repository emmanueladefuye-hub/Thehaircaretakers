import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { salonData } from "@/data/salon";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: salonData.name,
  description: "The best natural hair salon in Lagos. Tailored treatments and styling for your gorgeous natural hair.",
  keywords: ["Natural Hair Salon", "Lagos", "Hair Care", "Beauty Salon Nigeria"],
};

import { DevToggle } from "@/components/dev/DevToggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased">
        {children}
        <DevToggle />
      </body>
    </html>
  );
}
