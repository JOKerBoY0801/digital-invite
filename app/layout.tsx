import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { eventData } from "@/data/event";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: eventData.meta.title,
  description: eventData.meta.description,
  openGraph: {
    title: eventData.meta.title,
    description: eventData.meta.description,
    images: [{ url: eventData.meta.image }],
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
      className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full font-sans bg-[#FDFCF0] text-[#333] selection:bg-[#D4AF37]/30">
        {children}
      </body>
    </html>
  );
}
