"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type AnimationType =
  | "fade-in"
  | "slide-up"
  | "slide-down"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "zoom-out"
  | "rotate"
  | "bounce"
  | "pulse"

interface AnimatedElementProps {
  children: React.ReactNode
  type: AnimationType
  delay?: number
  duration?: number
  threshold?: number
  className?: string
  once?: boolean
}

export function AnimatedElement({
  children,
  type,
  delay = 0,
  duration = 0.5,
  threshold = 0.1,
  className,
  once = true,
}: AnimatedElementProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once && ref.current) {
            observer.unobserve(ref.current)
          }
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, once])

  const animations = {
    "fade-in": "opacity-0 transition-opacity",
    "slide-up": "opacity-0 translate-y-10 transition-all",
    "slide-down": "opacity-0 -translate-y-10 transition-all",
    "slide-left": "opacity-0 translate-x-10 transition-all",
    "slide-right": "opacity-0 -translate-x-10 transition-all",
    "zoom-in": "opacity-0 scale-95 transition-all",
    "zoom-out": "opacity-0 scale-105 transition-all",
    rotate: "opacity-0 rotate-12 transition-all",
    bounce: "opacity-0 transition-all animate-bounce",
    pulse: "opacity-0 transition-all animate-pulse",
  }

  const visibleStyles = {
    "fade-in": "opacity-100",
    "slide-up": "opacity-100 translate-y-0",
    "slide-down": "opacity-100 translate-y-0",
    "slide-left": "opacity-100 translate-x-0",
    "slide-right": "opacity-100 translate-x-0",
    "zoom-in": "opacity-100 scale-100",
    "zoom-out": "opacity-100 scale-100",
    rotate: "opacity-100 rotate-0",
    bounce: "opacity-100",
    pulse: "opacity-100",
  }

  return (
    <div
      ref={ref}
      className={cn(animations[type], isVisible && visibleStyles[type], "transition-all", className)}
      style={{
        transitionDelay: `${delay}s`,
        transitionDuration: `${duration}s`,
      }}
    >
      {children}
    </div>
  )
}
