import type { Service, MethodologyStep, WhyUsItem } from "@/types/index"

export const hero = {
  headline: "Software a la medida que impulsa tu visión.",
  subheadline:
    "Transformamos problemas complejos en soluciones digitales escalables y de alto rendimiento.",
  cta: "Inicia tu proyecto hoy",
  pillars: [
    {
      title: "Precisión",
      description: "Código limpio y eficiente.",
    },
    {
      title: "Agilidad",
      description: "Entregas funcionales en tiempos récord.",
    },
    {
      title: "Escalabilidad",
      description: "Tecnología preparada para crecer contigo.",
    },
  ],
}

export const services: Service[] = [
  {
    id: "custom-software",
    title: "Software a la Medida",
    description:
      "Desarrollamos sistemas únicos diseñados específicamente para el flujo de trabajo de tu empresa. Sin funciones innecesarias, solo lo que necesitas para ganar.",
    features: ["TODO: feature 1", "TODO: feature 2", "TODO: feature 3"],
    icon: "💻",
  },
  {
    id: "landing-pages",
    title: "Landing Pages de Alta Conversión",
    description:
      "Diseño y desarrollo de sitios web enfocados en resultados. Velocidad de carga óptima y experiencia de usuario (UX) centrada en la venta.",
    features: ["TODO: feature 1", "TODO: feature 2", "TODO: feature 3"],
    icon: "🎯",
  },
  {
    id: "tech-solutions",
    title: "Soluciones Tecnológicas",
    description:
      "Integración de APIs y sistemas. Migración a la nube. Automatización de procesos internos.",
    features: [
      "Integración de APIs y sistemas",
      "Migración a la nube",
      "Automatización de procesos internos",
    ],
    icon: "⚙️",
  },
]

export const methodology: MethodologyStep[] = [
  {
    step: 1,
    title: "Diagnóstico",
    description: "Entendemos tu necesidad real.",
  },
  {
    step: 2,
    title: "Arquitectura",
    description: "Diseñamos la estructura técnica.",
  },
  {
    step: 3,
    title: "Desarrollo Ágil",
    description: "Programación iterativa con feedback constante.",
  },
  {
    step: 4,
    title: "Despliegue",
    description: "Lanzamiento y soporte continuo.",
  },
]

export const whyUs: WhyUsItem[] = [
  {
    title: "Transparencia",
    description: "Reportes de avance claros y acceso al código.",
    icon: "🔍",
  },
  {
    title: "Tecnología de Vanguardia",
    description: "Utilizamos los stacks más modernos y seguros.",
    icon: "🛡️",
  },
  {
    title: "Enfoque en Negocio",
    description: "No solo programamos, creamos herramientas de rentabilidad.",
    icon: "💡",
  },
]

export const contact = {
  title: "Hablemos de tu proyecto",
  subtitle: "TODO: subtítulo de la sección contacto",
  whatsapp: "TODO: número WhatsApp con código de país",
  email: "TODO: correo corporativo",
  calendly: "TODO: link de Calendly o Google Meet",
}

export const footer = {
  companyName: "Devix",
  email: "contacto@devix.com",
  socials: {
    linkedin: "url LinkedIn",
    instagram: "url Instagram",
    github: "url GitHub (opcional)",
  },
}
