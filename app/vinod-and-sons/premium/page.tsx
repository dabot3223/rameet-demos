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
      <main>
        <section className="mx-auto max-w-7xl px-5 pt-6 sm:pt-10">
          <div className="grid items-end gap-x-14 gap-y-4 md:grid-cols-[1.1fr_1fr]">
            <h1 className={`${serif} text-[3.6rem] sm:text-8xl lg:text-[8.5rem]`}>Vinod &amp;&nbsp;Sons</h1>
            <div className="text-xl sm:pb-3">
              <p>Hair for ladies and gents. First floor, Vasco Arcade, beside the Fish Market.</p>
              <p className="mt-1"><Status /></p>
              <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#ask" className={solid}>Ask for a time</a>
                <a href={TEL} className="tnum py-2 underline underline-offset-4">Call 80071 27171</a>
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-[1fr_1.25fr] gap-3 sm:mt-12 sm:gap-5">
            <img {...photo("darkCurls")} alt={photo("darkCurls").alt} sizes="(min-width: 768px) 560px, 45vw" fetchPriority="high" className="h-[42svh] w-full object-cover object-[50%_55%] brightness-125 md:h-[70svh]" />
            <img {...photo("comb")} alt={photo("comb").alt} sizes="(min-width: 768px) 800px, 90vw" fetchPriority="high" className="h-[42svh] w-full object-cover object-[45%_40%] md:h-[70svh]" />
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
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:py-36 md:grid-cols-[1fr_0.8fr]">
          <figure>
            <blockquote className={`${serif} text-4xl sm:text-6xl`}>{REVIEWS[0][0]}</blockquote>
            <figcaption className="mt-7 text-lg text-[#efe9df]/80">{REVIEWS[0][1]}. The salon is rated 4.6 from 90 Google reviews.</figcaption>
          </figure>
          <img {...photo("darkLong")} alt={photo("darkLong").alt} loading="lazy" sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[3/4] w-full object-cover" />
        </section>

        <section className="mx-auto grid max-w-7xl items-end gap-8 px-5 pb-24 sm:pb-36 md:grid-cols-[1.5fr_1fr] md:gap-14">
          <figure>
            <img {...photo("fade")} alt={photo("fade").alt} loading="lazy" sizes="(min-width: 768px) 760px, 92vw" className="aspect-[4/3] w-full object-cover object-[50%_35%]" />
            <figcaption className="mt-2 text-base">Sample photos. Photos of your own work go here.</figcaption>
          </figure>
          <div className="md:pb-9">
            <h2 className={`${serif} text-5xl sm:text-6xl`}>Ask for Yogesh, Akbar or Suraj.</h2>
            <p className="mt-5 text-xl">Customers thank them by name in Google reviews.</p>
          </div>
        </section>

        <section id="ask" className="scroll-mt-6 bg-[#efe9df] text-[#0c1412]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <h2 className={`${serif} mb-12 text-5xl sm:text-8xl`}>Ask for a time</h2>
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
