/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react"

type StarBorderProps<T extends React.ElementType> = React.ComponentPropsWithoutRef<T> & {
  as?: T
  className?: string
  children?: React.ReactNode
  color?: string
  speed?: React.CSSProperties["animationDuration"]
  thickness?: number
}

const StarBorder = <T extends React.ElementType = "button">({
  as,
  className = "",
  color = "#c026d3",
  speed = "6s",
  thickness = 1,
  children,
  ...rest
}: StarBorderProps<T>) => {
  const Component = as || "button"
  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-[20px] cursor-pointer ${className}`}
      {...(rest as any)}
      style={{
        padding: `${thickness}px 0`,
        ...((rest as any).style ?? {}),
      }}
    >
      <div
        className="star-orb-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed,
        }}
      />
      <div
        className="star-orb-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed,
        }}
      />
      <div className="star-inner">
        {children}
      </div>
    </Component>
  )
}

export default StarBorder