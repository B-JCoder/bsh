"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Rocket } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"

export function CtaSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-background z-0" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.png')] bg-center opacity-10 z-0" />

      <div className="container relative z-10">
        <AnimatedElement type="fade-in" className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Digital Presence?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's work together to create innovative digital solutions that help your business thrive in today's
            competitive landscape.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="group">
                <Rocket className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
                Get Started Today
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">
                Explore Our Services
              </Button>
            </Link>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}
