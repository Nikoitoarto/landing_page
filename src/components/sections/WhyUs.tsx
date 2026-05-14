import { Container } from "@/components/ui/primitives/Container"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RevealSection } from "@/components/ui/primitives/RevealSection"

const items = [
  {
    title: "Transparencia total",
    desc: "Reportes de avance claros y acceso directo al código en todo momento. Sin cajas negras.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
  {
    title: "Tecnología de vanguardia",
    desc: "Usamos los stacks más modernos y seguros del mercado. Next.js, TypeScript, cloud-native.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    title: "Enfoque en negocio",
    desc: "No solo programamos. Entendemos tus métricas y construimos herramientas que generan rentabilidad.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="section-alt">
      <Container>
        <RevealSection style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <Badge variant="outline" className="mb-4" style={{ color: "var(--color-primary-light)", borderColor: "var(--color-primary-glow)" }}>
            ¿Por qué nosotros?
          </Badge>
          <h2 className="section-title">Construido diferente</h2>
          <p className="section-subtitle" style={{ marginTop: "0.75rem", fontSize: "1rem" }}>
            Más que un equipo de desarrollo. Un socio tecnológico comprometido con tu crecimiento.
          </p>
        </RevealSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
          {items.map((item, i) => (
            <RevealSection key={item.title} delay={(i + 1) as 2 | 3 | 4}>
              <Card className="hover-card" style={{ height: "100%", cursor: "default" }}>
                <CardHeader>
                  <div className="card-accent" style={{
                    width: "44px", height: "44px",
                    borderRadius: "var(--radius-md)",
                    background: "var(--color-primary-subtle)",
                    border: "1px solid var(--color-primary-glow)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--color-primary-light)",
                    marginBottom: "0.75rem",
                    boxShadow: "0 0 12px var(--color-primary-glow)",
                  }}>
                    {item.icon}
                  </div>
                  <CardTitle style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}>
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.desc}</CardDescription>
                </CardHeader>
              </Card>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  )
}