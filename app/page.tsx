import Image from "next/image";
import Link from "next/link";

const DEMOS = [
  {
    href: "/business",
    shot: "business",
    kind: "Business website",
    name: "Coconut Lane Stays",
    text: "A mobile-first website for a small Goa homestay: rooms with prices, the house, guest reviews and an enquiry form that checks the dates and prepares a WhatsApp message.",
    stack: "Next.js · Tailwind CSS · SEO",
  },
  {
    href: "/gym",
    shot: "gym",
    kind: "Gym management dashboard",
    name: "PulseGym Admin",
    text: "Opens on today’s job: who needs a renewal reminder. Members with search and filters, an add-member form, trainers and monthly earnings.",
    stack: "React · TypeScript · Next.js",
  },
  {
    href: "/booking",
    shot: "booking",
    kind: "Appointment booking system",
    name: "Glow Studio",
    text: "Customers choose a service, a day and a free slot. Taken and past slots are blocked, and the owner sees every booking with expected revenue.",
    stack: "React · Next.js · state management",
  },
  {
    href: "/business?chat=1",
    shot: "chatbot",
    kind: "AI assistant for a website",
    name: "Ask Coconut Lane",
    text: "Answers guests’ questions from the homestay’s own information, however they word them. When the answer isn’t there, it says so and opens the enquiry form. The AI model runs in your browser.",
    stack: "React · Next.js · Transformers.js",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#1d1b18]">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-10 sm:pt-24">
        <h1 className="font-display text-5xl sm:text-7xl font-semibold leading-[0.98] rise">Rameet Khorjuvekar</h1>
        <p className="mt-5 text-lg sm:text-xl text-[#1d1b18]/70 max-w-2xl leading-relaxed rise-late">
          Full-stack developer in Goa, India. These are working demos of the websites and web apps I
          build. They run on sample data in your browser, so click around: nothing you type leaves your
          device.
        </p>
      </div>

      <ul className="max-w-6xl mx-auto px-5">
        {DEMOS.map((d, i) => (
          <li key={d.href} className="grid gap-8 py-14 border-t border-[#1d1b18]/12 md:grid-cols-[1.35fr_1fr] md:items-center">
            <Link href={d.href} className={`relative block group ${i % 2 ? "md:order-2" : ""}`} aria-label={`Open the ${d.name} demo`}>
              <Image
                src={`/shots/${d.shot}-desktop.png`}
                alt={`${d.name} demo on a desktop screen`}
                width={1440}
                height={900}
                className="w-full h-auto rounded-md border border-[#1d1b18]/12 shadow-[0_18px_40px_-18px_rgba(29,27,24,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
              />
              <Image
                src={`/shots/${d.shot}-mobile.png`}
                alt=""
                width={390}
                height={844}
                className="absolute -bottom-6 right-4 w-[22%] h-auto rounded-md border border-[#1d1b18]/15 shadow-[0_14px_30px_-12px_rgba(29,27,24,0.45)]"
              />
            </Link>
            <div>
              <p className="text-[#1d1b18]/55">{d.kind}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">{d.name}</h2>
              <p className="mt-4 leading-relaxed text-[#1d1b18]/80">{d.text}</p>
              <p className="mt-4 text-sm text-[#1d1b18]/55">{d.stack}</p>
              <Link href={d.href} className="mt-6 inline-block px-5 py-2.5 rounded-md bg-[#1d1b18] text-[#f5f3ee] hover:bg-[#35322d]">
                Open the demo
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <section className="bg-[#1d1b18] text-[#f5f3ee] mt-10">
        <div className="max-w-6xl mx-auto px-5 py-16 sm:py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold">Need something like this?</h2>
            <p className="mt-4 text-[#f5f3ee]/70 max-w-md leading-relaxed">
              Tell me what your business needs. I&apos;ll reply with a plan and a fixed quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:dabot3223@gmail.com?subject=Project%20enquiry" className="px-5 py-2.5 rounded-md bg-[#f5f3ee] text-[#1d1b18] font-medium hover:bg-white">
              Email me
            </a>
            <a href="https://rameet-world.vercel.app/tech" className="px-5 py-2.5 rounded-md border border-[#f5f3ee]/30 hover:border-[#f5f3ee]/70">
              Full portfolio
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
