import Link from "next/link";

import { BRAND } from "@/lib/site";
import { cn } from "cn";

const SITE = [
  { href: "#services", label: "Services" },
  { href: "#outlets", label: "Outlets" },
  { href: "#faq", label: "FAQ" },
];
const POLICIES = [
  { href: "/delivery-policy", label: "Delivery policy" },
  { href: "/refund-policy", label: "Return and refund policy" },
];
const YEAR = new Date().getFullYear();

function Columns() {
  return (
    <div className="grid grid-cols-2 gap-8 text-sm sm:gap-16">
      {(
        [
          ["Site", SITE],
          ["Policies", POLICIES],
        ] as const
      ).map(([title, links]) => (
        <nav key={title} aria-label={title} className="flex flex-col gap-3">
          <p className="text-navy font-bold">{title}</p>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-navy font-medium underline-offset-4 hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      ))}
    </div>
  );
}

function Legal({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "text-navy flex flex-col gap-1 text-xs sm:flex-row sm:justify-between",
        className,
      )}
    >
      <p>
        {BRAND.company} {BRAND.registration}
      </p>
      <p>&copy; {YEAR} Farmasi Alde. All rights reserved.</p>
    </div>
  );
}

// The name set huge, sized to the container so it never crops sideways.
function Wordmark({ className }: { className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={cn(
        "text-center text-[14.5cqw] leading-[0.78] font-extrabold tracking-[-0.045em] whitespace-nowrap select-none",
        className,
      )}
    >
      Farmasi Alde
    </p>
  );
}

// 1. Flat cyan, full width: links and legal, the name in white sinking off the bottom edge.
export function FooterCyan() {
  return (
    <footer className="bg-cyan @container overflow-hidden px-4 sm:px-6 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 pt-16">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end">
          <Columns />
          <Legal className="sm:flex-col sm:text-right" />
        </div>
        <Wordmark className="-mb-[0.16em] text-white" />
      </div>
    </footer>
  );
}
