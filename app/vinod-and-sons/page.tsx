/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Oleo_Script } from "next/font/google";
import { Booking } from "./Booking";
import { photo } from "./photos";
import { Shelf } from "./Shelf";
import { Status } from "./Status";
import "./salon.css";

const sign = Oleo_Script({ variable: "--font-sign", subsets: ["latin"], weight: "700", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Sample website design for Vinod & Sons Salon, Vasco" },
  description: "An unofficial sample design by Rameet Khorjuvekar. Not the salon's own website.",
  robots: { index: false, follow: false },
};

const MAPS = "https://www.google.com/maps/search/?api=1&query=Vinod+and+Sons+Hair+%26+Beauty+Salon+Vasco+da+Gama";

/** Only services that customers name in the public Google reviews. */
const SERVICES = [
  { name: "Haircut", pic: "cut", text: "The service customers mention most, for ladies and gents." },
  { name: "Wash, blow-dry and hair spa", pic: "wash", text: "Lean back at the basin, then leave with your hair dried and set." },
  { name: "Keratin and smoothening", pic: "straighten", text: "For smoother, softer hair. Ask which one suits yours." },
] as const;

const REVIEWS = [
  ["“Great haircut, relaxing hair wash, and perfect blow-dry.”", "Lara Rodrigues"],
  ["“Nice hair cut with affordable rates.”", "Narayan Naik"],
  ["“Expert haircutting and spa, with good hygiene.”", "Vilesh Mochemadkar"],
];

const QUESTIONS = [
  ["How can I pay?", "Credit card, debit card or contactless mobile payment."],
  ["Can I bring my child?", "Yes. Google lists the salon as good for kids."],
  ["Is there a lift or ramp?", "The salon is on the first floor, and Google lists no wheelchair-accessible entrance. Please call before you come."],
];

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl";
const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";

export default function VinodSample() {
  return (
    <div className={`${sign.variable} min-h-screen bg-[#f1f6f4] text-[#161b1a]`}>
      <p className="bg-[#161b1a] px-5 py-2 text-center text-sm text-white">
        Sample design by Rameet Khorjuvekar. This is not Vinod &amp; Sons&apos; official website.
      </p>

      <header className="bg-white">
        <div className={`${wrap} flex items-center justify-between gap-4 py-3`}>
          <a href="#top" className={`vs-sign text-2xl text-[#0a7f6b] ${focus}`}>Vinod &amp; Sons</a>
          <nav aria-label="Main" className="hidden gap-7 md:flex">
            {[["Services", "#services"], ["Reviews", "#reviews"], ["Hours", "#hours"], ["Find us", "#find"]].map(([t, h]) => (
              <a key={h} href={h} className={`hover:text-[#0a7f6b] hover:underline ${focus}`}>{t}</a>
            ))}
          </nav>
          <a href="tel:+918007127171" className={`tnum py-2 font-semibold hover:text-[#0a7f6b] ${focus}`}>Call 80071 27171</a>
        </div>
      </header>

      <main>
        <section id="top" className="vs-tiles overflow-hidden">
          <div className={`${wrap} grid items-end gap-x-12 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16`}>
            <div className="md:pb-10">
              <p className="vs-sign vs-raised text-[clamp(4rem,19vw,8.5rem)]">Vinod<br />&amp; Sons</p>
              <h1 className="mt-6 max-w-md font-[family-name:var(--font-display)] text-3xl leading-tight font-bold sm:text-4xl">
                Hair and beauty for ladies and gents in Vasco.
              </h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href="#book" className={`bg-[#161b1a] px-6 py-3 text-lg font-semibold text-white hover:bg-[#0a7f6b] ${focus}`}>Ask for a time</a>
                <a href="#services" className={`py-3 text-lg underline underline-offset-4 hover:text-[#0a7f6b] ${focus}`}>See services</a>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:mt-0">
              {([["Ladies", "ladies"], ["Gents", "gents"]] as const).map(([label, p]) => (
                <figure key={p}>
                  <div className="vs-mirror aspect-[3/4.6]">
                    <img {...photo(p)} alt={photo(p).alt} sizes="(min-width: 768px) 270px, 45vw" className="h-full w-full object-cover" fetchPriority="high" />
                  </div>
                  <figcaption className="bg-[#b9bd22] py-2 text-center text-xl font-bold">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pt-8 pb-14"><Shelf className="w-full max-w-2xl" /></div>
        </section>

        <section id="services" className="scroll-mt-4 bg-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>What would you like done?</h2>
            <p className="mt-4 max-w-xl text-lg">These are the services customers name in reviews. The salon&apos;s full list and prices go here.</p>
            <div className="mt-14 grid gap-14 sm:gap-20">
              {SERVICES.map((s, i) => (
                <article key={s.name} className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
                  <img {...photo(s.pic)} alt={photo(s.pic).alt} loading="lazy" sizes="(min-width: 768px) 540px, 92vw" className={`aspect-[3/2] w-full object-cover ${i % 2 ? "md:order-2" : ""}`} />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">{s.name}</h3>
                    <p className="mt-3 max-w-md text-lg">{s.text}</p>
                    <p className="mt-5 inline-block border-2 border-dashed border-[#161b1a]/50 px-4 py-2 text-lg">₹ your price</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-4 bg-[#0a7f6b] text-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className="vs-sign max-w-4xl text-5xl sm:text-8xl">One regular would travel 4 to 5 kilometres for this salon.</h2>
            <p className="mt-6 text-lg">Nitish Chauhan calls it his “all time fixed salon”. Google review.</p>
          </div>
        </section>

        <section className="bg-[#b9bd22]">
          <div className={`${wrap} grid gap-12 py-20 sm:py-24 md:grid-cols-[0.8fr_1.2fr]`}>
            <div>
              <p className="tnum font-[family-name:var(--font-display)] text-8xl leading-none font-bold sm:text-9xl">4.6</p>
              <p className="mt-3 text-xl">out of 5, from 90 Google reviews</p>
            </div>
            <ul className="grid gap-8">
              {REVIEWS.map(([q, by]) => (
                <li key={by}>
                  <p className="text-2xl leading-snug font-semibold sm:text-3xl">{q}</p>
                  <p className="mt-2 text-lg">{by}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${wrap} grid gap-10 py-20 sm:py-28 md:grid-cols-2 md:items-end`}>
            <div>
              <h2 className={h2}>Ask for them by name.</h2>
              <p className="mt-5 max-w-md text-lg">Customers thank these three in Google reviews. Your team&apos;s photos can go here.</p>
            </div>
            <ul className="vs-sign text-6xl leading-tight text-[#0a7f6b] sm:text-8xl">
              {["Yogesh", "Akbar", "Suraj"].map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </section>

        <section id="hours" className="scroll-mt-4 bg-[#161b1a] text-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}><Status /></h2>
            <dl className="mt-12 grid gap-8 text-xl sm:grid-cols-2">
              <div><dt className="text-white/70">Tuesday to Sunday</dt><dd className="mt-1 text-3xl font-semibold sm:text-4xl">9 AM to 10 PM</dd></div>
              <div><dt className="text-white/70">Monday</dt><dd className="mt-1 text-3xl font-semibold sm:text-4xl">Closed</dd></div>
            </dl>
          </div>
        </section>

        <section id="find" className="vs-tiles scroll-mt-4">
          <div className={`${wrap} grid gap-12 py-20 sm:py-28 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>Beside the Fish Market, one floor up.</h2>
              <address className="mt-6 text-xl leading-relaxed not-italic">
                First floor, Vasco Arcade<br />near Al-Shama Hotel, Vaddem<br />Vasco da Gama, Goa 403802
              </address>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`mt-8 inline-block bg-[#161b1a] px-6 py-3 text-lg font-semibold text-white hover:bg-[#0a7f6b] ${focus}`}>Get directions</a>
            </div>
            <dl className="grid content-start gap-7">
              {QUESTIONS.map(([q, a]) => (
                <div key={q}><dt className="text-xl font-bold">{q}</dt><dd className="mt-1 text-lg">{a}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="book" className="scroll-mt-4 bg-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>Ask for a time</h2>
            <p className="mt-4 mb-10 max-w-xl text-lg">Choose what you want and your WhatsApp message is written for you.</p>
            <Booking />
          </div>
        </section>
      </main>

      <footer className="bg-[#b9bd22]">
        <div className={`${wrap} grid gap-6 py-14 md:grid-cols-[1fr_1.6fr]`}>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold">For the salon&apos;s owner</h2>
          <div className="max-w-xl space-y-3 text-lg">
            <p>The rating, reviews, names, hours and address come from your public Google listing on 30 December 2026. The colours come from your sign.</p>
            <p>The photos are samples from Unsplash. They do not show your salon, staff or customers.</p>
            <p>To finish it: your logo, your photos, your full service list and your prices.</p>
            <p>Designed by Rameet Khorjuvekar, web developer in Vasco.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
