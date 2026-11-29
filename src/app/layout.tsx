import type { Metadata } from "next";
import { Archivo, Geist_Mono, Inter } from "next/font/google";

import Navbar from "@/components/layout/navbar";

import "./globals.css";

/** Display / wordmark / dialog headings */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/** Body / inputs */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Nav links, buttons, badges, toggles */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Runemark — OTT Subscriptions, Exchange & Tech",
  description:
    "Premium OTT subscriptions, money exchange, and upcoming tech products. Instant delivery over WhatsApp and email.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0A0A0D] text-[#F8FAFC]">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
