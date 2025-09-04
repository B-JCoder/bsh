"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { toast } from "@/components/ui/use-toast"
import { MapPin, Mail, Phone, Send } from "lucide-react"

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      })
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Contact Us
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get In Touch</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We'd love to hear from you. Contact us for any inquiries or to discuss your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Contact Information</h2>
                <p className="text-muted-foreground">
                  Feel free to reach out to us through any of the following channels:
                </p>
              </div>
              <div className="grid gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <MapPin className="h-6 w-6 text-primary" />
                    <CardTitle>Our Location</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      123 Digital Avenue, Tech Park
                      <br />
                      Silicon Valley, CA 94043
                      <br />
                      United States
                    </CardDescription>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Mail className="h-6 w-6 text-primary" />
                    <CardTitle>Email Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      <Link href="mailto:info@digitalagency.com" className="hover:underline">
                        info@digitalagency.com
                      </Link>
                      <br />
                      <Link href="mailto:support@digitalagency.com" className="hover:underline">
                        support@digitalagency.com
                      </Link>
                    </CardDescription>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Phone className="h-6 w-6 text-primary" />
                    <CardTitle>Call Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      <Link href="tel:+1234567890" className="hover:underline">
                        +1 (234) 567-890
                      </Link>
                      <br />
                      <Link href="tel:+1987654321" className="hover:underline">
                        +1 (987) 654-321
                      </Link>
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="flex flex-col space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Send Us a Message</h2>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="+1 (234) 567-890"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="Project Inquiry"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project or inquiry..."
                    required
                    className="min-h-[150px]"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Find Us</h2>
              <p className="max-w-[600px] text-muted-foreground">Visit our office or find us on the map</p>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border">
            <div className="h-[400px] w-full bg-muted">
              {/* Replace with actual map component or embed */}
              <div className="flex h-full items-center justify-center">
                <p className="text-muted-foreground">Google Maps Embed Would Go Here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                FAQs
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Frequently Asked Questions</h2>
              <p className="max-w-[600px] text-muted-foreground">Find answers to common questions about our services</p>
            </div>
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4">
            <Card>
              <CardHeader>
                <CardTitle>What services do you offer?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  We offer a wide range of digital services including web development, UI/UX design, digital marketing,
                  mobile app development, e-commerce solutions, and more. Check out our Services page for more details.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>How long does a typical project take?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Project timelines vary depending on the scope and complexity. A simple website might take 2-4 weeks,
                  while a complex web application could take 3-6 months. We'll provide you with a detailed timeline
                  during the project planning phase.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>What is your pricing structure?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Our pricing is based on the specific requirements of each project. We offer both fixed-price and
                  time-and-materials pricing models. Contact us for a custom quote based on your project needs.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Do you offer maintenance and support?</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Yes, we offer ongoing maintenance and support services to ensure your digital products continue to
                  perform optimally. We have various support packages available to suit different needs and budgets.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
