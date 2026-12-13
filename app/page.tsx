import Link from "next/link";

const DEMOS = [
  {
    href: "/business",
    title: "Business website",
    name: "Coconut Lane Stays",
    text: "A fast, mobile-first website for a small Goa homestay: rooms, highlights, reviews and a date-checking enquiry form that prepares a WhatsApp message.",
    tags: ["Next.js", "Tailwind CSS", "SEO", "Responsive"],
    accent: "from-emerald-500 to-teal-600",
  },
  {
    href: "/gym",
    title: "Gym management dashboard",
    name: "PulseGym Admin",
    text: "Members, plans, renewals due, trainers and monthly earnings, with search, filters, an add-member form and WhatsApp reminder previews.",
    tags: ["React", "TypeScript", "Dashboard", "Charts"],
    accent: "from-orange-500 to-rose-600",
  },
  {
    href: "/booking",
    title: "Appointment booking system",
    name: "Glow Studio Bookings",
    text: "Customers pick a service, day and free time slot; the owner sees and manages every booking in an admin view. Double-booking is blocked.",
    tags: ["React", "State management", "Forms", "Admin panel"],
    accent: "from-violet-500 to-indigo-600",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto px-5 py-16">
        <p className="text-sm tracking-widest text-slate-400 uppercase mb-3">Demo projects</p>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-4">
          Rameet Khorjuvekar
          <span className="block text-slate-400 text-xl sm:text-2xl mt-2 font-normal">
            Full-stack developer · React, Next.js, Node.js · Goa, India
          </span>
        </h1>
        <p className="max-w-2xl text-slate-300 leading-relaxed mb-10">
          Working examples of the kind of websites and web apps I build. They run on sample data in
          your browser, so you can click around freely — nothing you enter leaves your device.
        </p>

        <div className="grid gap-5 md:grid-cols-3">
          {DEMOS.map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-white/30 transition-colors flex flex-col"
            >
              <div className={`h-28 bg-gradient-to-br ${d.accent} p-5 flex items-end`}>
                <span className="text-white font-semibold text-lg drop-shadow">{d.name}</span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h2 className="font-semibold mb-2">{d.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">{d.text}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {d.tags.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-sky-400 group-hover:underline">Open demo →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold mb-1">Want something like this for your business?</h2>
            <p className="text-sm text-slate-400">
              See my full portfolio and work history, or email me about your project.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href="https://rameet-world.vercel.app/tech"
              className="px-4 py-2 rounded-lg border border-white/15 hover:border-white/40 text-sm"
            >
              Portfolio
            </a>
            <a
              href="mailto:dabot3223@gmail.com?subject=Project%20enquiry"
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm"
            >
              Email me
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
