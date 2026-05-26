import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "KP Burger Műhely — Több mint Street Food! | Dunakeszi",
  description:
    "Kézműves prémium burgerek Dunakeszin. 100% Angus marha, házi szószok, briós buci és igazi szenvedély. Itt minden falat egy mestermű.",
  keywords: [
    "KP Burger",
    "burger Dunakeszi",
    "kézműves burger",
    "prémium hamburger",
    "Angus marha burger",
    "street food Dunakeszi",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={`${display.variable} ${body.variable}`}>
      <body className="bg-kpdark text-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
