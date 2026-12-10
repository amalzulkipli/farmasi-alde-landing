import { cn } from "cn";

import { StageGround, type Art } from "./stage-ground";

// Brand field: a palette ground with capsules drawn in the Farmasi Alde palette.
function Capsule({
  x,
  y,
  w,
  h,
  angle,
  left,
  right,
  className,
}: {
  className?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  angle: number;
  left: string;
  right: string;
}) {
  const id = `cap-${x}-${y}`;
  return (
    <g
      className={className}
      transform={`rotate(${angle} ${x + w / 2} ${y + h / 2})`}
    >
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={h / 2} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w / 2} height={h} fill={left} />
        <rect x={x + w / 2} y={y} width={w / 2} height={h} fill={right} />
      </g>
    </g>
  );
}

const TONES = {
  cyan: {
    ground: "var(--cyan)",
    disc: "var(--navy)",
    ring: "#ffffff",
    accent: "#ffffff",
  },
  sky: {
    ground: "var(--sky)",
    disc: "var(--cyan)",
    ring: "var(--cyan)",
    accent: "#ffffff",
  },
  navy: {
    ground: "var(--navy)",
    disc: "var(--cyan)",
    ring: "#ffffff",
    accent: "#ffffff",
  },
};

export type Tone = keyof typeof TONES;

export function FrameBackdrop({
  tone = "cyan",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 700"
      preserveAspectRatio="xMaxYMax slice"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className,
      )}
    >
      <rect width="1600" height="700" fill={t.ground} />
      <circle
        cx="1600"
        cy="760"
        r="300"
        fill={t.disc}
        className="max-sm:hidden"
      />
      <circle
        cx="80"
        cy="270"
        r="34"
        fill="none"
        stroke={t.ring}
        strokeOpacity="0.4"
        strokeWidth="16"
      />
      <Capsule
        x={-130}
        y={470}
        w={380}
        h={130}
        angle={-62}
        left="var(--amber)"
        right={t.accent}
      />
      <Capsule
        className="max-sm:hidden"
        x={1420}
        y={250}
        w={260}
        h={90}
        angle={58}
        left={t.accent}
        right="var(--mint)"
      />
    </svg>
  );
}

// A section's content on a brand field, behind the same frosted plate as the hero.
export function Field({
  tone,
  children,
}: {
  tone: Tone;
  children: React.ReactNode;
}) {
  return (
    <div className="@container relative w-full overflow-hidden rounded-2xl">
      <FrameBackdrop tone={tone} />
      <div className="relative p-3 sm:px-[7cqw] sm:py-[5cqw]">
        <div className="mx-auto max-w-5xl rounded-xl bg-white/25 p-2 ring-1 ring-white/50 ring-inset sm:p-3">
          {children}
        </div>
      </div>
    </div>
  );
}

// Section field: the hero's shape set (disc, ring, two split capsules) drawn at a
// fixed size and pinned to the corners, so it stays in the gutters at any section
// height instead of scaling up behind the glass.
// Field card: the tone's ground with that section's own scene drawn behind the content.
export function Stage({
  tone,
  art,
  className,
  children,
}: {
  tone: Tone;
  art: Art;
  className?: string;
  children: React.ReactNode;
}) {
  const t = TONES[tone];
  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden rounded-2xl",
        className,
      )}
      style={{ background: t.ground }}
    >
      <StageGround tone={tone} colors={t} art={art} />
      <div className="relative">{children}</div>
    </div>
  );
}

export const FIELD_PAD = "p-3 @3xl:px-[9cqw] @3xl:py-[6cqw]";

// Frosted plate that frames whatever sits inside it, as in the hero.
// The white sheet that sits inside a GLASS plate.
export const BEZEL = "rounded-xl bg-background";

// Frosted plate around a white sheet: the grain and shapes blur through its rim.
export const GLASS =
  "rounded-[1.25rem] bg-white/25 p-2 ring-1 ring-white/60 ring-inset backdrop-blur-md sm:p-2.5";
