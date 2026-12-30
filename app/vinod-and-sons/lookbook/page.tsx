/* eslint-disable @next/next/no-img-element */
import { Booking } from "../Booking";
import { MAPS, REVIEWS, SERVICES, TEL } from "../data";
import { OwnerNote } from "../OwnerNote";
import { photo } from "../photos";
import { Status } from "../Status";

const LOOKS = [
  ["shoulder", "Shoulder length"],
  ["braces", "Short back and sides"],
  ["curls", "Soft curls"],
  ["beard", "Beard, tidied"],
  ["loose", "Long and loose"],
] as const;

export default function LookbookVersion() {
  return (
    <div className="bg-[#f4c9b8] text-[#1d1512] [--accent:#b82c14]">
      <main>
        <section className="relative">
          <div className="grid grid-cols-2">
            <img {...photo("redHero")} alt={photo("redHero").alt} sizes="(min-width: 768px) 60vw, 130vw" fetchPriority="high" className="h-[58svh] max-h-[52rem] w-full object-cover object-[66%_30%] md:h-[78svh]" />
            <img {...photo("textured")} alt={photo("textured").alt} sizes="(min-width: 768px) 50vw, 70vw" fetchPriority="high" className="h-[58svh] max-h-[52rem] w-full object-cover object-[50%_30%] brightness-90 md:h-[78svh]" />
          </div>
          <h1 className="vs-sign absolute inset-x-0 bottom-0 pb-3 text-center text-[17.5vw] whitespace-nowrap text-white">Vinod &amp; Sons</h1>
        </section>

        <section className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-12 pb-16 md:grid-cols-2">
          <p className="vs-h text-4xl sm:text-6xl">Hair for ladies and gents, one floor up in Vasco Arcade.</p>
          <div className="text-xl md:justify-self-end">
            <p><Status /></p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              <a href="#ask" className="bg-[#1d1512] px-6 py-3 font-semibold text-white hover:bg-[#d8361b]">Ask for a time</a>
              <a href={TEL} className="tnum py-3 underline underline-offset-4">Call 80071 27171</a>
            </p>
          </div>
        </section>

        <section aria-label="Looks">
          <ul className="vs-swipe px-5 pb-4" tabIndex={0} aria-label="Swipe through looks">
            {LOOKS.map(([p, label]) => (
              <li key={p} className="w-[78vw] max-w-[30rem]">
                <img {...photo(p)} alt={photo(p).alt} loading="lazy" sizes="(min-width: 640px) 480px, 78vw" className="aspect-[4/5] w-full object-cover" />
                <p className="mt-3 text-2xl font-semibold">{label}</p>
              </li>
            ))}
          </ul>
          <p className="px-5 text-base">Sample photos. Photos of your own work go here.</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 sm:py-32">
          <p className="vs-h text-5xl text-[#a82410] sm:text-8xl">{REVIEWS[0][0]}</p>
          <p className="mt-4 text-xl">{REVIEWS[0][1]}. Rated 4.6 from 90 Google reviews.</p>
        </section>

        <section className="grid md:grid-cols-2">
          <img {...photo("lengths")} alt={photo("lengths").alt} loading="lazy" sizes="(min-width: 768px) 50vw, 100vw" className="h-full min-h-80 w-full object-cover" />
          <div className="bg-[#d8361b] px-5 py-14 text-white sm:px-12 sm:py-20">
            <h2 className="vs-h text-5xl sm:text-6xl">Prices</h2>
            <dl className="mt-8 grid gap-3 text-2xl">
              {SERVICES.map((s) => (
                <div key={s} className="flex justify-between gap-4"><dt className="font-semibold">{s}</dt><dd className="whitespace-nowrap">₹ your price</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="ask" className="scroll-mt-6 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
            <h2 className="vs-h mb-10 text-5xl sm:text-7xl">Ask for a time</h2>
            <Booking ladies="curls" gents="beard" />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:py-24 md:grid-cols-2">
          <h2 className="vs-h text-5xl sm:text-7xl">Beside the Fish Market, one floor up.</h2>
          <div className="text-xl">
            <p>First floor, Vasco Arcade, near Al-Shama Hotel, Vaddem, Vasco da Gama, Goa 403802</p>
            <p className="mt-4">9 AM to 10 PM, Tuesday to Sunday. Closed on Monday.</p>
            <a href={MAPS} target="_blank" rel="noreferrer" className="mt-6 inline-block bg-[#1d1512] px-6 py-3 font-semibold text-white hover:bg-[#d8361b]">Get directions</a>
          </div>
        </section>
      </main>
      <OwnerNote className="bg-white" />
    </div>
  );
}
