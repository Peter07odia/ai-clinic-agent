"use client"

import * as React from "react"

import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface RevealGroupProps {
  children: React.ReactNode
  className?: string
  as?: "div" | "ul"
  itemAs?: "div" | "li" | "article"
  /** Stagger index the first child starts at. */
  startIndex?: number
}

/**
 * Wraps each direct child in a `Reveal` with an incrementing stagger index.
 *
 * Stagger is expressed as a CSS custom property rather than JS timers, so a
 * grid of cards costs one shared observer and no per-card scheduling.
 */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
  itemAs = "div",
  startIndex = 0,
}: RevealGroupProps) {
  let index = startIndex

  return (
    <Tag className={cn(className)}>
      {React.Children.map(children, (child) => {
        if (child === null || child === undefined || child === false) {
          return child
        }

        return (
          <Reveal as={itemAs} index={index++}>
            {child}
          </Reveal>
        )
      })}
    </Tag>
  )
}
