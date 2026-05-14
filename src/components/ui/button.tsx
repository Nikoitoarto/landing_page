import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type BaseProps = {
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  children?: React.ReactNode
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" }

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" }

type Props = ButtonProps | AnchorProps

export function Button({ variant = "primary", size = "md", className, children, as, ...props }: Props) {
  const base =
    "inline-flex items-center justify-center font-semibold tracking-tight transition-all cursor-pointer"
  const rounded = "rounded-[var(--radius-md)]"

  const variants = {
    primary:   "text-white",
    secondary: "border",
    ghost:     "underline-offset-4 hover:underline",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  }

  const classes = cn(base, rounded, variants[variant], sizes[size], className)

  const style =
    variant === "primary"
      ? { background: "var(--gradient-primary)" }
      : variant === "secondary"
      ? {
          borderColor: "var(--color-border-strong)",
          color: "var(--color-text)",
          background: "var(--color-surface)",
        }
      : { color: "var(--color-text-muted)" }

  if (as === "a") {
    return (
      <a className={classes} style={style} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} style={style} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
