import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Code, Lightbulb, LineChart, Rocket } from "lucide-react"

export const metadata = {
  title: "Our Services - Digital Agency",
  description: "Explore our comprehensive range of digital services designed to help your business grow",
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Our Services
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Comprehensive Digital Solutions</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We offer a wide range of digital services to help your business thrive in the digital landscape
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="w-full py-12 md:py-24 lg:py-32" id="services-overview">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="web-development" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="web-development">Web Dev</TabsTrigger>
                <TabsTrigger value="ui-ux-design">UI/UX Design</TabsTrigger>
                <TabsTrigger value="digital-marketing">Marketing</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="web-development" className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                      <Code className="mr-1 h-4 w-4" />
                      Web Development
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl" id="web-development">
                      Custom Web Solutions
                    </h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
                      We build responsive, scalable, and secure websites and web applications tailored to your specific
                      needs. Our team specializes in modern frameworks like React, Next.js, and Vue.js to deliver
                      high-performance digital experiences.
                    </p>
                  </div>
                  <ul className="grid gap-2">
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Custom Website Development - Starting at $2,999</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>E-commerce Solutions - Starting at $3,999</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Web Application Development - Starting at $5,999</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Content Management Systems - Starting at $1,999</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>API Development & Integration - Starting at $2,499</span>
                    </li>
                  </ul>
                  <div className="pt-4">
                    <Link href="/contact">
                      <Button>Get a Free Consultation</Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="Web Development"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="ui-ux-design" className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                      <Lightbulb className="mr-1 h-4 w-4" />
                      UI/UX Design
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl" id="ui-ux-design">
                      User-Centered Design
                    </h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
                      We create intuitive, engaging, and visually appealing user interfaces that enhance user experience
                      and drive conversions.
                    </p>
                  </div>
                  <ul className="grid gap-2">
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>User Interface Design</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>User Experience Design</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Wireframing & Prototyping</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Responsive Design</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>User Testing & Research</span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="UI/UX Design"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="digital-marketing" className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground">
                      <LineChart className="mr-1 h-4 w-4" />
                      Digital Marketing
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl" id="digital-marketing">
                      Result-Driven Marketing
                    </h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
                      We develop and implement comprehensive digital marketing strategies to increase your online
                      visibility and drive growth. Our data-driven approach ensures maximum ROI for your marketing
                      budget.
                    </p>
                  </div>
                  <ul className="grid gap-2">
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Search Engine Optimization (SEO) - Starting at $999/month</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Pay-Per-Click Advertising (PPC) - Starting at $799/month + Ad Spend</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Social Media Marketing - Starting at $899/month</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Content Marketing - Starting at $1,299/month</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-1">
                        <Rocket className="h-4 w-4 text-primary" />
                      </div>
                      <span>Email Marketing - Starting at $599/month</span>
                    </li>
                  </ul>
                  <div className="pt-4">
                    <Link href="/contact">
                      <Button>Request a Marketing Audit</Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative w-full h-[400px]">
                    <Image
                      src="/images/ai-reels-bundle.png"
                      alt="Digital Marketing"
                      fill
                      className="rounded-lg object-contain"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Additional Services */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                More Services
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Specialized Solutions</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Additional specialized services to meet your specific business needs
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="backdrop-blur-sm bg-background/60">
              <CardHeader>
                <CardTitle>Mobile App Development</CardTitle>
                <CardDescription>Native and cross-platform mobile applications for iOS and Android</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2">
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>iOS & Android Development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Cross-Platform Solutions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>App Store Optimization</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
            <Card className="backdrop-blur-sm bg-background/60">
              <CardHeader>
                <CardTitle>E-commerce Solutions</CardTitle>
                <CardDescription>Complete online store solutions to sell products and services</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2">
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Custom E-commerce Development</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Payment Gateway Integration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Inventory Management</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
            <Card className="backdrop-blur-sm bg-background/60">
              <CardHeader>
                <CardTitle>Cloud Solutions</CardTitle>
                <CardDescription>Scalable cloud infrastructure and services for your business</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2">
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Cloud Migration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Cloud Infrastructure Setup</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/10 p-1">
                      <Rocket className="h-4 w-4 text-primary" />
                    </div>
                    <span>Managed Cloud Services</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Our Process
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">How We Work</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our proven methodology ensures successful project delivery
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold">Discovery</h3>
              <p className="text-center text-sm text-muted-foreground">
                We understand your business goals, target audience, and project requirements.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold">Planning</h3>
              <p className="text-center text-sm text-muted-foreground">
                We create a detailed project plan with timelines, milestones, and deliverables.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold">Execution</h3>
              <p className="text-center text-sm text-muted-foreground">
                We develop and implement the solution according to the project plan.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 border rounded-lg p-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="text-xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-bold">Support</h3>
              <p className="text-center text-sm text-muted-foreground">
                We provide ongoing support and maintenance to ensure long-term success.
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
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Contact us today to discuss your project and how we can help you achieve your goals.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/contact">
                <Button size="lg">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/shop">
                <Button size="lg" variant="outline">
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
