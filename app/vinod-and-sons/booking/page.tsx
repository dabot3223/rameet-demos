import { MAPS, TEL } from "../data";
import { OwnerNote } from "../OwnerNote";
import { Status } from "../Status";
import { BookingApp } from "./BookingApp";

export default function BookingVersion() {
  return (
    <div className="bg-[#ffc629] text-[#171c1a]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-4 px-5 pt-8 pb-10">
        <div>
          <p className="vs-sign text-4xl">Vinod &amp; Sons</p>
          <h1 className="vs-h mt-3 text-5xl sm:text-7xl">Book your chair.</h1>
          <p className="mt-3 text-xl">Hair care for ladies and gents in Vasco.</p>
        </div>
        <p className="text-xl"><Status /><br /><a href={TEL} className="tnum underline underline-offset-4">Call 80071 27171</a></p>
      </header>
      <main>
        <BookingApp />
        <section className="bg-[#171c1a] text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
            <p className="vs-h max-w-2xl text-3xl sm:text-5xl">First floor, Vasco Arcade, beside the Fish Market.</p>
            <a href={MAPS} target="_blank" rel="noreferrer" className="bg-[#ffc629] px-6 py-3 text-xl font-semibold text-[#171c1a] hover:bg-white">Get directions</a>
          </div>
        </section>
      </main>
      <OwnerNote className="bg-white text-[#171c1a]" />
    </div>
  );
}
