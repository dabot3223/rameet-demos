import type { Metadata } from "next";
import { DemoBanner } from "@/components/DemoBanner";
import { BookingApp } from "./BookingApp";

export const metadata: Metadata = {
  title: "Glow Studio — appointment booking demo",
  description:
    "Demo appointment booking system: customers choose a service, day and free time slot; the owner manages bookings in an admin view. Built with React and Next.js.",
};

export default function BookingDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 to-white text-slate-800">
      <DemoBanner />
      <BookingApp />
    </div>
  );
}
