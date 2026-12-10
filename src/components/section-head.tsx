// The hero's split header at section scale: heading left, lede right, bottom-aligned.
export function SectionHead({ id, title, lede }: { id: string; title: React.ReactNode; lede: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
      <h2
        id={id}
        className="text-foreground min-w-72 flex-1 text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl"
      >
        {title}
      </h2>
      <p className="text-muted-foreground max-w-md min-w-72 flex-1 text-lg leading-7">{lede}</p>
    </div>
  )
}
