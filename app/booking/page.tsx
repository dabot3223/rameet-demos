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
    <div className="min-h-screen bg-[#f7f3ef] text-[#2a211c]">
      <DemoBanner />
      <BookingApp />
    </div>
  );
}
