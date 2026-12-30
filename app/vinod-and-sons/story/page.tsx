import { MAPS, REVIEWS, SERVICES } from "../data";
import { Booking } from "../Booking";
import { Scissors } from "../Scissors";
import { Story } from "./Story";
import { Status } from "../Status";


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
    <div>
      <div className="sticky top-6 z-40 bg-[#f7f9f7]">
        <header className={`${wrap} flex h-[calc(var(--bar)-1.5rem)] items-center justify-between gap-4`}>
          <nav aria-label="Main" className="flex gap-5 sm:gap-7">
            {[["Prices", "#prices"], ["Book", "#book"], ["Find us", "#find"]].map(([t, h]) => (
              <a key={h} href={h} className={`py-2 whitespace-nowrap hover:text-[#087f68] hover:underline ${focus}`}>{t}</a>
            ))}
          </nav>
          <a href="tel:+918007127171" className={`tnum py-2 font-semibold whitespace-nowrap hover:text-[#087f68] ${focus}`}><span className="max-sm:sr-only">Call </span>80071 27171</a>
        </header>
      </div>

      <main>
        <Story>
          <div className="grid h-full min-h-[inherit] grid-rows-[auto_minmax(0,1fr)] bg-[#f7f9f7] md:grid-cols-2 md:grid-rows-1">
            <div className="flex flex-col justify-center px-5 pt-3 pb-6 md:py-10 md:pr-12 md:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
              <p className="vs-sign text-[clamp(3.4rem,16vw,5rem)] text-[#087f68] lg:text-[6.5rem]">Vinod<br />&amp; Sons</p>
              <h1 className="vs-h mt-5 max-w-md text-[2rem] sm:text-5xl">Hair and beauty for ladies and gents in Vasco.</h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href="#book" className={button}>Ask for a time</a>
                <span className="text-xl"><Status /></span>
              </div>
            </div>
            <div className="flex min-h-0 items-center justify-center bg-[#b9c522] px-6 py-3 md:py-8">
              <Scissors className="h-full max-h-[40rem] w-full max-w-[34rem]" />
            </div>
          </div>
        </Story>

        <section id="prices" className="scroll-mt-[var(--bar)]">
          <div className={`${wrap} py-16 sm:py-24`}>
            <h2 className={h2}>Rate card</h2>
            <p className="mt-4 max-w-md text-xl">Services customers name in reviews. The salon&apos;s full list and prices go here.</p>
            <dl className="mt-10">
              {SERVICES.map((s) => (
                <div key={s} className="vs-settle flex items-baseline gap-3 py-3 sm:gap-5">
                  <dt className="vs-h text-3xl sm:text-6xl">{s}</dt>
                  <dd className="flex flex-1 items-baseline gap-3 sm:gap-5">
                    <span className="flex-1 border-b-3 border-dotted border-[#171c1a]/35" aria-hidden="true" />
                    <span className="text-xl whitespace-nowrap text-[#171c1a]/70 sm:text-2xl">₹ your price</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-[var(--bar)]">
          <ul className={`${wrap} grid gap-12 py-10 text-[#087f68] sm:py-16`}>
            {REVIEWS.map(([q, by], i) => (
              <li key={by} className={`vs-settle max-w-2xl ${i === 1 ? "md:ml-auto" : ""}`}>
                <p className="vs-h text-4xl sm:text-6xl">{q}</p>
                <p className="mt-3 text-[#171c1a]">{by}, Google review</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="book" className="scroll-mt-[var(--bar)]">
          <div className={`${wrap} py-16 sm:py-24`}>
            <h2 className={h2}>Ask for a time</h2>
            <p className="mt-4 mb-10 max-w-xl text-xl">Choose what you want and your WhatsApp message is written for you.</p>
            <Booking />
          </div>
        </section>

        <section id="find" className="vs-floor scroll-mt-[var(--bar)] bg-[#171c1a] text-white">
          <div className={`${wrap} grid gap-14 pt-24 pb-20 sm:pt-36 sm:pb-28 md:grid-cols-2`}>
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
      </main>

      <footer className="bg-[#171c1a] text-white">
        <div className={`${wrap} grid gap-6 pt-4 pb-16 md:grid-cols-2`}>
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
