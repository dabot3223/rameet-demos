/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

const DESIGNS = [
  ["story", "Story", "A visit to the salon that plays as you scroll."],
  ["business", "Business", "Clear and quick: prices, reviews, address."],
  ["booking", "Booking", "Made for getting appointments."],
  ["lookbook", "Lookbook", "Big photos of your work, like a magazine."],
  ["premium", "Premium", "Dark, calm and upmarket."],
];

export default function ChooseDesign() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
      <p className="vs-sign text-5xl text-[#087f68]">Vinod &amp; Sons</p>
      <h1 className="vs-h mt-5 text-5xl sm:text-7xl">Five designs. Which one feels like your salon?</h1>
      <p className="mt-4 max-w-xl text-xl">Tap one to open it. Parts of different designs can be combined.</p>
      <ol className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {DESIGNS.map(([slug, name, text]) => (
          <li key={slug}>
            <Link href={`/vinod-and-sons/${slug}`} className="group block focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#171c1a]">
              <img src={`/vinod/${slug}.jpg`} alt="" width={390} height={760} className="w-full border-2 border-[#171c1a]" />
              <span className="vs-h mt-4 block text-3xl group-hover:text-[#087f68] group-hover:underline">{name}</span>
              <span className="mt-1 block">{text}</span>
            </Link>
          </li>
        ))}
      </ol>
      <section className="mt-16 flex flex-wrap items-center justify-between gap-6 bg-[#b9c522] px-6 py-8 sm:px-10">
        <div className="max-w-xl">
          <h2 className="vs-h text-4xl sm:text-5xl">Coupons that bring customers back</h2>
          <p className="mt-3 text-xl">Add a visit at the counter and watch the customer earn a coupon.</p>
        </div>
        <Link href="/vinod-and-sons/coupons" className="bg-[#171c1a] px-6 py-3 text-xl font-semibold text-white hover:bg-[#087f68] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#171c1a]">Try the coupon system</Link>
      </section>
      <section className="mt-4 flex flex-wrap items-center justify-between gap-6 bg-[#087f68] px-6 py-8 text-white sm:px-10">
        <div className="max-w-xl">
          <h2 className="vs-h text-4xl sm:text-5xl">Bookings on WhatsApp</h2>
          <p className="mt-3 text-xl">Try the assistant: book as a customer, then accept it as the salon.</p>
        </div>
        <Link href="/vinod-and-sons/whatsapp" className="bg-white px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-[#b9c522] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white">Open the sample chat</Link>
      </section>
      <p className="mt-14 max-w-2xl">All five use sample photos from Unsplash and facts from your public Google listing on 30 December 2026. Prices are left blank for you.</p>
    </main>
  );
}
