"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Users, Code, Award, BarChart } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"

interface StatItemProps {
  icon: React.ReactNode
  value: number
  label: string
  delay: number
  suffix?: string
}

function StatItem({ icon, value, label, delay, suffix = "" }: StatItemProps) {
  const [count, setCount] = useState(0)
  const countRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.1 },
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      setCount(Math.min(Math.floor(start), end))

      if (start >= end) {
        clearInterval(timer)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <AnimatedElement type="fade-in" delay={delay} className="flex flex-col items-center">
      <div className="p-4 rounded-full bg-primary/10 mb-4">{icon}</div>
      <div ref={countRef} className="text-4xl font-bold">
        {count}
        {suffix}
      </div>
      <p className="text-muted-foreground mt-2">{label}</p>
    </AnimatedElement>
  )
}

export function StatCounter() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <StatItem
            icon={<Users className="h-6 w-6 text-primary" />}
            value={500}
            label="Happy Clients"
            delay={0.1}
            suffix="+"
          />
          <StatItem
            icon={<Code className="h-6 w-6 text-primary" />}
            value={1250}
            label="Projects Completed"
            delay={0.2}
            suffix="+"
          />
          <StatItem icon={<Award className="h-6 w-6 text-primary" />} value={15} label="Years Experience" delay={0.3} />
          <StatItem
            icon={<BarChart className="h-6 w-6 text-primary" />}
            value={99}
            label="Success Rate"
            delay={0.4}
            suffix="%"
          />
        </div>
      </div>
    </section>
  )
}
