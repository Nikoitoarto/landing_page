/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import { Container } from "@/components/ui/primitives/Container"
import StarBorder from "../ui/effects/StarBorder"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RevealSection } from "@/components/ui/primitives/RevealSection"

const PROJECT_TYPES = ["Software a la medida", "Landing page", "Solución tecnológica", "Consultoría", "Otro"]
const BUDGETS = ["Menos de $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "Más de $15,000", "Por definir"]

export function Contact() {
  const [form, setForm] = useState({ name: "", company: "", projectType: "", budget: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSelect = (field: string) => (value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setTimeout(() => setStatus("success"), 1000)
  }

  return (
    <section id="contact" className="section">
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "start" }}>

          <RevealSection style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <span className="section-eyebrow">Contacto</span>
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Hablemos de<br />tu proyecto
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
              Cuéntanos tu idea y te respondemos en menos de 24 horas con una propuesta inicial sin costo.
            </p>
            <div className="divider-glow" />
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="https://wa.me/TODO" target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", color: "var(--color-text-muted)", fontSize: "0.875rem", textDecoration: "none", transition: "color var(--transition-fast)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-primary-light)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-muted)")}>
                Escribir por WhatsApp
              </a>
              <a href="mailto:TODO@empresa.com"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", color: "var(--color-text-muted)", fontSize: "0.875rem", textDecoration: "none", transition: "color var(--transition-fast)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-primary-light)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-muted)")}>
                Enviar un correo
              </a>
            </div>
          </RevealSection>

          <RevealSection delay={1} as="form" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
            {...{ onSubmit: handleSubmit } as any}>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <Label htmlFor="name">Nombre *</Label>
                <Input id="name" name="name" placeholder="Juan García" required value={form.name} onChange={handleChange} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <Label htmlFor="company">Empresa</Label>
                <Input id="company" name="company" placeholder="Mi Empresa S.A." value={form.company} onChange={handleChange} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Label>Tipo de proyecto *</Label>
              <Select required onValueChange={handleSelect("projectType")}>
                <SelectTrigger><SelectValue placeholder="Selecciona una opción" /></SelectTrigger>
                <SelectContent>
                  {PROJECT_TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Label>Presupuesto estimado</Label>
              <Select onValueChange={handleSelect("budget")}>
                <SelectTrigger><SelectValue placeholder="Selecciona un rango" /></SelectTrigger>
                <SelectContent>
                  {BUDGETS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Label htmlFor="message">Mensaje</Label>
              <Textarea id="message" name="message" placeholder="Cuéntanos más sobre tu proyecto..." rows={4}
                value={form.message} onChange={handleChange} style={{ resize: "none" }} />
            </div>

            <StarBorder type="submit" disabled={status === "loading"} className="w-full">
              {status === "loading" ? "Enviando..." : "Enviar mensaje →"}
            </StarBorder>

            {status === "success" && (
              <p style={{ fontSize: "0.85rem", color: "#4ade80", textAlign: "center" }}>¡Mensaje enviado! Te contactamos pronto.</p>
            )}
            {status === "error" && (
              <p style={{ fontSize: "0.85rem", color: "#f87171", textAlign: "center" }}>Algo salió mal. Intenta de nuevo.</p>
            )}
          </RevealSection>

        </div>
      </Container>
    </section>
  )
}