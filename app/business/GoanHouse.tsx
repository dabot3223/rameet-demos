// Original illustration of a Goan house front (balcão, shuttered windows,
// terracotta roof, laterite plinth). Drawn for this demo, no stock assets.
export function GoanHouse({ className = "" }: { className?: string }) {
  const tiles = Array.from({ length: 6 }, (_, i) => 100 + i * 13);
  const shells = (x: number, y: number) =>
    Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 2 }, (_, c) => (
        <rect key={`${x}-${r}-${c}`} x={x + 6 + c * 17} y={y + 22 + r * 17} width={14} height={14} fill="#efe6d2" stroke="#d8cbb0" strokeWidth={1} />
      ))
    );
  const window = (x: number) => (
    <g key={x}>
      <path d={`M${x} 262 v-38 a24 24 0 0 1 48 0 v38 z`} fill="#fbf6ea" />
      <path d={`M${x + 4} 258 v-34 a20 20 0 0 1 40 0 v34 z`} fill="#1f3a2c" />
      {shells(x + 4, 196)}
      <rect x={x - 6} y={262} width={60} height={7} fill="#fbf6ea" />
    </g>
  );

  return (
    <svg viewBox="0 0 600 500" className={className} role="img" aria-label="Illustration of a Goan house with a red tiled roof, green shutters and a coconut palm">
      <circle cx="470" cy="70" r="38" fill="#e9c46a" opacity="0.55" />

      {/* roof */}
      <path d="M58 172 L132 92 H468 L542 172 Z" fill="#b4532f" />
      {tiles.map((y) => (
        <line key={y} x1={132 - (y - 92) * 0.92} y1={y} x2={468 + (y - 92) * 0.92} y2={y} stroke="#8f3c20" strokeWidth={2} opacity={0.6} />
      ))}
      <rect x="58" y="168" width="484" height="8" fill="#7d331b" />

      {/* walls */}
      <rect x="82" y="176" width="436" height="236" fill="#e2a93f" />
      <rect x="82" y="176" width="436" height="12" fill="#c98f2c" />
      <rect x="82" y="176" width="14" height="236" fill="#fbf6ea" />
      <rect x="504" y="176" width="14" height="236" fill="#fbf6ea" />

      {window(122)}
      {window(430)}

      {/* balcão: porch with pillars and seats */}
      <rect x="196" y="200" width="208" height="12" fill="#fbf6ea" />
      {[206, 380].map((x) => (
        <g key={x}>
          <rect x={x} y={212} width={14} height={170} fill="#fbf6ea" />
          <rect x={x - 4} y={206} width={22} height={8} fill="#fbf6ea" />
        </g>
      ))}
      <path d="M266 382 v-92 a34 34 0 0 1 68 0 v92 z" fill="#fbf6ea" />
      <path d="M272 382 v-90 a28 28 0 0 1 56 0 v90 z" fill="#1f3a2c" />
      <line x1="300" y1="266" x2="300" y2="382" stroke="#16291f" strokeWidth={2} />
      <rect x="220" y="346" width="40" height="10" fill="#9c3d24" />
      <rect x="340" y="346" width="40" height="10" fill="#9c3d24" />

      {/* laterite plinth and steps */}
      <rect x="70" y="382" width="460" height="38" fill="#9c3d24" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={84 + ((i * 37) % 440)} cy={392 + ((i * 13) % 22)} r={2.2} fill="#7a2e1a" />
      ))}
      <rect x="252" y="420" width="96" height="14" fill="#9c3d24" />
      <rect x="240" y="434" width="120" height="14" fill="#8a3520" />

      {/* palm */}
      <path d="M560 470 C 552 380, 548 300, 566 214" stroke="#5b4632" strokeWidth={11} fill="none" strokeLinecap="round" />
      {[
        "M566 214 C 530 196, 500 206, 482 232",
        "M566 214 C 540 178, 508 172, 486 182",
        "M566 214 C 572 170, 560 146, 540 134",
        "M566 214 C 596 186, 620 190, 640 208",
        "M566 214 C 600 214, 616 236, 622 262",
        "M566 214 C 588 172, 612 160, 634 160",
      ].map((d) => (
        <path key={d} d={d} stroke="#2f5a3c" strokeWidth={9} fill="none" strokeLinecap="round" />
      ))}

      {/* ground */}
      <rect x="0" y="448" width="600" height="52" fill="#d9ccb1" />
      <rect x="0" y="448" width="600" height="4" fill="#c7b796" />
    </svg>
  );
}
