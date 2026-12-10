import { ICard } from "./data"

// Icon sits beside the heading in the text flow, not in its own tile above it.
export function CardItem({ card }: { card: ICard }) {
  return (
    <div className="bg-background flex items-start gap-3 p-6">
      <span className="text-navy mt-0.5 shrink-0 [&_svg]:size-5 [&_svg]:stroke-[1.75]">
        {card.icon}
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="text-foreground text-base font-semibold tracking-tight">
          {card.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {card.description}
        </p>
      </div>
    </div>
  )
}
