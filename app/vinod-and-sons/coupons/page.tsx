import type { Metadata } from "next";
import { Coupons } from "./Coupons";

export const metadata: Metadata = {
  title: { absolute: "Sample coupon system for Vinod & Sons Salon, Vasco" },
  description: "Unofficial sample by Rameet Khorjuvekar. The customers are invented.",
};

export default function CouponSample() {
  return (
    <main className="min-h-[calc(100dvh-1.5rem)] lg:bg-[#eef3d0]">
      <Coupons />
      <p className="mx-auto max-w-6xl px-5 pb-10 text-base lg:px-8">The customers and numbers are invented and stay in this browser. Photo from Unsplash. In the finished system, a PIN protects the staff screens.</p>
    </main>
  );
}
