"use client";

import { ArrowRightIcon, PhoneIcon } from "lucide-react";

import { Badge } from "@/components/reui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  status,
  useNowMYT,
} from "@/components/blocks/hero-14/components/outlet-board";
import { SectionHead } from "@/components/section-head";
import { FAQS, OUTLETS } from "@/lib/site";
import { cn } from "cn";

const TITLE = (
  <>
    Common questions, <span className="text-muted-foreground">answered.</span>
  </>
);
const LEDE =
  "Quick answers before you visit. For anything else, call the outlet nearest you.";

function Shell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className={cn(
        "mx-auto flex w-full max-w-[90rem] scroll-mt-24 flex-col gap-8 px-4 py-16 sm:px-6 lg:gap-12 lg:px-20 lg:py-14",
        className,
      )}
    >
      {children}
    </section>
  );
}

function Items({ item, trigger }: { item?: string; trigger?: string }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={FAQS[0].id}
      className={cn(item && "gap-2")}
    >
      {FAQS.map((f) => (
        <AccordionItem
          key={f.id}
          value={f.id}
          className={cn("border-border", item)}
        >
          <AccordionTrigger
            className={cn(
              "py-5 text-left text-base font-semibold hover:no-underline sm:text-lg",
              trigger,
            )}
          >
            {f.question}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 pb-5">
            <p className="text-muted-foreground max-w-prose leading-relaxed">
              {f.answer}
            </p>
            {"href" in f && (
              <a
                href={f.href}
                className="text-foreground inline-flex w-fit items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
              >
                Read more
                <ArrowRightIcon aria-hidden="true" className="size-3.5" />
              </a>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function CallList() {
  const now = useNowMYT();
  return (
    <ul className="divide-navy/15 flex flex-col divide-y">
      {OUTLETS.map((o) => {
        const s = status(o, now);
        return (
          <li
            key={o.id}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex flex-col gap-1">
              <p className="text-foreground text-sm font-semibold">{o.short}</p>
              <Badge
                variant={s.open ? "success-light" : "invert-light"}
                radius="full"
                className="w-fit bg-white"
              >
                {s.label}
              </Badge>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="text-navy border-transparent bg-white hover:bg-white/90"
              asChild
            >
              <a href={`tel:${o.tel}`} aria-label={`Call ${o.name}`}>
                <PhoneIcon aria-hidden="true" />
                <span className="tabular-nums">{o.phone}</span>
              </a>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

// 3. Questions on the page, a small cyan field beside them holds who to call and whether they are open.
export function FaqAside() {
  return (
    <Shell>
      <SectionHead id="faq-title" title={TITLE} lede={LEDE} />
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="border-border border-t lg:col-span-7">
          <Items item="border-b" />
        </div>
        <aside
          aria-label="Call a pharmacist"
          className="bg-cyan text-navy relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        >
          {/* A speech bubble and a tablet: the hero's disc and capsule, talking. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 110"
            className="pointer-events-none absolute -top-10 -right-10 -z-10 w-52 fill-white/25"
          >
            <path d="M60 5a50 45 0 1 1-28 82l-20 14 6-24A50 45 0 0 1 60 5z" />
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -bottom-6 -z-10 flex h-14 w-36 -rotate-[24deg] overflow-hidden rounded-full"
          >
            <div className="bg-amber h-full w-1/2" />
            <div className="h-full w-1/2 bg-white" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-xl font-bold tracking-tight">
              Still have a question?
            </p>
            <p className="text-navy text-sm">
              A pharmacist picks up at either outlet.
            </p>
          </div>
          <CallList />
        </aside>
      </div>
    </Shell>
  );
}
