"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ButtonProps } from "@/components/ui/button"

type AnimationEffect = "scale" | "glow" | "slide" | "pulse" | "none"
type ClickEffect = "bounce" | "ripple" | "shrink" | "none"

interface AnimatedButtonProps extends ButtonProps {
  hoverEffect?: AnimationEffect
  clickEffect?: ClickEffect
}

export const AnimatedButton = React.forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ className, hoverEffect = "scale", clickEffect = "none", children, ...props }, ref) => {
    const [isClicked, setIsClicked] = React.useState(false)

    // Handle click effect
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (props.onClick) {
        props.onClick(e)
      }

      if (clickEffect !== "none" && !props.disabled) {
        setIsClicked(true)
        setTimeout(() => setIsClicked(false), 300)
      }
    }

    // Generate hover effect classes
    const getHoverEffectClass = () => {
      if (props.disabled) return ""

      switch (hoverEffect) {
        case "scale":
          return "transition-transform duration-300 hover:scale-105"
        case "glow":
          return "transition-all duration-300 hover:shadow-[0_0_15px_rgba(var(--primary-rgb)/0.5)]"
        case "slide":
          return "group relative overflow-hidden"
        case "pulse":
          return "hover:animate-pulse"
        default:
          return ""
      }
    }

    // Generate click effect classes
    const getClickEffectClass = () => {
      if (props.disabled || !isClicked) return ""

      switch (clickEffect) {
        case "bounce":
          return "animate-bounce"
        case "ripple":
          return "ripple-effect"
        case "shrink":
          return "animate-shrink"
        default:
          return ""
      }
    }

    return (
      <Button
        ref={ref}
        className={cn(
          getHoverEffectClass(),
          getClickEffectClass(),
          hoverEffect === "slide" ? "hover:text-primary-foreground" : "",
          className,
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
        {hoverEffect === "slide" && !props.disabled && (
          <span className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        )}
      </Button>
    )
  },
)

AnimatedButton.displayName = "AnimatedButton"
