"use client"

import type React from "react"

import Link from "next/link"
import { Code, Lightbulb, LineChart, Smartphone, ShoppingCart, Shield } from "lucide-react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedElement } from "@/components/animated-element"

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
  link: string
  delay: number
}

function ServiceCard({ icon, title, description, link, delay }: ServiceCardProps) {
  return (
    <AnimatedElement type="slide-up" delay={delay} className="h-full">
      <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background/60 backdrop-blur-sm border-primary/10">
        <CardHeader>
          <div className="p-2 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">{icon}</div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Link href={link}>
            <Button variant="ghost" size="sm">
              Learn More
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </AnimatedElement>
  )
}

export function FeaturedServices() {
  const services = [
    {
      icon: <Code className="h-6 w-6 text-primary" />,
      title: "Web Development",
      description: "Custom websites and web applications built with the latest technologies",
      link: "/services#web-development",
      delay: 0.1,
    },
    {
      icon: <Lightbulb className="h-6 w-6 text-primary" />,
      title: "UI/UX Design",
      description: "Intuitive and engaging user experiences that convert visitors into customers",
      link: "/services#ui-ux-design",
      delay: 0.2,
    },
    {
      icon: <LineChart className="h-6 w-6 text-primary" />,
      title: "Digital Marketing",
      description: "Strategic marketing campaigns that increase your online visibility and drive growth",
      link: "/services#digital-marketing",
      delay: 0.3,
    },
    {
      icon: <Smartphone className="h-6 w-6 text-primary" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      link: "/services#mobile-development",
      delay: 0.4,
    },
    {
      icon: <ShoppingCart className="h-6 w-6 text-primary" />,
      title: "E-commerce Solutions",
      description: "Custom online stores with secure payment processing and inventory management",
      link: "/services#ecommerce-solutions",
      delay: 0.5,
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Cybersecurity",
      description: "Protect your business with our comprehensive security solutions",
      link: "/services#cybersecurity",
      delay: 0.6,
    },
  ]

  return (
    <section className="py-20 bg-muted/40">
      <div className="container">
        <AnimatedElement type="fade-in" className="text-center mb-12">
          <Badge className="mb-4" variant="outline">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Offer</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive digital solutions tailored to your business needs
          </p>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              link={service.link}
              delay={service.delay}
            />
          ))}
        </div>

        <AnimatedElement type="fade-in" delay={0.7} className="flex justify-center mt-12">
          <Link href="/services">
            <Button size="lg" variant="outline">
              View All Services
            </Button>
          </Link>
        </AnimatedElement>
      </div>
    </section>
  )
}
