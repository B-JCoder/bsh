import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle } from "lucide-react"

export const metadata = {
  title: "About Us - Digital Agency",
  description: "Learn more about our digital agency and our mission to transform digital experiences",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <Badge className="inline-block" variant="secondary">
                  About Us
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  We Create Digital Experiences That Matter
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Founded in 2015, we've been at the forefront of digital innovation, helping businesses transform their online presence.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="About Us"
                width={600}
                height={400}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex items-center justify-center order-2 lg:order-1">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Our Mission"
                width={600}
                height={400}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4 order-1 lg:order-2">
              <div className="space-y-2">
                <Badge className="inline-block" variant="secondary">
                  Our Mission
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Empowering Businesses Through Technology
                </h2>
                <p className="text-muted-foreground md:text-lg">
                  Our mission is to empower businesses of all sizes with cutting-edge digital solutions that drive growth, enhance customer engagement, and create meaningful digital experiences. We believe that technology should be accessible to everyone, and we're committed to helping our clients navigate the digital landscape with confidence.
              </p>
              <ul className="grid gap-2 md:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Innovation-driven approach</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Client-focused solutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Sustainable growth</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Ethical practices</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Our Team
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Meet Our Experts</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                A diverse team of passionate professionals dedicated to delivering excellence
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="overflow-hidden rounded-full">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team Member"
                  width={200}
                  height={200}
                  className="aspect-square object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold">Alex Johnson</h3>
                <p className="text-sm text-muted-foreground">CEO & Founder</p>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="overflow-hidden rounded-full">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team Member"
                  width={200}
                  height={200}
                  className="aspect-square object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold">Sarah Williams</h3>
                <p className="text-sm text-muted-foreground">Creative Director</p>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="overflow-hidden rounded-full">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team Member"
                  width={200}
                  height={200}
                  className="aspect-square object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold">Michael Chen</h3>
                <p className="text-sm text-muted-foreground">Lead Developer</p>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="overflow-hidden rounded-full">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team Member"
                  width={200}
                  height={200}
                  className="aspect-square object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold">Emily Rodriguez</h3>
                <p className="text-sm text-muted-foreground">Marketing Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Our Values
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What Drives Us</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The core principles that guide our work and relationships
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center space-y-4 rounded-lg border p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Excellence</h3>
              <p className="text-center text-muted-foreground">
                We strive for excellence in everything we do, from the smallest details to the biggest projects.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4 rounded-lg border p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Innovation</h3>
              <p className="text-center text-muted-foreground">
                We embrace change and constantly seek new ways to solve problems and create value.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4 rounded-lg border p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Integrity</h3>
              <p className="text-center text-muted-foreground">
                We conduct our business with honesty, transparency, and respect for all stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Work With Us?</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Let's discuss how we can help you achieve your digital goals.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/contact">
                <Button size="lg">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
