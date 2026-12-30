import type { Metadata } from "next";
import { Anek_Latin, Oleo_Script } from "next/font/google";
import Link from "next/link";
import "./salon.css";

const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const sign = Oleo_Script({ variable: "--font-sign", subsets: ["latin"], weight: "700", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Sample website designs for Vinod & Sons Salon, Vasco" },
  description: "Unofficial sample designs by Rameet Khorjuvekar. Not the salon's own website.",
  robots: { index: false, follow: false },
};

export default function SalonLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${sign.variable} ${anek.variable} vs min-h-screen bg-white text-[#171c1a]`}>
      <p className="sticky top-0 z-50 flex h-6 items-center justify-center gap-3 bg-[#171c1a] px-3 text-sm whitespace-nowrap text-white max-[409px]:text-[0.8rem]">
        <span>Sample by Rameet Khorjuvekar, not official.</span>
        <Link href="/vinod-and-sons" className="underline underline-offset-2">All 5 designs</Link>
      </p>
      {children}
    </div>
  );
}
