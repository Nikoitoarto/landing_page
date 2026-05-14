export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  icon: string
}

export interface MethodologyStep {
  step: number
  title: string
  description: string
}

export interface WhyUsItem {
  title: string
  description: string
  icon: string
}

export interface ContactFormData {
  name: string
  company: string
  projectType: string
  budget: string
  message?: string
}
