"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface Animated3DLogoProps {
  className?: string
  size?: number
}

export function Animated3DLogo({ className, size = 280 }: Animated3DLogoProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [position, setPosition] = useState({ y: 0 })
  const animationRef = useRef<number | null>(null)

  // Automatic floating animation
  useEffect(() => {
    let time = 0

    const animate = () => {
      time += 0.005

      // Create a gentle floating effect
      const newX = Math.sin(time) * 5
      const newY = Math.cos(time * 0.8) * 5
      const floatY = Math.sin(time * 0.5) * 10

      setRotation({ x: newY, y: newX })
      setPosition({ y: floatY })

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div className={cn("relative perspective-1000", className)} style={{ width: size, height: size }}>
      <div
        className="absolute w-full h-full transform-style-3d transition-transform duration-200"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateY(${position.y}px)`,
        }}
      >
        {/* Shadow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-1/4 w-4/5 h-1/4 bg-black/20 dark:bg-white/10 rounded-full blur-xl"
          style={{ zIndex: -1 }}
        />

        {/* Main logo */}
        <div className="absolute inset-0 transform-style-3d">
          <Image src="/bsh-logo.png" alt="BSH Solutions Logo" fill className="object-contain" priority />
        </div>

        {/* 3D effect layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full filter blur-xl opacity-70 dark:opacity-40" />
        <div className="absolute inset-0 bg-white/10 dark:bg-white/5 rounded-full transform translate-z-4 opacity-50" />

        {/* Additional 3D depth elements */}
        <div className="absolute inset-0 transform translate-z-8 opacity-30 bg-gradient-to-t from-primary/10 to-transparent rounded-full" />
        <div className="absolute inset-0 transform translate-z-12 opacity-20 bg-gradient-to-b from-white/5 to-transparent rounded-full" />
      </div>
    </div>
  )
}
