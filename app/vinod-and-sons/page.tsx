/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Anek_Latin, Oleo_Script } from "next/font/google";
import { Booking } from "./Booking";
import { photo } from "./photos";
import { Scissors } from "./Scissors";
import { Status } from "./Status";
import "./salon.css";

const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const sign = Oleo_Script({ variable: "--font-sign", subsets: ["latin"], weight: "700", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Sample website design for Vinod & Sons Salon, Vasco" },
  description: "An unofficial sample design by Rameet Khorjuvekar. Not the salon's own website.",
  robots: { index: false, follow: false },
};

const MAPS = "https://www.google.com/maps/search/?api=1&query=Vinod+and+Sons+Hair+%26+Beauty+Salon+Vasco+da+Gama";

/** Only services that customers name in the public Google reviews. */
const SERVICES = ["Haircut", "Hair wash", "Blow-dry", "Hair spa", "Keratin treatment", "Smoothening"];

const REVIEWS = [
  ["“Great haircut, relaxing hair wash, and perfect blow‑dry.”", "Lara Rodrigues"],
  ["“Nice hair cut with affordable rates”", "Narayan Naik"],
  ["“Very professional and best salon in vasco”", "Pooja Badi"],
];

const QUESTIONS = [
  ["How can I pay?", "Credit card, debit card or contactless mobile payment."],
  ["Can I bring my child?", "Yes. Google lists the salon as good for kids."],
  ["Is there a lift or ramp?", "The salon is on the first floor, and Google lists no wheelchair-accessible entrance. Please call before you come."],
];

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "vs-h text-5xl sm:text-7xl";
const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";
const button = `inline-block bg-[#171c1a] px-6 py-3 text-xl font-semibold text-white hover:bg-[#087f68] ${focus}`;

export default function VinodSample() {
  return (
    <div className={`${sign.variable} ${anek.variable} vs min-h-screen bg-[#f7f9f7] text-[#171c1a]`}>
      <p className="bg-[#171c1a] px-5 py-2 text-center text-base text-white">
        Sample design by Rameet Khorjuvekar. This is not Vinod &amp; Sons&apos; official website.
      </p>

      <header className={`${wrap} flex items-center justify-between gap-4 py-4`}>
        <nav aria-label="Main" className="flex gap-5 sm:gap-7">
          {[["Prices", "#prices"], ["Reviews", "#reviews"], ["Find us", "#find"]].map(([t, h]) => (
            <a key={h} href={h} className={`py-2 whitespace-nowrap hover:text-[#087f68] hover:underline ${h === "#find" ? "max-[359px]:hidden" : ""} ${focus}`}>{t}</a>
          ))}
        </nav>
        <a href="tel:+918007127171" className={`tnum py-2 font-semibold whitespace-nowrap hover:text-[#087f68] ${focus}`}><span className="max-sm:sr-only">Call </span>80071 27171</a>
      </header>

      <main>
        <section id="top" className="grid md:min-h-[42rem] md:grid-cols-2">
          <div className="flex flex-col justify-center px-5 pt-3 pb-8 md:py-16 md:pr-12 md:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
            <p className="vs-sign text-[clamp(3.6rem,17vw,5rem)] text-[#087f68] lg:text-[6.5rem]">Vinod<br />&amp; Sons</p>
            <h1 className="vs-h mt-6 max-w-md text-4xl sm:text-5xl">Hair and beauty for ladies and gents in Vasco.</h1>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#book" className={button}>Ask for a time</a>
              <span className="text-xl"><Status /></span>
            </div>
          </div>
          <div className="flex items-center justify-center bg-[#b9c522] px-6 py-4 md:py-8">
            <Scissors className="w-full max-w-[34rem]" />
          </div>
        </section>

        <section id="prices" className="scroll-mt-4 bg-white">
          <div className={`${wrap} grid gap-12 py-20 sm:py-28 md:grid-cols-[1.25fr_1fr] md:gap-16`}>
            <div>
              <h2 className={h2}>Rate card</h2>
              <p className="mt-4 max-w-md text-xl">Services customers name in reviews. The salon&apos;s full list and prices go here.</p>
              <dl className="mt-10">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-baseline gap-3 py-3">
                    <dt className="vs-h text-3xl sm:text-4xl">{s}</dt>
                    <dd className="flex flex-1 items-baseline gap-3">
                      <span className="flex-1 border-b-3 border-dotted border-[#171c1a]/35" aria-hidden="true" />
                      <span className="text-xl whitespace-nowrap text-[#171c1a]/70">₹ your price</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-2 content-start gap-3">
              <img {...photo("wash")} alt={photo("wash").alt} loading="lazy" sizes="(min-width: 768px) 460px, 92vw" className="col-span-2 aspect-[4/3] w-full object-cover" />
              <img {...photo("cut")} alt={photo("cut").alt} loading="lazy" sizes="(min-width: 768px) 230px, 46vw" className="aspect-[3/4] w-full object-cover" />
              <img {...photo("straighten")} alt={photo("straighten").alt} loading="lazy" sizes="(min-width: 768px) 400px, 80vw" className="aspect-[3/4] w-full object-cover object-[48%_50%]" />
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-4 bg-[#087f68] text-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className="vs-h max-w-4xl text-5xl sm:text-8xl">One regular would travel 4 to 5 kilometres for this salon.</h2>
            <p className="mt-5 text-xl">Nitish Chauhan calls it his “all time fixed salon”.</p>
            <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
              <p className="text-xl"><span className="vs-h tnum block text-8xl">4.6</span>out of 5, from 90 Google reviews</p>
              <ul className="grid gap-7">
                {REVIEWS.map(([q, by]) => (
                  <li key={by}><p className="text-2xl leading-snug font-semibold text-balance sm:text-3xl">{q}</p><p className="mt-1">{by}</p></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className="vs-h max-w-4xl text-5xl sm:text-8xl">Ask for <span className="text-[#087f68]">Yogesh</span>, <span className="text-[#087f68]">Akbar</span> or <span className="text-[#087f68]">Suraj</span>.</h2>
            <p className="mt-5 max-w-lg text-xl">Customers thank them by name in Google reviews. Your team&apos;s photos can go here.</p>
          </div>
        </section>

        <section id="find" className="scroll-mt-4 bg-[#171c1a] text-white">
          <div className={`${wrap} grid gap-14 py-20 sm:py-28 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>Beside the Fish Market, one floor up.</h2>
              <address className="mt-6 text-2xl leading-relaxed not-italic">
                First floor, Vasco Arcade<br />near Al-Shama Hotel, Vaddem<br />Vasco da Gama, Goa 403802
              </address>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`mt-8 inline-block bg-white px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-[#b9c522] ${focus}`}>Get directions</a>
            </div>
            <div>
              <dl className="grid gap-5 text-2xl">
                <div><dt className="text-white/70">Tuesday to Sunday</dt><dd className="vs-h text-4xl sm:text-5xl">9 AM to 10 PM</dd></div>
                <div><dt className="text-white/70">Monday</dt><dd className="vs-h text-4xl sm:text-5xl">Closed</dd></div>
              </dl>
              <dl className="mt-12 grid gap-6">
                {QUESTIONS.map(([q, a]) => (
                  <div key={q}><dt className="text-xl font-bold">{q}</dt><dd className="mt-1 text-white/80">{a}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="book" className="scroll-mt-4 bg-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>Ask for a time</h2>
            <p className="mt-4 mb-10 max-w-xl text-xl">Choose what you want and your WhatsApp message is written for you.</p>
            <Booking />
          </div>
        </section>
      </main>

      <footer>
        <div className={`${wrap} grid gap-6 py-14 md:grid-cols-[1fr_1.6fr]`}>
          <h2 className="vs-h text-4xl">For the salon&apos;s owner</h2>
          <div className="max-w-xl space-y-3">
            <p>The rating, reviews, names, hours and address come from your public Google listing on 30 December 2026. The colours and the scissors idea come from your sign.</p>
            <p>The photos are samples from Unsplash. They do not show your salon, staff or customers.</p>
            <p>To finish it: your logo, photos of your salon and work, your full service list and your prices.</p>
            <p>Designed by Rameet Khorjuvekar, web developer in Vasco.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
