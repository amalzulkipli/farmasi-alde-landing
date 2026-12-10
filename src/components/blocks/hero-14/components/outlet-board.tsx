"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon, PhoneIcon } from "lucide-react";

import { Badge } from "@/components/reui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
} from "@/components/ui/card";
import { OUTLETS, SERVICES, type Outlet } from "@/lib/site";

// Minutes past midnight in Malaysia (UTC+8, no daylight saving).
export function nowMYT() {
  const d = new Date();
  return ((d.getUTCHours() + 8) % 24) * 60 + d.getUTCMinutes();
}

export function fmt(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

export function status(o: Outlet, now: number | null) {
  if (now === null) return { open: true, label: "Open daily", note: o.hours };
  if (now >= o.opens && now < o.closes)
    return { open: true, label: "Open now", note: `Closes ${fmt(o.closes)}` };
  return {
    open: false,
    label: "Closed",
    note:
      now < o.opens
        ? `Opens ${fmt(o.opens)}`
        : `Opens ${fmt(o.opens)} tomorrow`,
  };
}

// Malaysia minutes, refreshed each minute; null until hydrated so SSR and client agree.
export function useNowMYT() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(nowMYT());
    const t = setInterval(() => setNow(nowMYT()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function OutletBoard() {
  const now = useNowMYT();

  return (
    <div className="bg-background flex flex-col gap-4 rounded-lg p-4 sm:gap-6 sm:rounded-b-none sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-foreground text-base font-semibold">
          Our outlets today
        </p>
        <p className="text-muted-foreground text-xs tabular-nums">
          {now === null ? "Malaysia time" : `${fmt(now)} in Malaysia`}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {OUTLETS.map((o) => {
          const s = status(o, now);
          return (
            <Card key={o.id} className="shadow-none">
              <CardHeader>
                <CardTitle className="text-xl font-semibold tracking-tight">
                  {o.short}
                </CardTitle>
                <CardDescription className="tabular-nums">
                  {s.note}
                </CardDescription>
                <CardAction>
                  <Badge
                    variant={s.open ? "success-light" : "invert-light"}
                    radius="full"
                  >
                    {s.label}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={o.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Directions to ${o.name}`}
                  >
                    Directions
                    <ArrowUpRightIcon
                      data-icon="inline-end"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href={`tel:${o.tel}`} aria-label={`Call ${o.name}`}>
                    <PhoneIcon data-icon="inline-start" aria-hidden="true" />
                    <span className="tabular-nums">{o.phone}</span>
                  </a>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-muted-foreground shrink-0 text-xs">
          Ask us about
        </span>
        {/* Two copies slide left by half their width, so the loop never seams. */}
        <div className="marquee flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2rem,black_calc(100%-2rem),transparent)]">
          <div className="marquee-track flex w-max shrink-0">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 gap-2 pr-2"
              >
                {SERVICES.slice(0, 4).map((s) => (
                  <li key={s.id}>
                    <Badge variant="outline" radius="full" asChild>
                      <a
                        href="#services"
                        tabIndex={copy === 1 ? -1 : undefined}
                        className="hover:bg-muted transition-colors"
                      >
                        {s.title}
                      </a>
                    </Badge>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
