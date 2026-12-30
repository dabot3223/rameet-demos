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
          <div className={`${wrap} grid gap-8 pt-8 md:grid-cols-[1fr_1.05fr] md:gap-14 md:pt-14`}>
            <div className="md:pb-16">
              <p className="vs-sign text-4xl sm:text-5xl">Vinod &amp; Sons</p>
              <h1 className="vs-h mt-4 text-[2.6rem] sm:text-6xl">Haircuts, hair spa and keratin for ladies and gents.</h1>
              <p className="mt-4 text-xl">Vasco Arcade, one floor up. <span className="whitespace-nowrap"><Status /></span></p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#book" className={`inline-block bg-white px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-[#a9cdf2] ${focus}`}>Ask for a time</a>
                <a href="tel:+918007127171" className={`inline-block border-2 border-white px-6 py-3 text-xl font-semibold hover:bg-white hover:text-[#171c1a] ${focus}`}>Call</a>
              </div>
            </div>
            <div id="prices" className="-mb-16 scroll-mt-10 self-end bg-white px-5 pt-6 pb-7 text-[#171c1a] sm:px-9 sm:pt-8 md:-mb-24">
              <h2 className="vs-h text-4xl sm:text-5xl">Rate card</h2>
              <dl className="mt-4">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-baseline gap-3 py-2">
                    <dt className="text-2xl font-semibold max-[359px]:text-xl sm:text-3xl">{s}</dt>
                    <dd className="flex flex-1 items-baseline gap-3">
                      <span className="flex-1 border-b-3 border-dotted border-[#171c1a]/35" aria-hidden="true" />
                      <span className="text-xl whitespace-nowrap max-[359px]:text-base">₹ your price</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-base">Services customers name in reviews. The salon&apos;s full list goes here.</p>
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-4 bg-white">
          <div className={`${wrap} grid items-end gap-x-14 gap-y-10 pt-28 pb-16 sm:pt-44 sm:pb-24 md:grid-cols-[1fr_1.05fr]`}>
            <figure>
              <img {...photo("studio")} alt={photo("studio").alt} loading="lazy" sizes="(min-width: 768px) 520px, 92vw" className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
              <figcaption className="mt-2 text-base">Sample photos. Your salon&apos;s photos go here.</figcaption>
            </figure>
            <div className="text-[#1f3fa8]">
              <h2 className="flex items-end gap-4"><span className="vs-h tnum text-[8.5rem] leading-[0.75] sm:text-[13rem]">4.6</span><span className="text-xl leading-tight font-semibold sm:text-2xl">out of 5, from<br />90 Google reviews</span></h2>
              <p className="vs-h mt-10 text-4xl sm:text-5xl">“My all time fixed salon”</p>
              <p className="mt-2 text-lg text-[#171c1a]">Nitish Chauhan, who says he would travel 4 to 5 kilometres to visit.</p>
              <ul className="mt-7 grid gap-5">
                {REVIEWS.map(([q, by]) => (
                  <li key={by}><p className="text-2xl leading-snug font-semibold text-balance">{q}</p><p className="mt-1 text-[#171c1a]">{by}</p></li>
                ))}
              </ul>
              <p className="mt-7 text-xl text-[#171c1a]">Customers thank Yogesh, Akbar and Suraj by name.</p>
            </div>
          </div>
          <div className={`${wrap} grid grid-cols-[1.6fr_1fr] gap-3 pb-20 sm:grid-cols-[1.9fr_1fr_1fr] sm:pb-28`}>
            <img {...photo("dry")} alt={photo("dry").alt} loading="lazy" sizes="(min-width: 640px) 560px, 60vw" className="h-60 w-full object-cover sm:h-96" />
            <img {...photo("trim")} alt={photo("trim").alt} loading="lazy" sizes="(min-width: 640px) 300px, 40vw" className="h-60 w-full object-cover sm:h-96" />
            <img {...photo("clipper")} alt={photo("clipper").alt} loading="lazy" sizes="(min-width: 640px) 300px, 60vw" className="hidden h-96 w-full object-cover sm:block" />
          </div>
        </section>

        <section id="book" className="scroll-mt-4 bg-white">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>Ask for a time</h2>
            <p className="mt-4 mb-10 max-w-xl text-xl">Choose what you want and your WhatsApp message is written for you.</p>
            <Booking ladies="curlyClient" gents="blueShirt" />
          </div>
        </section>

        <section id="find" className="scroll-mt-4 bg-[#d9e8f8]">
          <div className={`${wrap} grid gap-14 py-20 sm:py-28 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>Beside the Fish Market, one floor up.</h2>
              <address className="mt-6 text-2xl leading-relaxed not-italic">
                First floor, Vasco Arcade<br />near Al-Shama Hotel, Vaddem<br />Vasco da Gama, Goa 403802
              </address>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`mt-8 inline-block bg-[#1f3fa8] px-6 py-3 text-xl font-semibold text-white hover:bg-[#171c1a] ${focus}`}>Get directions</a>
            </div>
            <div>
              <dl className="grid gap-5 text-2xl">
                <div><dt className="text-[#171c1a]/75">Tuesday to Sunday</dt><dd className="vs-h text-4xl sm:text-5xl">9 AM to 10 PM</dd></div>
                <div><dt className="text-[#171c1a]/75">Monday</dt><dd className="vs-h text-4xl sm:text-5xl">Closed</dd></div>
              </dl>
              <dl className="mt-12 grid gap-6">
                {QUESTIONS.map(([q, a]) => (
                  <div key={q}><dt className="text-xl font-bold">{q}</dt><dd className="mt-1 text-[#171c1a]/85">{a}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <OwnerNote className="bg-[#d9e8f8]" />
    </div>
  );
}
