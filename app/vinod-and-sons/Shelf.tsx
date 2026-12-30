/** The salon's glass shelf of coloured bottles, drawn. */
const BOTTLES: [number, number, number, string][] = [
  // x, width, height, colour
  [40, 34, 96, "#0a7f6b"], [82, 30, 112, "#12a489"], [120, 38, 78, "#161b1a"], [172, 30, 104, "#f0562a"],
  [208, 30, 104, "#f0562a"], [244, 30, 104, "#f0562a"], [296, 42, 66, "#f4f7f5"], [350, 28, 118, "#b9bd22"],
  [420, 34, 90, "#12a489"], [460, 34, 90, "#12a489"], [512, 26, 122, "#161b1a"], [548, 40, 72, "#0a7f6b"],
];

export function Shelf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 620 150" className={className} aria-hidden="true">
      {BOTTLES.map(([x, w, h, c], i) => (
        <g key={i} className="vs-bottle" style={{ animationDelay: `${i * 45}ms` }}>
          <rect x={x + w * 0.3} y={134 - h} width={w * 0.4} height={18} fill="#161b1a" />
          <rect x={x} y={148 - h} width={w} height={h - 14} rx={6} fill={c} stroke="#161b1a" strokeWidth={c === "#f4f7f5" ? 2 : 0} />
          <rect x={x} y={148 - h * 0.62} width={w} height={h * 0.26} fill="#fff" opacity={0.75} />
        </g>
      ))}
      <rect x="0" y="134" width="620" height="9" fill="#8fd0c2" />
      <rect x="0" y="134" width="620" height="2.5" fill="#dff5ef" />
    </svg>
  );
}
