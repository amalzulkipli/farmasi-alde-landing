import {
  BEZEL,
  GLASS,
  FIELD_PAD,
  Stage,
} from "@/components/blocks/hero-14/components/frame-backdrop";
import { SERVICES } from "@/lib/site";
import { cn } from "cn";

const TITLE = (
  <>
    What we offer, <span className="text-muted-foreground">in store.</span>
  </>
);
const LEDE =
  "Medicines, supplements and home care, with a pharmacist to help you choose.";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto flex w-full max-w-[90rem] scroll-mt-24 flex-col gap-8 px-4 py-16 sm:px-6 lg:gap-12 lg:px-20 lg:py-14"
    >
      {children}
    </section>
  );
}

function Icon({
  s,
  className,
}: {
  s: (typeof SERVICES)[number];
  className?: string;
}) {
  return (
    <span
      className={cn(
        "bg-sky text-navy grid size-10 shrink-0 place-items-center rounded-full",
        className,
      )}
    >
      <s.icon aria-hidden="true" className="size-5 stroke-[1.75]" />
    </span>
  );
}

// 2. Heading on the field: the light blue field carries the title, a glass plate the list.
export function ServicesPanel() {
  return (
    <Shell>
      <Stage tone="sky" art="services">
        <div
          className={cn(
            "grid items-center gap-8 @4xl:grid-cols-12 @4xl:gap-12",
            FIELD_PAD,
          )}
        >
          <div className="flex flex-col gap-4 p-3 @3xl:p-0 @4xl:col-span-5">
            <h2
              id="services-title"
              className="text-foreground text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl"
            >
              {TITLE}
            </h2>
            <p className="text-muted-foreground max-w-md text-lg leading-7">
              {LEDE}
            </p>
          </div>
          <div className={cn(GLASS, "@4xl:col-span-7")}>
            <ul className={cn(BEZEL, "divide-border divide-y")}>
              {SERVICES.map((s) => (
                <li key={s.id} className="flex items-start gap-4 p-5">
                  <Icon s={s} />
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-foreground font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Stage>
    </Shell>
  );
}
