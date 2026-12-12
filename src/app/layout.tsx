import type { Metadata } from "next";
import { Inter } from "next/font/google";

import Navbar from "@/components/layout/navbar";
import FloatingOptionWheel from "@/components/layout/floating-option-wheel";

import "./globals.css";

/** Body / inputs */
const inter = Inter({
  variable: "--font-inter",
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
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0A0A0D] text-[#F8FAFC]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <FloatingOptionWheel />
      </body>
    </html>
  );
}
