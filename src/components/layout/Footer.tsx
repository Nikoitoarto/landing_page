"use client"

import { Container } from "@/components/ui/primitives/Container"

export function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--color-border)",
      paddingTop: "2.5rem",
      paddingBottom: "2.5rem",
    }}>
      <Container>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}>
          <p style={{ fontSize: "0.82rem", color: "var(--color-text-subtle)", margin: 0 }}>
            © {new Date().getFullYear()} Devix. Todos los derechos reservados.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[
              { label: "LinkedIn",  href: "#" },
              { label: "Instagram", href: "#" },
              { label: "GitHub",    href: "#" },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontSize: "0.82rem",
                  color: "var(--color-text-subtle)",
                  textDecoration: "none",
                  transition: "color var(--transition-fast)",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-text-muted)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-subtle)")}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
