import { Field } from "@/components/blocks/hero-14/components/frame-backdrop"
import { SectionHead } from "@/components/section-head"

import { OFFICES } from "./data"
import { OfficeColumn } from "./office-column"

export function Offices() {
  return (
    <section id="outlets" aria-labelledby="outlets-title" className="flex w-full scroll-mt-20 flex-col gap-8 lg:gap-12">
      <SectionHead
        id="outlets-title"
        title={<>Visit us, <span className="text-muted-foreground">any day.</span></>}
        lede="Two outlets, in Banting and Sepang. Walk in, call ahead, or get directions."
      />
      <Field tone="navy">
        <div className="bg-border grid gap-px overflow-hidden rounded-lg sm:grid-cols-2">
          {OFFICES.map((office) => (
            <OfficeColumn key={office.id} office={office} />
          ))}
        </div>
      </Field>
    </section>
  )
}
