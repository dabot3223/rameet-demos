import Link from "next/link";

export function DemoBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`w-full text-xs ${
        dark ? "bg-black text-white/80 border-b border-white/10" : "bg-slate-900 text-white/85"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong className="text-white">Demo project</strong> by Rameet Khorjuvekar · sample data,
          not a real business
        </span>
        <span className="flex gap-4">
          <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
            ← All demos
          </Link>
          <a
            href="https://rameet-world.vercel.app/tech"
            className="hover:text-white underline-offset-2 hover:underline"
          >
            Portfolio
          </a>
        </span>
      </div>
    </div>
  );
}
