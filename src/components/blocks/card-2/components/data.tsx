import { type ReactNode } from "react"

import { SERVICES } from "@/lib/site"

export interface ICard {
  title: string
  description: string
  icon: ReactNode
}

export const CARDS: ICard[] = SERVICES.map((s) => ({
  title: s.title,
  description: s.description,
  icon: <s.icon aria-hidden="true" />,
}))
