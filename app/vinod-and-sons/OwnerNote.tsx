export function OwnerNote({ className = "" }: { className?: string }) {
  return (
    <footer className={className}>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-2">
        <h2 className="text-3xl font-bold">For the salon&apos;s owner</h2>
        <div className="max-w-xl space-y-3 text-base">
          <p>The rating, reviews, names, hours and address come from your public Google listing on 30 December 2026.</p>
          <p>The photos are samples from Unsplash. They do not show your salon, staff or customers.</p>
          <p>To finish it: your logo, photos of your salon and work, your full service list and your prices.</p>
          <p>Designed by Rameet Khorjuvekar, web developer in Vasco.</p>
        </div>
      </div>
    </footer>
  );
}
