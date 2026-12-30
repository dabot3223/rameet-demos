import { photo } from "./photos";

/**
 * Drawn after the idea on the salon's own sign: scissors on a lime square, one handle for ladies, one for gents.
 * An original drawing, not a copy of their logo.
 */
function Half({ who, flip }: { who: "ladies" | "gents"; flip?: boolean }) {
  const cx = flip ? 446 : 154;
  const x = (n: number) => (flip ? 600 - n : n);
  const pts = [[196, 372], [252, 408], [334, 304], [404, 22], [272, 262]].map(([a, b]) => `${x(a)},${b}`).join(" ");
  const crop = who === "ladies" ? { x: cx - 205, y: 352, width: 410, height: 615 } : { x: cx - 123, y: 315, width: 246, height: 369 };
  const pic = photo(who);
  return (
    <g className={flip ? "vs-half vs-half-flip" : "vs-half"}>
      <polygon points={pts} fill="#171c1a" stroke="var(--panel)" strokeWidth="5" strokeLinejoin="round" />
      <circle cx={cx} cy="488" r="136" fill="#171c1a" />
      <clipPath id={`vs-${who}`}><circle cx={cx} cy="488" r="117" /></clipPath>
      <g clipPath={`url(#vs-${who})`}>
        <rect x={cx - 120} y="365" width="240" height="245" fill="#f7f9f7" />
        <image href={pic.src} {...crop} preserveAspectRatio="xMidYMin slice" />
      </g>
    </g>
  );
}

export function Scissors({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 700" className={className} role="img" aria-label="Scissors with a photo of long hair in the ladies' handle and a barber at work in the gents' handle. Sample photos.">
      <Half who="ladies" />
      <Half who="gents" flip />
      <circle cx="300" cy="300" r="11" fill="var(--panel)" />
      <g fill="#171c1a" fontSize="40" fontWeight="700" textAnchor="middle">
        <text x="154" y="676">Ladies</text>
        <text x="446" y="676">Gents</text>
      </g>
    </svg>
  );
}

/** The same scissors with open handles, used to cut the screen in the story. */
export function PlainScissors({ className = "" }: { className?: string }) {
  const half = (flip: boolean) => {
    const x = (n: number) => (flip ? 600 - n : n);
    const pts = [[196, 372], [252, 408], [334, 304], [404, 22], [272, 262]].map(([a, b]) => `${x(a)},${b}`).join(" ");
    return (
      <g className={flip ? "vs-blade vs-blade-flip" : "vs-blade"}>
        <circle cx={x(154)} cy="488" r="112" fill="none" stroke="#f7f9f7" strokeWidth="66" />
        <polygon points={pts} fill="#087f68" stroke="#f7f9f7" strokeWidth="14" strokeLinejoin="round" />
        <circle cx={x(154)} cy="488" r="112" fill="none" stroke="#087f68" strokeWidth="42" />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 600 640" className={className} aria-hidden="true">
      {half(false)}
      {half(true)}
      <circle cx="300" cy="300" r="13" fill="#f7f9f7" />
    </svg>
  );
}
