"use client";

import Image from "next/image";
import { NavigationIcon, PhoneIcon } from "lucide-react";

import { Badge } from "@/components/reui/badge";
import { Button } from "@/components/ui/button";
import {
  BEZEL,
  GLASS,
  FIELD_PAD,
  Stage,
} from "@/components/blocks/hero-14/components/frame-backdrop";
import {
  status,
  useNowMYT,
} from "@/components/blocks/hero-14/components/outlet-board";
import { SectionHead } from "@/components/section-head";
import { OUTLETS, type Outlet } from "@/lib/site";
import { cn } from "cn";

const TITLE = (
  <>
    Visit us, <span className="text-muted-foreground">any day.</span>
  </>
);
const LEDE =
  "Two outlets, in Banting and Sepang. Walk in, call ahead, or get directions.";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[90rem] px-4 py-16 sm:px-6 lg:px-20 lg:py-14">
      <section
        id="outlets"
        aria-labelledby="outlets-title"
        className="flex w-full scroll-mt-24 flex-col gap-8 lg:gap-12"
      >
        <SectionHead id="outlets-title" title={TITLE} lede={LEDE} />
        {children}
      </section>
    </div>
  );
}

function Actions({ o }: { o: Outlet }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" asChild>
        <a
          href={o.directions}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${o.name}`}
        >
          <NavigationIcon aria-hidden="true" />
          Directions
        </a>
      </Button>
      <Button variant="outline" asChild>
        <a href={`tel:${o.tel}`} aria-label={`Call ${o.name}`}>
          <PhoneIcon aria-hidden="true" />
          <span className="tabular-nums">{o.phone}</span>
        </a>
      </Button>
    </div>
  );
}

function Status({ o, now }: { o: Outlet; now: number | null }) {
  const s = status(o, now);
  return (
    <Badge variant={s.open ? "success-light" : "invert-light"} radius="full">
      {s.label}
    </Badge>
  );
}

function Photo({ o, className }: { o: Outlet; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-lg",
        className,
      )}
    >
      <Image
        src={`/images/outlet-${o.id}.webp`}
        alt={`Shopfront of ${o.name}`}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}

function Details({ o, now }: { o: Outlet; now: number | null }) {
  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-foreground text-xl font-bold tracking-tight">
            {o.short}
          </h3>
          <Status o={o} now={now} />
        </div>
        <address className="text-muted-foreground text-sm leading-6 not-italic">
          {o.addressLines.join(", ")}
        </address>
      </div>
      <p className="text-foreground text-sm">
        <span className="font-semibold tabular-nums">{o.hours}</span>{" "}
        <span className="text-muted-foreground">every day</span>
      </p>
      <div className="mt-auto">
        <Actions o={o} />
      </div>
    </div>
  );
}

// 1. Twin plates: each outlet framed in glass on cyan, photo on top, details below.
export function OutletsTwin() {
  const now = useNowMYT();
  return (
    <Shell>
      <Stage tone="cyan" art="outlets">
        <div className={cn("grid gap-6 sm:grid-cols-2", FIELD_PAD)}>
          {OUTLETS.map((o) => (
            <div key={o.id} className={GLASS}>
              <article
                id={o.id}
                className={cn(
                  BEZEL,
                  "flex h-full scroll-mt-24 flex-col gap-5 p-2 pb-6",
                )}
              >
                <Photo o={o} className="rounded-lg" />
                <div className="flex flex-1 flex-col px-4">
                  <Details o={o} now={now} />
                </div>
              </article>
            </div>
          ))}
        </div>
      </Stage>
    </Shell>
  );
}

// 3. Today's hours: one glass plate, each outlet a row with a day track showing
//    when it is open and where now falls.
