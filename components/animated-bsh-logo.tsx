"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

interface AnimatedBshLogoProps {
  className?: string
}

export function AnimatedBshLogo({ className }: AnimatedBshLogoProps) {
  const logoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const logo = logoRef.current
    if (!logo) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = logo.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = (y - centerY) / 10
      const rotateY = (centerX - x) / 10

      logo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    }

    const handleMouseLeave = () => {
      logo.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
    }

    logo.addEventListener("mousemove", handleMouseMove)
    logo.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      logo.removeEventListener("mousemove", handleMouseMove)
      logo.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div className={className}>
      <motion.div
        ref={logoRef}
        className="relative cursor-pointer transition-transform duration-300 ease-out"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative h-12 w-12 md:h-16 md:w-16">
          <Image src="/bsh.png" alt="BSH Solutions" fill className="object-contain drop-shadow-lg" priority />
        </div>
        <motion.div
          className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
          style={{ transform: "translateZ(-10px)" }}
        />
      </motion.div>
    </div>
  )
}
