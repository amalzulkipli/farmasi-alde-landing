"use client"

import { useEarlyBirdOver } from "./EarlyBirdBar"

type Props = {
  /** The early-bird figure, shown while the offer is still running. */
  earlyPrice: number
  /** The normal figure. Struck through during early bird, live after it. */
  normalPrice: number
  hero: boolean
}

/**
 * The price block in a package column header.
 *
 * This has to be a client component for the same reason EarlyBirdBar does:
 * the page is statically exported, so a build-time verdict on whether early
 * bird is over would be frozen into the CDN copy. Before this existed the
 * badge and the struck price were unconditional, so from 13 September the
 * table advertised RM55 with an "Early Bird" badge directly under a bar that
 * read "Tempoh Early Bird telah tamat. Harga biasa terpakai."
 */
export default function EarlyBirdPrice({ earlyPrice, normalPrice, hero }: Props) {
  const over = useEarlyBirdOver()
  // null means undecided on first paint. Render the early-bird state then, so
  // the markup matches the server output and React does not warn on hydration.
  const earlyBird = over !== true

  return (
    <>
      {earlyBird && (
        <div className="text-[10.5px] text-gray-400 line-through">RM{normalPrice}</div>
      )}
      <div
        className={`leading-none ${
          hero ? "text-[19px] font-extrabold" : "text-[16px] font-bold"
        } text-gray-900`}
      >
        RM{earlyBird ? earlyPrice : normalPrice}
      </div>
      {earlyBird && (
        <div className="mt-1 inline-block rounded-sm bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#0090c5]">
          Early Bird
        </div>
      )}
    </>
  )
}
