/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useReveal } from "@/hooks/useReveal"
import { CSSProperties, ReactNode } from "react"

interface RevealSectionProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: 0 | 1 | 2 | 3 | 4   // stagger delay en pasos de 100ms
  threshold?: number
  as?: "div" | "section" | "article"
}

export function RevealSection({
  children,
  className = "",
  style,
  delay = 0,
  threshold = 0.2,
  as: Tag = "div",
}: RevealSectionProps) {
  const ref = useReveal<HTMLDivElement>({ threshold, once: true })

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : ""

  return (
    <Tag
      ref={ref as any}
      className={`reveal ${delayClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  )
}