import type { Metadata } from "next";
import { Hind, Lalezar } from "next/font/google";
import { photo } from "./data";
import { Menu, Order, OrderBar, OwnerDesk, ShopProvider, TableBooking } from "./Shop";
import { Thali } from "./Thali";
import "./tirphal.css";

const lalezar = Lalezar({ variable: "--font-lalezar", subsets: ["latin"], weight: "400", display: "swap" });
const hind = Hind({ variable: "--font-hind", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Sample restaurant website by Rameet Khorjuvekar" },
  description: "A working sample: menu with prices, WhatsApp orders and table booking. Tirphal is an invented restaurant.",
  robots: { index: false, follow: false },
};

const wrap = "mx-auto max-w-6xl px-5";
const h2 = "tp-display text-5xl sm:text-7xl";

const QUESTIONS = [
  ["How spicy is the food?", "The curries are medium. Write “less spicy” in your message and the kitchen will adjust."],
  ["Can I change my order?", "Yes, reply in the same WhatsApp chat before cooking starts."],
  ["How do I pay?", "UPI or cash, when you collect or when it arrives."],
  ["Do you cook for parties?", "Yes. Message at least two days ahead with the number of people."],
];

export default function RestaurantSample() {
  return (
    <ShopProvider>
      <div className={`${lalezar.variable} ${hind.variable} tp min-h-screen bg-[var(--pale)] text-[var(--ink)]`}>
        <p className="bg-white px-4 py-2 text-center text-sm">Sample website by Rameet Khorjuvekar. Tirphal is not a real restaurant.</p>

        <section className="grid bg-[var(--pink)] md:min-h-[calc(100svh-2.25rem)] md:grid-cols-[1.05fr_1fr]">
          <div className="order-2 flex flex-col justify-between gap-8 px-5 pt-6 pb-10 md:order-1 md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:pr-10 md:py-8">
            <nav aria-label="Main" className="hidden gap-7 text-lg md:flex">
              {[["Menu", "#menu"], ["Your order", "#order"], ["Book a table", "#table"], ["Find us", "#find"]].map(([t, h]) => (
                <a key={h} href={h} className="py-1 underline-offset-4 hover:underline">{t}</a>
              ))}
            </nav>
            <div>
              <h1>
                <span className="tp-display block text-[clamp(5rem,12.5vw,11.5rem)] leading-[0.8] text-[var(--kokum)]">Tirphal</span>
                <span className="mt-5 block max-w-md text-2xl leading-snug font-medium sm:text-3xl">Goan fish, thalis and curries, cooked the home way.</span>
              </h1>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#menu" className="inline-flex min-h-13 items-center bg-[var(--leaf)] px-7 text-xl font-semibold text-white hover:bg-[#143f24]">Order from the menu</a>
                <a href="#table" className="py-2 text-xl font-medium underline underline-offset-4">Book a table</a>
              </div>
            </div>
            <p className="hidden text-lg md:block">Open every day, 12 to 3:30 and 7 to 10:30</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...photo("table")} sizes="(min-width: 768px) 50vw, 100vw" fetchPriority="high" className="order-1 h-[46svh] w-full object-cover object-top md:order-2 md:h-full md:max-h-[calc(100svh-2.25rem)] md:object-center" />
        </section>

        <main>
          <section id="menu" className={`${wrap} scroll-mt-4 py-16 sm:py-24`}><Menu /></section>

          <section id="order" className="scroll-mt-0 bg-[var(--pink)]"><div className={`${wrap} py-16 sm:py-24`}><Order /></div></section>

          <section className={`${wrap} py-16 sm:py-28`}><Thali /></section>

          <section className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...photo("boat")} sizes="100vw" loading="lazy" className="h-[62svh] w-full object-cover object-[60%_60%] md:h-[88svh]" />
            <div className="bg-[#16406b] text-white md:absolute md:top-0 md:left-0 md:max-w-xl">
              <div className="px-5 py-10 md:p-12">
                <h2 className={h2}>The boats decide the fish.</h2>
                <p className="mt-4 text-xl leading-relaxed">Some days it&apos;s pomfret, some days only bangda. The fish and the price on the menu change with the morning&apos;s catch.</p>
              </div>
            </div>
          </section>

          <section id="table" className="scroll-mt-0 bg-white">
            <div className="grid md:grid-cols-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...photo("room")} sizes="(min-width: 768px) 50vw, 100vw" loading="lazy" className="h-64 w-full object-cover md:h-full" />
              <div className="max-w-xl px-5 py-14 md:p-14 lg:p-20">
                <h2 className={`${h2} mb-8`}>Book a table</h2>
                <TableBooking />
              </div>
            </div>
          </section>

          <section className={`${wrap} grid gap-10 py-16 sm:py-24 md:grid-cols-[1fr_1.4fr]`}>
            <h2 className={h2}>Before you order</h2>
            <dl className="grid gap-7">
              {QUESTIONS.map(([q, a]) => (
                <div key={q}>
                  <dt className="text-xl font-semibold">{q}</dt>
                  <dd className="mt-1 text-lg">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="find" className="bg-[var(--kokum)] text-white">
            <div className={`${wrap} grid gap-10 py-16 sm:py-24 md:grid-cols-2`}>
              <div>
                <h2 className={h2}>Come and eat</h2>
                <dl className="mt-8 grid max-w-sm gap-4 text-xl">
                  <div><dt className="font-semibold">Lunch</dt><dd>12 to 3:30, every day</dd></div>
                  <div><dt className="font-semibold">Dinner</dt><dd>7 to 10:30, every day</dd></div>
                </dl>
              </div>
              <p className="flex min-h-56 items-center justify-center border-2 border-dashed border-white/70 p-8 text-center text-xl">Your address, Google map and a directions button go here.</p>
            </div>
          </section>

          <section className="bg-[var(--ink)] text-white">
            <div className={`${wrap} py-16 sm:py-24`}>
              <h2 className={`${h2} max-w-3xl`}>Own a restaurant? Change a price.</h2>
              <p className="mt-5 mb-10 max-w-xl text-xl leading-relaxed">Try it below. The menu on this page changes too. On your own site, you would do this from your phone after a login.</p>
              <OwnerDesk />
            </div>
          </section>
        </main>

        <footer className="bg-white">
          <div className={`${wrap} grid gap-6 pt-14 pb-28 md:grid-cols-[1fr_1.4fr]`}>
            <h2 className="tp-display text-4xl">About this sample</h2>
            <div className="max-w-xl space-y-3 text-lg">
              <p>The restaurant, dishes, prices and hours are invented. The photos are samples from Unsplash.</p>
              <p>For your restaurant I would use your name, logo, menu, prices and photos. Orders go straight to your WhatsApp, so no delivery app takes a commission on them.</p>
              <p>What you type here stays in your browser unless you choose to send it.</p>
              <p>Designed by Rameet Khorjuvekar, web developer in Vasco.</p>
            </div>
          </div>
        </footer>
        <OrderBar />
      </div>
    </ShopProvider>
  );
}
