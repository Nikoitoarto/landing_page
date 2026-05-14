import { Container } from "@/components/ui/primitives/Container"
import { Badge } from "@/components/ui/badge"
import { RevealSection } from "@/components/ui/primitives/RevealSection"

const steps = [
  { num: "1", title: "Diagnóstico", desc: "Entendemos tu necesidad real antes de escribir una sola línea de código." },
  { num: "2", title: "Arquitectura", desc: "Diseñamos la estructura técnica más adecuada para tu proyecto." },
  { num: "3", title: "Desarrollo Ágil", desc: "Iteraciones cortas con feedback constante. Tú ves el progreso en tiempo real." },
  { num: "4", title: "Despliegue", desc: "Lanzamiento en producción y soporte continuo post-entrega." },
]

export function Methodology() {
  return (
    <section id="methodology" className="section">
      <Container>
        <RevealSection style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <Badge variant="outline" className="mb-4" style={{ color: "var(--color-primary-light)", borderColor: "var(--color-primary-glow)" }}>
            Proceso
          </Badge>
          <h2 className="section-title">Cómo trabajamos</h2>
          <p className="section-subtitle" style={{ marginTop: "0.75rem", fontSize: "1rem" }}>
            Un proceso claro, sin sorpresas, desde el día uno hasta el lanzamiento.
          </p>
        </RevealSection>

        <RevealSection delay={1}>
          <div className="divider-glow" style={{ marginBottom: "3rem" }} />
        </RevealSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem" }}>
          {steps.map((step, i) => (
            <RevealSection key={step.num} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <div className="method-step" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="step-circle" style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  border: "1px solid var(--color-primary-glow)",
                  background: "var(--color-primary-subtle)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-display)", fontWeight: 700,
                  fontSize: "0.875rem", color: "var(--color-primary-light)",
                }}>
                  {step.num}
                </div>
                <h3 className="step-title" style={{ fontSize: "1rem", fontWeight: 700, color: "var(--color-text)", fontFamily: "var(--font-display)", margin: 0 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </Container>
    </section>
  )
}