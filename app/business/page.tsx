import type { Metadata } from "next";
import { DemoBanner } from "@/components/DemoBanner";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = {
  title: "Coconut Lane Stays — business website demo",
  description:
    "Demo business website: a small homestay in South Goa with rooms, gallery, reviews and an enquiry form. Built with Next.js and Tailwind CSS.",
};

const ROOMS = [
  { name: "Garden Room", price: 2400, guests: 2, perks: ["Queen bed", "Garden view", "Breakfast"], tone: "from-emerald-200 to-lime-100" },
  { name: "Balcony Suite", price: 3600, guests: 3, perks: ["King bed", "Private balcony", "Breakfast"], tone: "from-amber-200 to-orange-100" },
  { name: "Family Cottage", price: 5200, guests: 5, perks: ["2 bedrooms", "Kitchenette", "Breakfast"], tone: "from-sky-200 to-cyan-100" },
];

const PERKS = [
  ["🏖️", "8 min to the beach", "Walk or cycle to a quiet beach."],
  ["🍳", "Home-cooked breakfast", "Goan poi, fruit and filter coffee."],
  ["🛵", "Scooter rental", "Arranged at the gate, no agents."],
  ["📶", "Fast Wi-Fi", "Good enough for video calls."],
];

const REVIEWS = [
  ["Sample review", "Quiet, clean and the breakfast was the best part of our trip.", 5],
  ["Sample review", "Easy to find, kind hosts, and a short walk to the beach.", 5],
  ["Sample review", "The balcony suite at sunset is worth it.", 4],
] as const;

export default function BusinessDemo() {
  return (
    <div className="min-h-screen bg-[#fbf8f2] text-stone-800">
      <DemoBanner />

      <header className="sticky top-0 z-20 bg-[#fbf8f2]/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <a href="#top" className="font-semibold text-lg tracking-tight">
            🌴 Coconut Lane <span className="text-emerald-700">Stays</span>
          </a>
          <nav className="hidden sm:flex gap-6 text-sm">
            <a href="#rooms" className="hover:text-emerald-700">Rooms</a>
            <a href="#why" className="hover:text-emerald-700">Why us</a>
            <a href="#reviews" className="hover:text-emerald-700">Reviews</a>
            <a href="#enquire" className="hover:text-emerald-700">Contact</a>
          </nav>
          <a href="#enquire" className="text-sm px-4 py-2 rounded-full bg-emerald-700 text-white hover:bg-emerald-800">
            Check dates
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-teal-700 to-amber-500" />
        <div className="absolute -right-20 -bottom-24 w-96 h-96 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-5 py-20 sm:py-28 text-white">
          <p className="uppercase tracking-[0.3em] text-xs text-white/80 mb-4">South Goa · Homestay</p>
          <h1 className="text-4xl sm:text-6xl font-semibold leading-tight max-w-2xl">
            Slow mornings, eight minutes from the sea.
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-xl">
            Three rooms in a restored Goan house with a mango garden, home-cooked breakfast and hosts
            who know the quiet beaches.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#rooms" className="px-6 py-3 rounded-full bg-white text-emerald-900 font-semibold hover:bg-amber-50">
              See rooms
            </a>
            <a href="#enquire" className="px-6 py-3 rounded-full border border-white/60 hover:bg-white/10">
              Send an enquiry
            </a>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-white/85">
            <span><strong className="text-white text-xl block">3</strong>rooms</span>
            <span><strong className="text-white text-xl block">4.8★</strong>sample rating</span>
            <span><strong className="text-white text-xl block">8 min</strong>to the beach</span>
          </div>
        </div>
      </section>

      <section id="rooms" className="max-w-6xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-semibold mb-2">Rooms</h2>
        <p className="text-stone-600 mb-8">Prices per night, breakfast included.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {ROOMS.map((r) => (
            <article key={r.name} className="rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm">
              <div className={`h-40 bg-gradient-to-br ${r.tone} flex items-center justify-center text-5xl`}>🛏️</div>
              <div className="p-5">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-semibold text-lg">{r.name}</h3>
                  <span className="text-emerald-800 font-semibold">₹{r.price.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-sm text-stone-500 mb-3">Up to {r.guests} guests</p>
                <ul className="flex flex-wrap gap-2">
                  {r.perks.map((p) => (
                    <li key={p} className="text-xs px-2.5 py-1 rounded-full bg-stone-100">{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="why" className="bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-5 py-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(([icon, title, text]) => (
            <div key={title}>
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="max-w-6xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-semibold mb-8">What guests say</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map(([who, text, stars], i) => (
            <figure key={i} className="rounded-2xl bg-white border border-stone-200 p-6">
              <div className="text-amber-500 mb-3">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</div>
              <blockquote className="text-stone-700 mb-4">“{text}”</blockquote>
              <figcaption className="text-xs text-stone-400">{who} · demo content</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="enquire" className="bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-5 py-16 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold mb-3">Check your dates</h2>
            <p className="text-white/80 mb-6">
              Tell us when you&apos;re coming and we&apos;ll reply with availability, usually within a
              few hours.
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>📍 South Goa (sample location)</li>
              <li>⏰ Check-in 1 PM · Check-out 11 AM</li>
              <li>🐾 Pets welcome in the Family Cottage</li>
            </ul>
          </div>
          <EnquiryForm rooms={ROOMS.map((r) => r.name)} />
        </div>
      </section>

      <footer className="text-center text-xs text-stone-500 py-8">
        Coconut Lane Stays is a fictional business made for this demo. Website by Rameet Khorjuvekar.
      </footer>
    </div>
  );
}
