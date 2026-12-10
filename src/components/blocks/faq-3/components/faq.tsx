import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { PhoneIcon, ArrowRightIcon } from "lucide-react"

import { FAQS, OUTLETS } from "@/lib/site"
import { SectionHead } from "@/components/section-head"

const faqItems = FAQS

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-3-title" className="bg-background w-full">
      <div className="mx-auto w-full max-w-[90rem] px-4 py-16 sm:px-6 lg:px-20 lg:py-14">
        <div className="mb-10 lg:mb-12">
          <SectionHead
            id="faq-3-title"
            title={<>Common questions, <span className="text-muted-foreground">answered.</span></>}
            lede="Quick answers before you visit. For anything else, call the outlet nearest you."
          />
        </div>

        {/* Questions: an open, separated two-column grid (no box) */}
        <div className="border-border/60 grid border-t md:grid-cols-2">
          {faqItems.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                "border-border/60 flex flex-col gap-2 border-b py-6 md:py-7",
                index % 2 === 0 ? "md:border-r md:pr-8" : "md:pl-8"
              )}
            >
              <h3 className="text-foreground text-base font-semibold">
                {item.question}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
                {item.answer}
              </p>
              {"href" in item && (
                <a
                  href={item.href}
                  className="text-foreground inline-flex w-fit items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                >
                  Read more
                  <ArrowRightIcon aria-hidden="true" className="size-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Support */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col">
              <p className="text-foreground text-sm font-medium">
                Still have a question?
              </p>
              <p className="text-muted-foreground text-sm">
                Call the outlet nearest you.
              </p>
            </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {OUTLETS.map((o) => (
              <Button key={o.id} asChild variant="outline" size="sm">
                <a href={`tel:${o.tel}`}>
                  <PhoneIcon aria-hidden="true" />
                  {o.short}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}