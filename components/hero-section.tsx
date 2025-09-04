"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronRight } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"
import { Animated3DLogo } from "@/components/animated-3d-logo"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 z-0" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.png')] bg-center opacity-10 z-0" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <AnimatedElement type="fade-in" delay={0.2} className="space-y-3">
              <Badge className="px-3 py-1 text-sm" variant="outline">
                Digital Solutions Provider
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="block">Transform Your</span>
                <span className="block text-primary">Digital Presence</span>
              </h1>
            </AnimatedElement>

            <AnimatedElement type="fade-in" delay={0.4} className="max-w-md">
              <p className="text-lg text-muted-foreground">
                We create cutting-edge digital experiences that help businesses thrive in the modern world. From web
                development to digital marketing, we've got you covered.
              </p>
            </AnimatedElement>

            <AnimatedElement type="fade-in" delay={0.6} className="flex flex-wrap gap-4">
              <Link href="/services">
                <Button size="lg" className="group">
                  Our Services
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </AnimatedElement>
          </div>

          <div className="flex justify-center md:justify-end">
            <AnimatedElement type="slide-up" delay={0.3} className="relative">
              <Animated3DLogo className="w-full max-w-md" />
            </AnimatedElement>
          </div>
        </div>

        {/* Trusted by section */}
        <AnimatedElement type="fade-in" delay={0.8} className="mt-16 md:mt-24">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-6">TRUSTED BY INNOVATIVE COMPANIES</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {["Google", "Microsoft", "Airbnb", "Uber", "Slack"].map((company) => (
                <div key={company} className="opacity-70 hover:opacity-100 transition-opacity">
                  <p className="font-semibold text-xl">{company}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}
