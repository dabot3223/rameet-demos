/* eslint-disable @next/next/no-img-element */
import { Bodoni_Moda } from "next/font/google";
import { Booking } from "../Booking";
import { MAPS, REVIEWS, SERVICES, TEL } from "../data";
import { OwnerNote } from "../OwnerNote";
import { photo } from "../photos";
import { Status } from "../Status";

const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], display: "swap" });
const serif = "font-[family-name:var(--font-bodoni)] font-normal leading-[1.02] tracking-tight";
const solid = "bg-[#efe9df] px-7 py-4 text-xl font-semibold text-[#0c1412] hover:bg-white";
const line = "border border-[#efe9df] px-7 py-3 text-lg hover:bg-[#efe9df] hover:text-[#0c1412]";

export default function PremiumVersion() {
  return (
    <div className={`${bodoni.variable} bg-[#0c1412] text-[#efe9df] [--accent:#0c1412]`}>
      <header className="absolute inset-x-0 top-6 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-lg">
          <a href="#ask" className="py-2 hover:underline">Appointments</a>
          <a href={TEL} className="tnum py-2 hover:underline">80071 27171</a>
        </div>
      </header>
      <main>
        <section className="relative flex min-h-[calc(100svh-1.5rem)] items-end">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-[minmax(0,1fr)] overflow-hidden brightness-[0.62]">
            <img {...photo("darkCurls")} alt={photo("darkCurls").alt} sizes="(min-width: 768px) 50vw, 90vw" fetchPriority="high" className="h-full w-full object-cover object-[50%_60%] brightness-150" />
            <img {...photo("comb")} alt={photo("comb").alt} sizes="(min-width: 768px) 60vw, 140vw" fetchPriority="high" className="h-full w-full object-cover object-[45%_40%]" />
          </div>
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-14">
            <h1 className={`${serif} text-[19vw] md:text-[13vw]`}>Vinod &amp; Sons</h1>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
              <p className="max-w-md text-xl">Hair and beauty for ladies and gents. First floor, Vasco Arcade.</p>
              <a href="#ask" className={solid}>Request an appointment</a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:py-32">
          <h2 className="sr-only">Services</h2>
          <dl>
            {SERVICES.map((s) => (
              <div key={s} className="flex flex-wrap items-baseline justify-between gap-x-6 py-2 sm:py-3">
                <dt className={`${serif} text-[2.1rem] sm:text-8xl`}>{s}</dt><dd className="text-xl whitespace-nowrap sm:text-3xl">₹ your price</dd>
              </div>
            ))}
          </dl>
          <a href="#ask" className={`${solid} mt-10 inline-block`}>Request an appointment</a>
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:py-36 md:grid-cols-[1fr_0.8fr]">
          <figure>
            <blockquote className={`${serif} text-4xl sm:text-6xl`}>{REVIEWS[0][0]}</blockquote>
            <figcaption className="mt-7 text-lg text-[#efe9df]/80">{REVIEWS[0][1]}. The salon is rated 4.6 from 90 Google reviews.</figcaption>
          </figure>
          <img {...photo("darkLong")} alt={photo("darkLong").alt} loading="lazy" sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[3/4] w-full object-cover" />
        </section>

        <section className="relative">
          <img {...photo("fade")} alt={photo("fade").alt} loading="lazy" sizes="100vw" className="h-[80svh] w-full object-cover object-[50%_35%] brightness-75" />
          <p className="absolute right-4 bottom-3 text-base">Sample photo</p>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-24 text-center sm:py-36">
          <h2 className={`${serif} text-5xl sm:text-8xl`}>Ask for Yogesh, Akbar or Suraj.</h2>
          <p className="mt-6 text-lg text-[#efe9df]/80">Customers thank them by name in Google reviews.</p>
        </section>

        <section id="ask" className="scroll-mt-6 bg-[#efe9df] text-[#0c1412]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <h2 className={`${serif} mb-12 text-5xl sm:text-8xl`}>Request an appointment</h2>
            <Booking ladies="darkCurls" gents="coat" />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2">
          <h2 className={`${serif} text-5xl sm:text-7xl`}>Vasco Arcade, first floor</h2>
          <div className="text-xl leading-relaxed">
            <p>Beside the Fish Market, near Al-Shama Hotel, Vaddem, Vasco da Gama, Goa 403802</p>
            <p className="mt-4">9 AM to 10 PM, Tuesday to Sunday. Closed on Monday.<br /><Status /></p>
            <a href={MAPS} target="_blank" rel="noreferrer" className={`${line} mt-7 inline-block`}>Get directions</a>
          </div>
        </section>
      </main>
      <OwnerNote className="bg-[#efe9df] text-[#0c1412]" />
    </div>
  );
}
