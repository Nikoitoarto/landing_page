"use client"

import { useState, useEffect } from "react"

interface ThemeColors {
  isDark: boolean
  colorBendsColors: string[]
}

export function useThemeColors(): ThemeColors {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // obtiene modo de color
    const check = () => setIsDark(document.documentElement.classList.contains("dark"))
    check()

    // obtener cambios 
    const observer = new MutationObserver(check)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  return {
    isDark,
    colorBendsColors: isDark
      ? ["#000000", "#3b0764", "#c026d3"] // modo dark
      : ["#f5f3ff", "#a21caf", "#c026d3"], // modo light
  }
}