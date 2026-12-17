/** Small hand-drawn nature marks for the trip journals. Decorative only (aria-hidden). */

type P = { className?: string; color?: string };

/** A fern sprig: a curved stem with leaflets that shrink toward the tip. */
export function Fern({ className = "", color = "currentColor" }: P) {
  const pt = (t: number) => {
    // quadratic bezier from (20,230) via (40,110) to (150,20)
    const x = (1 - t) ** 2 * 20 + 2 * (1 - t) * t * 40 + t * t * 150;
    const y = (1 - t) ** 2 * 230 + 2 * (1 - t) * t * 110 + t * t * 20;
    const dx = 2 * (1 - t) * (40 - 20) + 2 * t * (150 - 40);
    const dy = 2 * (1 - t) * (110 - 230) + 2 * t * (20 - 110);
    return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
  };
  const leaflets = Array.from({ length: 13 }, (_, i) => {
    const t = 0.1 + i * 0.068;
    const { x, y, a } = pt(t);
    const len = 30 * (1 - t * 0.75);
    return [-1, 1].map((side) => (
      <path
        key={`${i}${side}`}
        d={`M0 0 Q ${len * 0.5} ${side * len * 0.28} ${len} ${side * 4} Q ${len * 0.5} ${side * len * 0.02} 0 0Z`}
        transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + side * 62).toFixed(1)})`}
        fill={color}
        fillOpacity={0.55}
      />
    ));
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 170 240" className={className} fill="none">
      <path d="M20 230 Q 40 110 150 20" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {leaflets}
    </svg>
  );
}

/** A single pressed leaf with a midrib and veins. */
export function Leaf({ className = "", color = "currentColor" }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 100" className={className} fill="none">
      <path d="M30 4 C 52 26 54 62 30 92 C 6 62 8 26 30 4Z" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
      <path d="M30 10 V 98" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      {[28, 42, 56, 70].map((y) => (
        <path key={y} d={`M30 ${y} L ${44 - (y - 28) * 0.1} ${y - 10} M30 ${y} L ${16 + (y - 28) * 0.1} ${y - 10}`} stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** A five-petal wildflower. */
export function Flower({ className = "", color = "currentColor", center = "#d9a441" }: P & { center?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10.5" rx="5.2" ry="8.5" fill={color} fillOpacity="0.75" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="3.6" fill={center} />
    </svg>
  );
}

/** A line drawing of a mountain ridge, for the foot of a page. */
export function Ridge({ className = "", color = "currentColor" }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 70" preserveAspectRatio="none" className={className} fill="none">
      <path
        d="M0 62 L48 40 L70 48 L118 14 L150 36 L176 26 L214 52 L252 22 L276 8 L306 34 L338 24 L370 44 L400 36"
        stroke={color}
        strokeWidth="1.3"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path d="M118 14 L128 24 L120 23 L112 20Z M276 8 L287 20 L278 19 L268 16Z" fill={color} fillOpacity="0.5" />
      <path d="M0 66 Q 100 58 200 64 T 400 62" stroke={color} strokeWidth="0.8" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
