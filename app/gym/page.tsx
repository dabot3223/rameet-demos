import type { Metadata } from "next";
import { DemoBanner } from "@/components/DemoBanner";
import { GymDashboard } from "./GymDashboard";

export const metadata: Metadata = {
  title: "PulseGym Admin — gym management dashboard demo",
  description:
    "Demo gym management dashboard: members, plans, renewals due, trainers, monthly earnings and WhatsApp reminder previews. Built with React, TypeScript and Next.js.",
};

export default function GymDemo() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <DemoBanner dark />
      <GymDashboard />
    </div>
  );
}
