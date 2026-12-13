import Image from "next/image";
import type { ResolvedImage } from "@/lib/travel-assets";

type Props = {
  image: ResolvedImage;
  alt: string;
  /** Text drawn on the gradient placeholder. */
  label: string;
  seed: string;
  sizes: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  className?: string;
};

// Dark, quiet gradients built from the site palette; the lime only ever appears as a faint glow.
const PALETTES = [
  ["#14170d", "#2a3313", "rgba(198,255,61,0.22)"],
  ["#17141a", "#2b2530", "rgba(237,232,223,0.14)"],
  ["#0f1416", "#1f2b2e", "rgba(198,255,61,0.14)"],
  ["#1a1510", "#33281b", "rgba(237,232,223,0.16)"],
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** A trip image (next/image with blur preview) or, until the photo exists, a gradient tile. */
export function TripVisual({ image, alt, label, seed, sizes, priority, fit = "cover", className = "" }: Props) {
  if (image.exists) {
    return (
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={image.blur ? "blur" : "empty"}
        blurDataURL={image.blur}
        className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
      />
    );
  }
  const h = hash(seed);
  const [a, b, glow] = PALETTES[h % PALETTES.length];
  const gx = 20 + (h % 60);
  const gy = 15 + ((h >> 3) % 50);
  return (
    <div
      role="img"
      aria-label={`${alt} (photo coming soon)`}
      className={`absolute inset-0 flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at ${gx}% ${gy}%, ${glow}, transparent 55%), linear-gradient(${135 + (h % 90)}deg, ${a}, ${b})`,
      }}
    >
      {/* faint contour lines, like a map */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none" viewBox="0 0 100 100">
        {Array.from({ length: 7 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${20 + i * 11} C 25 ${10 + i * 11 + (h % 9)}, 60 ${30 + i * 11 - (h % 7)}, 100 ${18 + i * 11}`}
            fill="none"
            stroke="#ede8df"
            strokeWidth="0.25"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span aria-hidden="true" className="relative px-6 text-center font-display text-[clamp(1.6rem,4vw,3.2rem)] italic leading-none text-[#ede8df]/85">
        {label}
      </span>
    </div>
  );
}
