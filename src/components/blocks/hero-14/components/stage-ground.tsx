"use client";

import { useSyncExternalStore } from "react";
import { GrainGradient } from "@paper-design/shaders-react";

import { cn } from "cn";

export type Shapes = "full" | "top" | "disc";
type ToneColors = {
  ground: string;
  disc: string;
  ring: string;
  accent: string;
};

// Near-flat brand grounds, so the grain reads as texture, not an aurora; mint stays in the capsules.
// Hex because WebGL can't read CSS variables.
const GRAIN = {
  cyan: ["#00ACED", "#00ACED", "#1FB8F0", "#00A3E0"],
  sky: ["#E0E9F8", "#E0E9F8", "#D3E6F8", "#EAF0FA"],
  navy: ["#16215B", "#16215B", "#1F3A8A", "#16215B"],
} as const;

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );

function Pill({
  className,
  left,
  right,
}: {
  className: string;
  left: string;
  right: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute hidden overflow-hidden rounded-full @3xl:flex",
        className,
      )}
    >
      <div className="h-full w-1/2" style={{ background: left }} />
      <div className="h-full w-1/2" style={{ background: right }} />
    </div>
  );
}

// A scored tablet: the hero's disc, with the break line that makes it read as medicine.
function Tablet({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute hidden rounded-full bg-white shadow-sm @3xl:block",
        className,
      )}
    >
      <div className="bg-sky absolute inset-x-[22%] top-1/2 h-[10%] -translate-y-1/2 rounded-full" />
    </div>
  );
}

// A map pin: the hero's disc turned into a teardrop, with a white dot for the outlet.
function Pin({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-navy pointer-events-none absolute hidden -translate-x-1/2 -translate-y-full rotate-45 rounded-full rounded-br-none @3xl:block",
        className,
      )}
    >
      <div className="absolute inset-[30%] rounded-full bg-white" />
    </div>
  );
}

export type Art = "services" | "outlets";

// Each section draws its own scene from the hero's vocabulary (disc, ring, two-tone capsules),
// kept to the gutters so nothing sits under content.
const ART: Record<Art, (t: ToneColors) => React.ReactNode> = {
  // Loose medicine on the counter: tablets and capsules spilling off the corners.
  services: () => (
    <>
      <Tablet className="top-8 left-8 size-20 rotate-[20deg]" />
      <Tablet className="top-32 left-24 size-11 -rotate-[30deg]" />
      <Pill
        className="bottom-32 -left-6 h-14 w-36 -rotate-[55deg]"
        left="var(--amber)"
        right="#ffffff"
      />
      <Pill
        className="-bottom-5 left-20 h-16 w-44 rotate-[20deg]"
        left="var(--cyan)"
        right="var(--mint)"
      />
      <Pill
        className="-top-4 left-[42%] h-10 w-28 rotate-[8deg]"
        left="#ffffff"
        right="var(--cyan)"
      />
      <div
        aria-hidden="true"
        className="border-navy pointer-events-none absolute right-12 bottom-10 hidden size-14 rounded-full border-[10px] @3xl:block"
      />
    </>
  ),
  // The streets around both outlets, a pin in each gutter.
  outlets: () => (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#ffffff" fill="none" strokeLinecap="round">
          <g strokeOpacity="0.12" strokeWidth="10">
            <path d="M-50 140 L1250 40" />
            <path d="M-50 330 L1250 250" />
            <path d="M-50 560 L1250 470" />
            <path d="M-50 760 L1250 660" />
            <path d="M120 -50 L190 750" />
            <path d="M430 -50 L470 750" />
            <path d="M760 -50 L790 750" />
            <path d="M1060 -50 L1110 750" />
          </g>
          <path
            d="M-50 620 C 300 520, 520 200, 1250 160"
            strokeOpacity="0.22"
            strokeWidth="34"
          />
          <path
            d="M-50 620 C 300 520, 520 200, 1250 160"
            stroke="var(--cyan)"
            strokeWidth="3"
            strokeDasharray="18 16"
          />
        </g>
      </svg>
      <Pin className="top-[30%] left-[4.5%] size-14" />
      <Pin className="top-[78%] left-[95.5%] size-14" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(30%+0.75rem)] left-[4.5%] hidden h-3 w-10 -translate-x-1/2 rounded-full bg-navy/25 @3xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(78%+0.75rem)] left-[95.5%] hidden h-3 w-10 -translate-x-1/2 rounded-full bg-navy/25 @3xl:block"
      />
    </>
  ),
};

// The field behind a section card: a slow Paper grain under that section's scene.
export function StageGround({
  tone,
  colors,
  art,
}: {
  tone: keyof typeof GRAIN;
  colors: ToneColors;
  art: Art;
}) {
  const still = useReducedMotion();
  const [back, ...grain] = GRAIN[tone];
  return (
    <>
      <GrainGradient
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
        colorBack={back}
        colors={grain}
        softness={0.7}
        intensity={0.35}
        noise={0.2}
        shape="corners"
        speed={still ? 0 : 0.4}
      />
      {ART[art](colors)}
    </>
  );
}
