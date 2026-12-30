/** Drawn from the real room: black ceiling, rows of tube lights, one red pipe, name standing on the floor. */
const DEPTHS = [1, 1.32, 1.75, 2.35, 3.2, 4.5];
const VX = 800;
const VY = 430;
const f = (n: number) => Number(n.toFixed(1));

export function Ceiling({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 430" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <filter id="tube" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {[-5, -3, -1, 1, 3, 5].map((c) => (
        <line key={c} x1={VX} y1={VY} x2={VX + c * 330} y2={-20} stroke="#fff" strokeOpacity="0.07" strokeWidth="2" />
      ))}
      <line x1={1010} y1={262} x2={1640} y2={-60} stroke="#d8431a" strokeWidth="5" />
      {DEPTHS.flatMap((z) =>
        [-2, -1, 0, 1, 2].map((c) => {
          const x = VX + (c * 440) / z;
          const y = VY - 395 / z;
          const half = 125 / z;
          return (
            <g key={`${z}${c}`}>
              <rect x={f(x - half)} y={f(y - 9 / z)} width={f(half * 2)} height={f(18 / z)} fill="#dfe9e6" opacity="0.4" filter="url(#tube)" />
              <rect x={f(x - half)} y={f(y - 5 / z)} width={f(half * 2)} height={f(10 / z)} rx={f(5 / z)} fill="#f8fcfa" />
            </g>
          );
        })
      )}
    </svg>
  );
}

export function StandingName() {
  const word = (
    <text x="500" y="200" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" fontSize="248" fontWeight="900">
      HANDSTAND
    </text>
  );
  return (
    <div aria-hidden="true" className="hs-word">
      <svg viewBox="0 0 1000 202" className="hs-up block w-full" fill="#f2561d">{word}</svg>
      <svg viewBox="0 0 1000 202" className="hs-down block w-full" fill="#f2561d">{word}</svg>
    </div>
  );
}

/** Front of the building: ground floor plus five, with the gym's floor lit. */
export function Building({ className }: { className?: string }) {
  const floors = [5, 4, 3, 2, 1, 0];
  return (
    <svg viewBox="0 0 420 430" className={className} role="img" aria-label="Drawing of a building with the fifth floor lit up">
      {floors.map((n, i) => {
        const y = 16 + i * 64;
        const lit = n === 5;
        return (
          <g key={n}>
            <rect x="60" y={y} width="344" height="60" fill={lit ? "#f2561d" : "#2b2a28"} />
            {[0, 1, 2, 3, 4].map((w) =>
              n === 0 ? (
                <rect key={w} x={76 + w * 64} y={y + 14} width="54" height="46" fill="#1a1918" />
              ) : (
                <rect key={w} x={76 + w * 64} y={y + 13} width="54" height="32" fill={lit ? "#f8fcfa" : "#1a1918"} />
              )
            )}
            <text x="40" y={y + 40} textAnchor="end" fontSize="26" fontWeight="800" fill={lit ? "#f2561d" : "#8b8984"}>
              {n === 0 ? "G" : n}
            </text>
          </g>
        );
      })}
      <rect x="0" y="400" width="420" height="4" fill="#8b8984" />
    </svg>
  );
}
