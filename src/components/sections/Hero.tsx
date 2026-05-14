"use client"

import ColorBends from "@/components/ui/effects/ColorBends"
import StarBorder from "@/components/ui/effects/StarBorder"
import { useThemeColors } from "@/hooks/useThemeColors"

export function Hero() {
  const { colorBendsColors } = useThemeColors()

  return (
    <section id="home" style={{ minHeight: "100vh", position: "relative", overflow: "hidden", background: "var(--hero-bg)" }}>

      <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0, width: "100%", height: "100%" }}>
        <ColorBends
          colors={colorBendsColors}
          rotation={90} speed={0.2} scale={1}
          frequency={1} warpStrength={1} mouseInfluence={1}
          noise={0.15} parallax={0.5} iterations={1}
          intensity={1.5} bandWidth={6} transparent autoRotate={0}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
      </div>

      <div aria-hidden style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "250px", zIndex: 1, pointerEvents: "none",
        background: "linear-gradient(to bottom, transparent 0%, var(--hero-bg) 100%)",
      }} />

      <div style={{
        position: "relative", zIndex: 2,
        display: "flex", flexDirection: "column",
        alignItems: "center", textAlign: "center",
        gap: "1.1rem", padding: "7rem 1.5rem 4rem",
        maxWidth: "720px", marginInline: "auto",
      }}>

        <div className="hero-badge">
          <span className="hero-badge-pill">Nuevo</span>
          <span className="hero-badge-text">Conoce cómo trabajamos contigo</span>
          <span className="hero-badge-arrow">→</span>
        </div>

        <h1 className="hero-headline">
          Software a la medida que{" "}
          <span className="hero-accent">impulsa tu visión</span>
        </h1>

        <p className="hero-subtext" style={{ maxWidth: "440px" }}>
          Transformamos problemas complejos en soluciones digitales
          escalables y de alto rendimiento.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.5rem" }}>
          <a href="#methodology" className="hero-btn-secondary">
            Ver metodología
          </a>
          <StarBorder as="a" href="#contact" color="#c084fc" speed="5s">
            Inicia tu proyecto →
          </StarBorder>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem", width: "100%", marginTop: "1rem" }}>
          {[
            { num: "01", title: "Precisión", desc: "Código limpio y eficiente desde el día uno." },
            { num: "02", title: "Agilidad", desc: "Entregas funcionales en tiempos récord." },
            { num: "03", title: "Escalabilidad", desc: "Tecnología preparada para crecer contigo." },
          ].map((p) => (
            <div key={p.num} className="hero-pillar">
              <span className="hero-pillar-num">{p.num}</span>
              <h3 className="hero-pillar-title">{p.title}</h3>
              <p className="hero-pillar-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}