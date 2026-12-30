import type { Metadata } from "next";
import { Big_Shoulders } from "next/font/google";
import { HoursBoard } from "./HoursBoard";
import { JoinForm } from "./JoinForm";
import { Building, Ceiling, StandingName } from "./Room";
import "./handstand.css";

const shoulders = Big_Shoulders({ variable: "--font-shoulders", subsets: ["latin"], weight: ["800", "900"], display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Sample website design for HANDSTAND Gym, Vasco" },
  description: "An unofficial sample design by Rameet Khorjuvekar. Not the gym's own website.",
  robots: { index: false, follow: false },
};

const MAPS = "https://www.google.com/maps/search/?api=1&query=HANDSTAND+Gym+%26+Power+Fitness+Vasco";

/** How many Google reviews mention each topic, from the public listing on 29 December 2026. */
const TOPICS: [string, number][] = [
  ["Trainers", 428],
  ["Diet plan", 39],
  ["Well-equipped gym", 28],
  ["Workout charts", 18],
  ["Form correction", 15],
  ["Beginner-friendly", 14],
];

const TRAINERS = [
  ["Anil", "Checked on a nervous beginner at every session for the first month."],
  ["Rituraj", "Patient, and careful about form."],
  ["Chetan and Aditya", "Explain each exercise clearly to a group of friends training together."],
  ["Viresh", "Friendly, and talks through every workout."],
  ["Sangmesh and Mahadev", "Thanked by name in a review of the gym."],
];

const PLANS = ["1 month", "3 months", "12 months"];

const QUESTIONS = [
  ["How can I pay?", "Credit card, debit card, Google Pay or contactless mobile payment."],
  ["Can I come without a membership?", "The gym's Google listing says a membership is required. Message the gym to ask about a visit first."],
  ["Is it wheelchair accessible?", "Google lists no wheelchair-accessible entrance or parking. Please call before you come."],
  ["Is there a restroom?", "Yes."],
];

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "hs-display text-5xl sm:text-7xl";
const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";

export default function HandstandSample() {
  return (
    <div className={`${shoulders.variable} hs min-h-screen bg-[#171615] text-white`}>
      <p className="bg-[#f8fcfa] px-5 py-2 text-center text-sm text-[#171615]">
        Sample design by Rameet Khorjuvekar. This is not HANDSTAND Gym&apos;s official website.
      </p>

      <header className={`${wrap} relative z-10 flex items-center justify-between gap-4 py-4`}>
        <a href="#top" className={`hs-display text-2xl ${focus}`}>HANDSTAND</a>
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {[["Trainers", "#trainers"], ["Hours", "#hours"], ["Plans", "#plans"], ["Find us", "#find"]].map(([t, h]) => (
            <a key={h} href={h} className={`hover:text-[#ff7a45] ${focus}`}>{t}</a>
          ))}
        </nav>
        <a href="tel:+919764237990" className={`tnum py-2 font-medium hover:text-[#ff7a45] ${focus}`}>Call 97642 37990</a>
      </header>

      <main>
        <section id="top" className="relative overflow-hidden">
          <Ceiling className="hs-ceiling" />
          <div className={`${wrap} relative pt-[clamp(8rem,20vw,17rem)]`}>
            <StandingName />
            <div className="relative -mt-[8vw] grid gap-6 pb-16 sm:pb-20 md:-mt-[min(10vw,7rem)] md:grid-cols-[1.3fr_1fr] md:items-end">
              <h1 className="hs-display text-[2.9rem] sm:text-7xl">Vasco trains on the fifth floor.</h1>
              <div>
                <p className="text-lg leading-relaxed text-white/85">
                  A gym opposite HQ Hotel, open from 5:30 in the morning. Rated 4.9 from 1,053 Google reviews.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a href="#join" className={`bg-[#f2561d] px-6 py-3 text-lg font-semibold text-[#171615] hover:bg-[#ff7a45] ${focus}`}>Ask about joining</a>
                  <a href="#hours" className={`py-3 underline underline-offset-4 hover:text-[#ff7a45] ${focus}`}>See the hours</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#eef1ef] text-[#171615]">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={`${h2} max-w-4xl`}>428 reviews talk about the trainers.</h2>
            <dl className="mt-12 grid gap-4">
              {TOPICS.map(([topic, n]) => (
                <div key={topic} className="grid grid-cols-[9rem_1fr] items-center gap-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="sm:text-lg">{topic}</dt>
                  <dd className="flex items-center gap-3">
                    <span className={`h-9 ${n > 100 ? "bg-[#f2561d]" : "bg-[#171615]"}`} style={{ width: `calc((100% - 4rem) * ${n / 428})` }} aria-hidden="true" />
                    <span className="hs-display tnum text-3xl">{n}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[#171615]/70">Number of Google reviews mentioning each topic, 29 December 2026.</p>
          </div>
        </section>

        <section id="trainers" className="scroll-mt-4">
          <div className={`${wrap} grid gap-12 py-20 sm:py-28 md:grid-cols-[1fr_1.35fr]`}>
            <div>
              <h2 className={h2}>Ask for them by name.</h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">
                Members name their trainers in Google reviews. Here is what they said about each one, in short.
              </p>
            </div>
            <ul className="grid gap-9">
              {TRAINERS.map(([name, text]) => (
                <li key={name}>
                  <h3 className="hs-display text-4xl text-[#ff6a30] sm:text-5xl">{name}</h3>
                  <p className="mt-2 text-lg text-white/85">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#f2561d] text-[#171615]">
          <figure className={`${wrap} py-20 sm:py-32`}>
            <blockquote className="hs-display text-6xl sm:text-[8.5rem]">“Nobody makes you feel judged.”</blockquote>
            <figcaption className="mt-8 text-lg">Venkatesh B., who joined as a complete beginner. Google review.</figcaption>
          </figure>
        </section>

        <section id="hours" className="scroll-mt-4">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>Before work or after it.</h2>
            <div className="mt-8"><HoursBoard /></div>
          </div>
        </section>

        <section id="plans" className="scroll-mt-4 bg-[#eef1ef] text-[#171615]">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className={h2}>Membership plans</h2>
            <p className="mt-5 max-w-xl text-lg">Sample layout. The gym&apos;s own plans and prices go here.</p>
            <table className="mt-10 w-full text-left">
              <thead className="sr-only"><tr><th>Plan</th><th>Price</th></tr></thead>
              <tbody>
                {PLANS.map((p) => (
                  <tr key={p} className="border-t-2 border-[#171615] last:border-b-2">
                    <th scope="row" className="hs-display py-5 text-4xl sm:text-6xl">{p}</th>
                    <td className="py-5 text-right">
                      <span className="inline-block border-2 border-dashed border-[#171615]/50 px-4 py-2 text-lg">₹ your price</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="find" className="scroll-mt-4">
          <div className={`${wrap} grid items-center gap-12 py-20 sm:py-28 md:grid-cols-2`}>
            <Building className="hs-floors w-full max-w-md" />
            <div>
              <h2 className={h2}>Look up. Fifth floor.</h2>
              <address className="mt-6 text-xl leading-relaxed not-italic text-white/90">
                1930, Swatantra Path, opposite The HQ Hotel<br />Vaddem, Vasco da Gama, Goa 403802
              </address>
              <a href={MAPS} target="_blank" rel="noreferrer" className={`mt-8 inline-block bg-white px-6 py-3 text-lg font-semibold text-[#171615] hover:bg-[#dfe5e2] ${focus}`}>
                Get directions
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[#2b2a28]">
          <div className={`${wrap} grid gap-10 py-20 sm:py-24 md:grid-cols-[1fr_1.35fr]`}>
            <h2 className={h2}>Before you come</h2>
            <dl className="grid gap-8">
              {QUESTIONS.map(([q, a]) => (
                <div key={q}>
                  <dt className="text-xl font-semibold">{q}</dt>
                  <dd className="mt-1 text-lg text-white/80">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="join" className="bg-[#f2561d] text-[#171615]">
          <div className={`${wrap} grid gap-10 py-20 sm:py-28 md:grid-cols-2`}>
            <div>
              <h2 className={h2}>Tell the gym what you want to do.</h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed">
                Answer three things and your WhatsApp message is written for you.
              </p>
            </div>
            <JoinForm />
          </div>
        </section>
      </main>

      <footer className="bg-[#eef1ef] text-[#171615]">
        <div className={`${wrap} grid gap-6 py-14 md:grid-cols-[1fr_1.6fr]`}>
          <h2 className="hs-display text-4xl">For the gym&apos;s owner</h2>
          <div className="max-w-xl space-y-3 text-lg">
            <p>The rating, review counts, trainer names, hours and address come from your public Google listing on 29 December 2026.</p>
            <p>To finish it: your logo, your photos, your plans and prices, and the trainers you want shown.</p>
            <p>Designed by Rameet Khorjuvekar, web developer in Vasco.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
