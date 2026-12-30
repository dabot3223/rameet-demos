/* eslint-disable @next/next/no-img-element */
import { MAPS, REVIEWS, SERVICES } from "../data";
import { Booking } from "../Booking";
import { photo } from "../photos";
import { OwnerNote } from "../OwnerNote";
import { Status } from "../Status";


const QUESTIONS = [
  ["How can I pay?", "Credit card, debit card or contactless mobile payment."],
  ["Can I bring my child?", "Yes. Google lists the salon as good for kids."],
  ["Is there a lift or ramp?", "The salon is on the first floor, and Google lists no wheelchair-accessible entrance. Please call before you come."],
];

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "vs-h text-5xl sm:text-7xl";
const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";

export default function VinodSample() {
  return (
    <div className="bg-[#f5f8fc] [--accent:#1f3fa8] [--panel:#a9cdf2]">
      <header className={`${wrap} flex items-center justify-between gap-4 py-4`}>
        <nav aria-label="Main" className="flex gap-5 sm:gap-7">
          {[["Prices", "#prices"], ["Reviews", "#reviews"], ["Find us", "#find"]].map(([t, h]) => (
            <a key={h} href={h} className={`py-2 whitespace-nowrap hover:text-[#1f3fa8] hover:underline ${h === "#find" ? "max-[359px]:hidden" : ""} ${focus}`}>{t}</a>
          ))}
        </nav>
        <a href="tel:+918007127171" className={`tnum py-2 font-semibold whitespace-nowrap hover:text-[#1f3fa8] ${focus}`}><span className="max-sm:sr-only">Call </span>80071 27171</a>
      </header>

      <main>
        <section id="top" className="bg-[#1f3fa8] text-white">
          <div className="mx-auto grid max-w-6xl md:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col justify-center px-5 py-9 md:min-h-[34rem] md:py-14 md:pr-12">
              <p className="vs-sign text-4xl sm:text-5xl">Vinod &amp; Sons</p>
              <h1 className="vs-h mt-5 text-5xl sm:text-7xl">Haircuts, hair spa and keratin in Vasco.</h1>
              <p className="mt-5 text-xl">For ladies and gents.<br /><Status /></p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#book" className={`inline-block bg-white px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-[#a9cdf2] ${focus}`}>Ask for a time</a>
                <a href="tel:+918007127171" className={`inline-block border-2 border-white px-6 py-3 text-xl font-semibold hover:bg-white hover:text-[#171c1a] ${focus}`}>Call</a>
              </div>
            </div>
            <figure className="relative min-h-72">
              <img {...photo("studio")} alt={photo("studio").alt} sizes="(min-width: 768px) 520px, 100vw" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
              <figcaption className="absolute right-3 bottom-2 text-base text-[#171c1a]">Sample photo</figcaption>
            </figure>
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
              <img {...photo("dry")} alt={photo("dry").alt} loading="lazy" sizes="(min-width: 768px) 460px, 92vw" className="col-span-2 aspect-[4/3] w-full object-cover" />
              <img {...photo("trim")} alt={photo("trim").alt} loading="lazy" sizes="(min-width: 768px) 230px, 46vw" className="aspect-[3/4] w-full object-cover" />
              <img {...photo("clipper")} alt={photo("clipper").alt} loading="lazy" sizes="(min-width: 768px) 400px, 80vw" className="aspect-[3/4] w-full object-cover" />
              <p className="col-span-2 text-base">Sample photos. Your salon&apos;s photos go here.</p>
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-4 bg-[#1f3fa8] text-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className="vs-h max-w-4xl text-5xl sm:text-8xl">“My all time fixed salon”</h2>
            <p className="mt-5 text-xl">Nitish Chauhan, who says he would travel 4 to 5 kilometres to visit.</p>
            <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
              <p className="text-xl"><span className="vs-h tnum block text-8xl">4.6</span>out of 5, from 90 Google reviews</p>
              <ul className="grid gap-7">
                {REVIEWS.map(([q, by]) => (
                  <li key={by}><p className="text-2xl leading-snug font-semibold text-balance sm:text-3xl">{q}</p><p className="mt-1">{by}</p></li>
                ))}
                <li className="mt-5"><p className="vs-h text-4xl sm:text-5xl">Ask for Yogesh, Akbar or Suraj.</p><p className="mt-2">Customers thank them by name in Google reviews.</p></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="find" className="scroll-mt-4 bg-[#171c1a] text-white">
          <div className={`${wrap} grid gap-14 py-20 sm:py-28 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>Beside the Fish Market, one floor up.</h2>
              <address className="mt-6 text-2xl leading-relaxed not-italic">
                First floor, Vasco Arcade<br />near Al-Shama Hotel, Vaddem<br />Vasco da Gama, Goa 403802
              </address>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`mt-8 inline-block bg-white px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-[#a9cdf2] ${focus}`}>Get directions</a>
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
            <Booking ladies="curlyClient" gents="blueShirt" />
          </div>
        </section>
      </main>

      <OwnerNote />
    </div>
  );
}
