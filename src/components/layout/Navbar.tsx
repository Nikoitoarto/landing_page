"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/effects/ThemeToggle"
import { useThemeColors } from "@/hooks/useThemeColors"

const navLinks = [
  { label: "Servicios",          href: "#services" },
  { label: "Metodología",        href: "#methodology" },
  { label: "¿Por qué nosotros?", href: "#why-us" },
  { label: "Contacto",           href: "#contact" },
]

export function Navbar() {
  const { isDark } = useThemeColors()

  return (
    <header style={{
      position: "fixed", top: "1rem", left: 0, right: 0,
      zIndex: 50, display: "flex", justifyContent: "center",
      padding: "0 1rem", pointerEvents: "none",
    }}>
      <nav className="glass-nav" style={{
        pointerEvents: "auto",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        width: "100%", maxWidth: "900px",
        padding: "0.5rem 0.6rem 0.5rem 1.25rem",
        borderRadius: "var(--radius-xl)",
        gap: "1rem",
      }}>

        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <Image
            src="/logo2.png"
            alt="Logo"
            width={30}
            height={30}
            style={{
              filter: isDark ? "brightness(0) invert(1)" : "brightness(0)",
              transition: "filter var(--transition-normal)",
            }}
          />
        </a>

        <div className="hidden md:flex" style={{ alignItems: "center", gap: "1.75rem" }}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link"
              style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ThemeToggle />
          <Button size="sm" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            <a href="#contact">Empezar</a>
          </Button>
        </div>
      </nav>
    </header>
  )
}