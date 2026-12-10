import { CardItem } from "./card-item"
import { CARDS } from "./data"

export function CardGrid() {
  return (
    <div className="@container w-full">
      {/* 1px gaps over a border-coloured sheet draw the rules between cells. */}
      <div className="bg-border border-border grid gap-px overflow-hidden rounded-xl border @2xl:grid-cols-2 @4xl:grid-cols-3">
        {CARDS.map((card) => (
          <CardItem key={card.title} card={card} />
        ))}
      </div>
    </div>
  )
}