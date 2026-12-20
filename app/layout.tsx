import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const sans = Instrument_Sans({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-data", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Demo projects — Rameet Khorjuvekar",
    template: "%s · Demo by Rameet Khorjuvekar",
  },
  description:
    "Working demo projects by Rameet Khorjuvekar, a full-stack React / Next.js developer from Goa, India: a business website, a gym management dashboard and an appointment booking system.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>{children}</body>
    </html>
  );
}
