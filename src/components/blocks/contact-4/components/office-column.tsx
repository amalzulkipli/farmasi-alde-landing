import Image from "next/image"
import { MailIcon, NavigationIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { type Office } from "./data"

export function OfficeColumn({ office }: { office: Office }) {
  return (
    <div id={office.id} className="bg-background flex scroll-mt-16 flex-col">
      <div className="relative aspect-video">
        <Image
          src={`/images/outlet-${office.id}.webp`}
          alt={`Shopfront of ${office.name}`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-foreground text-lg font-semibold tracking-tight">{office.short}</h3>
          <address className="text-muted-foreground text-sm leading-6 not-italic">{office.addressLines.join(", ")}</address>
        </div>
        <dl className="grid grid-cols-[4rem_1fr] gap-x-4 gap-y-1.5 text-sm">
          <dt className="text-muted-foreground">Hours</dt>
          <dd className="text-foreground tabular-nums">{office.hours}</dd>
          <dt className="text-muted-foreground">Phone</dt>
          <dd className="text-foreground tabular-nums">{office.phone}</dd>
          <dt className="text-muted-foreground">Email</dt>
          <dd className="text-foreground min-w-0 truncate">{office.email}</dd>
        </dl>
        <div className="mt-auto flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <a href={office.directions} target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${office.name}`}>
              <NavigationIcon aria-hidden="true" />
              Directions
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={`tel:${office.tel}`} aria-label={`Call ${office.name}`}>
              <PhoneIcon aria-hidden="true" />
              Call
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={`mailto:${office.email}`} aria-label={`Email ${office.name}`}>
              <MailIcon aria-hidden="true" />
              Email
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
