"use client"

import { useEffect, useRef } from "react"

interface UseRevealOptions {
  threshold?: number   // porcentaje visible para activar
  once?: boolean       // solo anima una vez
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseRevealOptions = {}
) {
  const { threshold = 0.25, once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible")
          if (once) observer.disconnect()
        } else if (!once) {
          el.classList.remove("visible")
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return ref
}