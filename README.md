# Landing Page — Devix

Página de aterrizaje corporativa para **Devix**, una agencia de desarrollo de software. Construida con Next.js 16 (App Router), React 19 y Tailwind CSS v4.

## Stack

| Capa          | Tecnología                    |
|---------------|-------------------------------|
| Framework     | Next.js 16 (App Router)       |
| UI            | React 19, TypeScript          |
| Estilos       | Tailwind CSS v4 + CSS nativo  |
| Componentes   | shadcn/ui (radix-nova)        |
| Animaciones   | IntersectionObserver, CSS, tw-animate-css |
| 3D            | Three.js (fondo con shaders GLSL)          |
| Íconos        | lucide-react                  |
| Fuentes       | DM Sans (headings), Inter (body) via `next/font` |
| Linter        | ESLint v9 (flat config)       |

## Arquitectura

Aplicación **monopágina** con navegación por **anclas hash** (`#services`, `#methodology`, `#why-us`, `#contact`).

```
src/
├── app/
│   ├── globals.css          # Entrada de estilos (Tailwind + CSS locales)
│   ├── layout.tsx            # Layout raíz: Navbar + Footer envuelven la página
│   └── page.tsx              # Home: compone las 5 secciones
├── components/
│   ├── layout/               # Navbar.tsx, Footer.tsx
│   ├── sections/             # Hero, Services, Methodology, WhyUs, Contact
│   └── ui/                   # shadcn/ui (button, card, input, select, etc.)
│       ├── effects/          # ColorBends (Three.js), StarBorder, ThemeToggle
│       └── primitives/       # Container, RevealSection
├── content/
│   └── index.ts              # Todo el texto del sitio centralizado
├── hooks/
│   ├── useReveal.ts          # IntersectionObserver para scroll reveal
│   └── useThemeColors.ts     # Paleta de colores para light/dark mode
├── lib/
│   └── utils.ts              # cn() → clsx + tailwind-merge
├── styles/
│   ├── tokens.css            # Variables CSS (light + dark)
│   ├── base.css              # Reset y estilos base
│   ├── animations.css        # @keyframes y utility classes
│   ├── components.css        # Estilos reutilizables (cards, badges, StarBorder)
│   ├── sections.css          # Layout de secciones y scroll reveal
│   └── hero.css              # Estilos del Hero + navbar glass
└── types/
    └── index.ts              # Interfaces: Service, MethodologyStep, WhyUsItem, ContactFormData
```

## Árbol de Componentes

```
<RootLayout>
├── <Navbar />              ← cliente (fixed, glass effect)
│   ├── <Image /> (logo)
│   ├── enlaces de navegación (hash anchors)
│   ├── <ThemeToggle />     ← cliente (localStorage + class toggle)
│   └── <Button /> (CTA)
├── <Home />
│   ├── <Hero />            ← cliente (3D ColorBends bg)
│   │   ├── <ColorBends />  ← Three.js shader animado
│   │   └── <StarBorder />  ← wrapper animado (CTA)
│   ├── <Services />        ← servidor
│   ├── <Methodology />     ← servidor
│   ├── <WhyUs />           ← servidor
│   └── <Contact />         ← cliente (formulario con estado)
└── <Footer />              ← cliente
```

## Sistema de Estilos

Cuatro capas:

1. **Tailwind CSS v4** — utilidades vía `@import "tailwindcss"` en `globals.css`
2. **Variables CSS** — `tokens.css` define custom properties para light y dark mode (`.dark`)
3. **Archivos CSS por dominio** — `base.css`, `animations.css`, `components.css`, `sections.css`, `hero.css`
4. **Estilos inline** — usados en componentes para estilos dinámicos

El tema oscuro es el default (`className="dark"` en `<html>`). ThemeToggle persiste la preferencia en `localStorage`.

## Contenido

Todo el texto copia está en `src/content/index.ts` — los componentes importan desde ahí. Para cambiar textos, solo se edita ese archivo.

## Comandos

```bash
npm run dev      # Desarrollo → http://localhost:3000
npm run build    # Build producción
npm run start    # Servir build producción
npm run lint     # ESLint
```

## Pendientes / Placeholders

- `metadata.title` usa `"TODO: Nombre Empresa"` (cambiar en `layout.tsx`)
- El formulario de contacto es un stub (`setTimeout` simula éxito)
- Varios `TODO` en `content/index.ts`: WhatsApp, email, Calendly, redes sociales
- Algunas features de servicios tienen `"TODO: feature"` en los datos
