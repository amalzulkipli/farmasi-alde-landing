"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "cn";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#outlets", label: "Outlets" },
  { href: "#faq", label: "FAQ" },
];

// Two bars that cross into an X when open.
function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  const bar =
    "absolute left-0 h-0.5 w-4 rounded-full bg-current transition-[translate,rotate] duration-200 ease-[var(--ease-out)]";
  return (
    <Button
      variant="outline"
      size="icon"
      className="relative z-10 md:hidden"
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={onClick}
    >
      <span aria-hidden="true" className="relative block size-4">
        <span
          className={cn(
            bar,
            "top-[5px]",
            open && "translate-y-[2px] rotate-45",
          )}
        />
        <span
          className={cn(
            bar,
            "bottom-[5px]",
            open && "-translate-y-[2px] -rotate-45",
          )}
        />
      </span>
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
    </Button>
  );
}

// Links that rise in one after another when the panel opens.
function Links({
  open,
  close,
  className,
  linkClassName,
}: {
  open: boolean;
  close: () => void;
  className?: string;
  linkClassName: string;
}) {
  return (
    <nav aria-label="Menu" className={className}>
      {LINKS.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          onClick={close}
          data-menu-link=""
          style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
          className={cn(
            "flex items-center justify-between transition-[opacity,translate] duration-200 ease-[var(--ease-out)]",
            !open && "translate-y-2 opacity-0",
            linkClassName,
          )}
        >
          {l.label}
          <ArrowRightIcon aria-hidden="true" className="size-5 opacity-60" />
        </a>
      ))}
    </nav>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 w-full px-4 pt-3 sm:px-6 lg:px-20">
      {/* Tap-outside layer for the panels that don't cover the screen. */}
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "bg-navy/15 fixed inset-0 transition-opacity duration-200 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Floating glass bar, the same frosted plate the hero uses. */}
      <div className="ring-foreground/10 relative mx-auto w-full max-w-7xl rounded-2xl bg-white/70 shadow-sm ring-1 backdrop-blur-md">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-8 px-3 sm:px-4">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/farmasialde-logo.svg"
              alt="Farmasi Alde"
              width={120}
              height={32}
              priority
            />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="col-start-3 flex items-center gap-2 justify-self-end">
            <Button variant="outline" asChild>
              <a href="#outlets">Find an outlet</a>
            </Button>
            <MenuToggle open={open} onClick={() => setOpen((o) => !o)} />
          </div>
        </div>

        {/* The bar itself grows to hold the links. */}
        <div
          id="mobile-menu"
          data-menu-panel=""
          className={cn(
            "grid transition-[grid-template-rows,visibility] duration-[250ms] ease-[var(--ease-out)] md:hidden",
            open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <Links
              open={open}
              close={close}
              className="border-navy/10 mx-3 flex flex-col border-t py-2"
              linkClassName="text-navy min-h-12 px-1 text-lg font-semibold"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
