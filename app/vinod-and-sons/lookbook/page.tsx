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
        <section className="mx-auto max-w-7xl px-5 pt-5 pb-16 sm:pt-8 sm:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-1">
            <p className="vs-sign text-[3.2rem] text-[#b82c14] sm:text-8xl">Vinod &amp; Sons</p>
            <p className="text-lg sm:pb-2 sm:text-xl"><Status /></p>
          </div>
          <div className="mt-4 grid grid-cols-[1.55fr_1fr] items-end gap-3 sm:mt-6 sm:gap-5 md:grid-cols-[1.7fr_1fr]">
            <img {...photo("redHero")} alt={photo("redHero").alt} sizes="(min-width: 768px) 800px, 90vw" fetchPriority="high" className="h-[46svh] w-full object-cover object-[66%_30%] md:h-[66svh]" />
            <div>
              <h1 className="vs-h mb-5 hidden text-3xl md:block lg:text-4xl">Hair for ladies and gents, one floor up in Vasco Arcade.</h1>
              <img {...photo("textured")} alt={photo("textured").alt} sizes="(min-width: 768px) 460px, 45vw" fetchPriority="high" className="h-[34svh] w-full object-cover object-[50%_25%] md:h-[44svh] md:object-[50%_34%]" />
            </div>
          </div>
          <p className="vs-h mt-5 text-[2rem] md:hidden">Hair for ladies and gents, one floor up in Vasco Arcade.</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xl">
            <a href="#ask" className="bg-[#1d1512] px-6 py-3 font-semibold text-white hover:bg-[#b82c14]">Ask for a time</a>
            <a href={TEL} className="tnum py-3 underline underline-offset-4">Call 80071 27171</a>
          </p>
        </section>

        <section aria-label="Looks">
          <ul className="vs-swipe px-5 pb-4" tabIndex={0} aria-label="Swipe through looks">
            {LOOKS.map(([p, label], i) => (
              <li key={p} className={i % 2 ? "w-[52vw] max-w-[19rem] self-end" : "w-[74vw] max-w-[31rem]"}>
                <img {...photo(p)} alt={photo(p).alt} loading="lazy" sizes="(min-width: 640px) 480px, 78vw" className={`w-full object-cover ${i % 2 ? "aspect-[3/4]" : "aspect-[5/6]"}`} />
                <p className="mt-3 text-xl font-semibold sm:text-2xl">{label}</p>
              </li>
            ))}
          </ul>
          <p className="px-5 text-base">Sample photos. Photos of your own work go here.</p>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-28 md:grid-cols-[1.5fr_1fr] md:gap-20">
          <div>
            <h2 className="vs-sign text-6xl text-[#b82c14] sm:text-7xl">Prices</h2>
            <dl className="mt-6">
              {SERVICES.map((s) => (
                <div key={s} className="flex items-baseline justify-between gap-4 py-2 sm:py-3"><dt className="vs-h text-[2rem] sm:text-6xl">{s}</dt><dd className="text-lg whitespace-nowrap sm:text-2xl">₹ your price</dd></div>
              ))}
            </dl>
          </div>
          <figure className="max-md:pl-[22vw]">
            <img {...photo("lengths")} alt={photo("lengths").alt} loading="lazy" sizes="(min-width: 768px) 440px, 72vw" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="mt-5"><span className="block text-2xl leading-snug font-semibold text-[#a82410]">{REVIEWS[0][0]}</span><span className="mt-2 block">{REVIEWS[0][1]}. Rated 4.6 from 90 Google reviews.</span></figcaption>
          </figure>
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
