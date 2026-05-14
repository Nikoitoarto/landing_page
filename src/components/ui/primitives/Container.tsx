import { HTMLAttributes } from "react"

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "main"
}

export function Container({ as: Tag = "div", style, children, ...props }: ContainerProps) {
  return (
    <Tag
      style={{
        maxWidth: "1100px",
        marginLeft: "auto",
        marginRight: "auto",
        width: "100%",
        paddingLeft: "1.5rem",
        paddingRight: "1.5rem",
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  )
}
