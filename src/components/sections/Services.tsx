import { Container } from "@/components/ui/primitives/Container"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RevealSection } from "@/components/ui/primitives/RevealSection"

const services = [
  {
    num: "01",
    title: "Software a la Medida",
    description: "Desarrollamos sistemas únicos diseñados específicamente para el flujo de trabajo de tu empresa. Sin funciones innecesarias, solo lo que necesitas para ganar.",
    features: ["Arquitectura escalable", "Integraciones a medida", "Panel de administración"],
  },
  {
    num: "02",
    title: "Landing Pages de Alta Conversión",
    description: "Diseño y desarrollo de sitios web enfocados en resultados. Velocidad de carga óptima y experiencia de usuario centrada en la venta.",
    features: ["Carga ultrarrápida", "UX orientada a conversión", "Analytics integrado"],
  },
  {
    num: "03",
    title: "Soluciones Tecnológicas",
    description: "Integración de APIs, migración a la nube y automatización de procesos internos para que tu equipo trabaje más inteligente.",
    features: ["Integración de APIs", "Migración a la nube", "Automatización de procesos"],
  },
]

export function Services() {
  return (
    <section id="services" className="section-alt">
      <Container>
        <RevealSection style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <Badge variant="outline" className="mb-4" style={{ color: "var(--color-primary-light)", borderColor: "var(--color-primary-glow)" }}>
            Servicios
          </Badge>
          <h2 className="section-title">Lo que construimos</h2>
          <p className="section-subtitle" style={{ marginTop: "0.75rem", fontSize: "1rem" }}>
            Soluciones técnicas con enfoque directo en resultados de negocio.
          </p>
        </RevealSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {services.map((s, i) => (
            <RevealSection key={s.num} delay={(i + 1) as 2 | 3 | 4}>
              <Card className="hover-card" style={{ height: "100%", display: "flex", flexDirection: "column", cursor: "default" }}>
                <CardHeader>
                  <span className="card-accent" style={{
                    fontSize: "2.5rem", fontWeight: 800, lineHeight: 1,
                    color: "var(--color-primary-light)", opacity: 0.35,
                    fontFamily: "var(--font-display)",
                    display: "block", marginBottom: "0.75rem",
                  }}>
                    {s.num}
                  </span>
                  <CardTitle style={{ fontFamily: "var(--font-display)" }}>{s.title}</CardTitle>
                  <CardDescription>{s.description}</CardDescription>
                </CardHeader>
                <CardContent className="card-content" style={{ marginTop: "auto" }}>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {s.features.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                        <span style={{ color: "var(--color-primary-light)", fontWeight: 700, fontSize: "0.7rem" }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  )
}