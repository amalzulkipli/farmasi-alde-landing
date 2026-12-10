import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FrameBackdrop } from "./frame-backdrop";
import { OutletBoard } from "./outlet-board";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-14-title"
      className="bg-background flex w-full items-center px-4 py-12 sm:px-6 lg:px-20 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:gap-12">
        {/* Two columns share a wrapping row and bottom-align, so the headline and
            the actions sit on one baseline until the track drops below 288px. */}
        <div className="flex flex-wrap items-end gap-8">
          <div className="@container flex min-w-72 flex-1 flex-col items-start gap-4">
            <h1
              id="hero-14-title"
              className="text-foreground text-4xl leading-[1.02] font-bold tracking-tight @sm:text-5xl @lg:text-6xl @2xl:text-7xl"
            >
              <span className="block">Your local pharmacy,</span>
              <span className="text-muted-foreground block">
                open every day.
              </span>
            </h1>
          </div>

          <div className="flex max-w-md min-w-72 flex-1 flex-col items-start gap-4">
            <p className="text-muted-foreground text-lg leading-7">
              Talk to a pharmacist about any medicine you take. Walk in, call,
              or get directions below.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="lg" asChild>
                <a href="#outlets">
                  Find an outlet
                  <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#services">What we offer</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Brand field with the live outlet board standing in for a product shot.
            The glass plate runs off the bottom from sm up; on phone it sits fully inside. */}
        <div className="@container relative w-full overflow-hidden rounded-2xl">
          <FrameBackdrop />
          <div className="relative w-full px-4 pt-10 pb-4 sm:px-[7cqw] sm:pt-[6cqw] sm:pb-0">
            <div className="mx-auto max-w-5xl rounded-xl bg-white/20 p-2 ring-1 ring-white/40 ring-inset sm:rounded-b-none sm:px-3 sm:pt-3 sm:pb-0">
              <OutletBoard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
