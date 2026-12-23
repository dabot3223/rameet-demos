import type { Metadata } from "next";
import { DemoBanner } from "@/components/DemoBanner";
import { AskAssistant } from "./AskAssistant";
import { EnquiryForm } from "./EnquiryForm";
import { GoanHouse } from "./GoanHouse";

export const metadata: Metadata = {
  title: "Coconut Lane Stays — business website demo",
  description:
    "Demo business website: a small homestay in South Goa with rooms, house details, reviews and an enquiry form. Built with Next.js and Tailwind CSS.",
};

const ROOMS = [
  {
    name: "Garden Room",
    price: 2400,
    guests: 2,
    text: "Ground floor, opening onto the mango garden. Queen bed, ceiling fan and a cool laterite floor.",
    perks: "Queen bed · Garden view · Breakfast",
  },
  {
    name: "Balcony Suite",
    price: 3600,
    guests: 3,
    text: "Upstairs under the old roof beams, with a private balcony that catches the evening breeze.",
    perks: "King bed · Private balcony · Breakfast",
  },
  {
    name: "Family Cottage",
    price: 5200,
    guests: 5,
    text: "A separate cottage behind the house with two bedrooms and a small kitchen. Pets welcome.",
    perks: "2 bedrooms · Kitchenette · Breakfast",
  },
];

const HOUSE = [
  ["Breakfast", "Goan poi, eggs the way you like them, cut fruit and filter coffee on the balcão."],
  ["The beach", "Eight minutes on foot down a lane of coconut palms to a quiet stretch of sand."],
  ["Getting around", "We arrange scooters and taxis at the gate, at local rates, with no agents."],
  ["Working", "Wi-Fi that handles video calls, and a desk in every room."],
];

export default function BusinessDemo() {
  return (
    <div className="min-h-screen bg-[#f4eee3] text-[#2a2118]">
      <DemoBanner />

      <header className="sticky top-0 z-20 bg-[#f4eee3]/95 backdrop-blur border-b border-[#2a2118]/10">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between gap-4">
          <a href="#top" className="font-display text-xl font-semibold">
            Coconut Lane
          </a>
          <nav className="hidden sm:flex gap-7 text-[15px]">
            <a href="#rooms" className="hover:text-[#9c3d24]">Rooms</a>
            <a href="#house" className="hover:text-[#9c3d24]">The house</a>
            <a href="#reviews" className="hover:text-[#9c3d24]">Guests</a>
            <a href="#enquire" className="hover:text-[#9c3d24]">Contact</a>
          </nav>
          <a href="#enquire" className="text-[15px] px-4 py-2 rounded-md bg-[#9c3d24] text-white hover:bg-[#82311c]">
            Check dates
          </a>
        </div>
      </header>

      <section id="top" className="max-w-6xl mx-auto px-5 pt-14 pb-10 sm:pt-20 grid gap-10 md:grid-cols-[1.05fr_1fr] items-end">
        <div className="rise">
          <h1 className="font-display text-[2.6rem] leading-[1.02] sm:text-[4.4rem] font-semibold">
            Slow mornings, eight minutes from the sea.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#2a2118]/75 max-w-md">
            Three rooms in a restored Goan house in South Goa, with a mango garden and breakfast on the
            balcão.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#enquire" className="px-6 py-3 rounded-md bg-[#9c3d24] text-white font-medium hover:bg-[#82311c]">
              Check your dates
            </a>
            <a href="#rooms" className="font-medium underline underline-offset-4 decoration-[#9c3d24]/40 hover:decoration-[#9c3d24]">
              See the rooms
            </a>
          </div>
        </div>
        <GoanHouse className="rise-late w-full max-w-[560px] justify-self-end" />
      </section>

      <section id="rooms" className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-semibold">Rooms</h2>
          <p className="text-[#2a2118]/65">Prices per night, breakfast included.</p>
        </div>
        <ul className="border-t border-[#2a2118]/15">
          {ROOMS.map((r) => (
            <li key={r.name} className="grid gap-4 py-8 border-b border-[#2a2118]/15 md:grid-cols-[1fr_1.4fr_auto] md:items-center">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">{r.name}</h3>
              <div>
                <p className="leading-relaxed text-[#2a2118]/80">{r.text}</p>
                <p className="mt-2 text-sm text-[#2a2118]/55">
                  Up to {r.guests} guests · {r.perks}
                </p>
              </div>
              <div className="flex items-center gap-5 md:justify-end">
                <p className="tnum text-right">
                  <span className="font-display text-2xl font-semibold">₹{r.price.toLocaleString("en-IN")}</span>
                  <span className="block text-sm text-[#2a2118]/55">per night</span>
                </p>
                <a href="#enquire" className="px-4 py-2 rounded-md border border-[#2a2118]/25 text-sm hover:border-[#9c3d24] hover:text-[#9c3d24]">
                  Ask about this room
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="house" className="bg-[#1f3a2c] text-[#f4eee3]">
        <div className="max-w-6xl mx-auto px-5 py-16 sm:py-24 grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold">A house, not a hotel.</h2>
            <p className="mt-5 text-lg leading-relaxed text-[#f4eee3]/75 max-w-sm">
              The family lives next door. You get the quiet of a home and hosts who answer the phone.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {HOUSE.map(([title, text]) => (
              <div key={title} className="border-t border-[#f4eee3]/20 pt-4">
                <dt className="font-display text-xl font-semibold">{title}</dt>
                <dd className="mt-2 leading-relaxed text-[#f4eee3]/75">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="reviews" className="max-w-6xl mx-auto px-5 py-16 sm:py-24">
        <figure className="max-w-3xl">
          <blockquote className="font-display text-3xl sm:text-[2.6rem] leading-tight font-medium">
            “Quiet, clean, and the breakfast on the balcony was the best part of our trip.”
          </blockquote>
          <figcaption className="mt-5 text-sm text-[#2a2118]/55">Sample review · demo content</figcaption>
        </figure>
        <div className="mt-14 grid gap-10 md:grid-cols-2 max-w-4xl">
          {[
            "Easy to find, kind hosts, and a short walk to the beach.",
            "Book the balcony suite for the sunsets. Worth it.",
          ].map((t) => (
            <figure key={t} className="border-t border-[#2a2118]/15 pt-5">
              <blockquote className="text-lg leading-relaxed">“{t}”</blockquote>
              <figcaption className="mt-3 text-sm text-[#2a2118]/55">Sample review · demo content</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="enquire" className="bg-[#9c3d24] text-white">
        <div className="max-w-6xl mx-auto px-5 py-16 sm:py-24 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold">Check your dates</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80 max-w-sm">
              Tell us when you&apos;re coming. We reply with availability, usually within a few hours.
            </p>
            <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-white/85">
              <dt className="text-white/60">Where</dt>
              <dd>South Goa (sample location)</dd>
              <dt className="text-white/60">Check-in</dt>
              <dd className="tnum">1 PM, check-out 11 AM</dd>
              <dt className="text-white/60">Pets</dt>
              <dd>Welcome in the Family Cottage</dd>
            </dl>
          </div>
          <EnquiryForm rooms={ROOMS.map((r) => r.name)} />
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-5 py-10 text-sm text-[#2a2118]/55">
        Coconut Lane Stays is a fictional business made for this demo. Website by Rameet Khorjuvekar.
      </footer>
      <AskAssistant />
    </div>
  );
}
