"use client"

import React from "react"
import { useState, useRef } from "react"
import { AnimatedElement } from "@/components/animated-element"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { AnimatedButton } from "@/components/ui/animated-button"
import { Mail, CheckCircle, AlertCircle, Users, Star, Quote, Shield } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { subscribeToNewsletter } from "@/app/actions/newsletter"

// Testimonial data
const testimonials = [
  {
    quote: "The weekly insights have been invaluable for our marketing strategy.",
    author: "Sarah J.",
    role: "Marketing Director",
  },
  {
    quote: "I've implemented several tips from the newsletter with great results.",
    author: "Michael T.",
    role: "E-commerce Owner",
  },
  {
    quote: "Always relevant content that keeps me ahead of industry trends.",
    author: "Alex W.",
    role: "Digital Strategist",
  },
]

export function NewsletterSubscription() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [subscriptionState, setSubscriptionState] = useState<"idle" | "success" | "error">("idle")
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [consentChecked, setConsentChecked] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  // Rotate testimonials every 5 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  async function handleSubmit(formData: FormData) {
    // Client-side validation
    const emailValue = formData.get("email") as string
    const gdprConsent = formData.get("gdprConsent") === "on"

    if (!emailValue || !emailValue.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return
    }

    if (!gdprConsent) {
      toast({
        title: "Consent required",
        description: "Please accept the privacy policy and consent to data processing.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Call the server action
      const result = await subscribeToNewsletter(formData)

      if (result.success) {
        setSubscriptionState("success")
        toast({
          title: "Subscription successful!",
          description: result.message,
        })
        setEmail("")
        setConsentChecked(false)
        formRef.current?.reset()
      } else {
        setSubscriptionState("error")
        toast({
          title: "Subscription failed",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      setSubscriptionState("error")
      toast({
        title: "Subscription failed",
        description: "There was an error subscribing to the newsletter. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
      // Reset state after 5 seconds
      setTimeout(() => setSubscriptionState("idle"), 5000)
    }
  }

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-primary/10 rounded-full filter blur-3xl opacity-70" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-secondary/10 rounded-full filter blur-3xl opacity-70" />

      <div className="container px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedElement type="fade-in" className="text-center mb-8">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4">Stay Updated with Our Newsletter</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Subscribe to receive the latest news, industry insights, and exclusive offers directly to your inbox.
            </p>
          </AnimatedElement>

          {/* Subscriber count */}
          <AnimatedElement type="fade-in" delay={0.1} className="flex justify-center mb-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
              <Users className="h-4 w-4 mr-2" />
              <span>Joined by 12,500+ industry professionals</span>
            </div>
          </AnimatedElement>

          <div className="grid md:grid-cols-5 gap-6 items-start">
            {/* Testimonials - Left side on desktop, top on mobile */}
            <AnimatedElement type="fade-in" delay={0.15} className="md:col-span-2 order-2 md:order-1">
              <div className="bg-card border rounded-xl p-6 shadow-sm h-full">
                <div className="flex items-center mb-4">
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <Star className="h-5 w-5 text-yellow-500 mr-1" />
                  <Star className="h-5 w-5 text-yellow-500" />
                </div>

                <div className="relative h-32">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className={`absolute top-0 left-0 w-full transition-opacity duration-500 ${
                        index === activeTestimonial ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="flex mb-3">
                        <Quote className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-1" />
                        <p className="italic text-sm">{testimonial.quote}</p>
                      </div>
                      <div className="mt-3">
                        <p className="font-medium text-sm">{testimonial.author}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center mt-4">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`h-2 w-2 rounded-full mx-1 ${
                        index === activeTestimonial ? "bg-primary" : "bg-primary/30"
                      }`}
                      onClick={() => setActiveTestimonial(index)}
                      aria-label={`View testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </AnimatedElement>

            {/* Subscription form - Right side on desktop, bottom on mobile */}
            <AnimatedElement type="fade-in" delay={0.2} className="md:col-span-3 order-1 md:order-2">
              <div className="bg-card border rounded-xl p-6 shadow-sm">
                <form ref={formRef} action={handleSubmit} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12"
                        disabled={isSubmitting || subscriptionState === "success"}
                        required
                      />
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                    <AnimatedButton
                      type="submit"
                      className="h-12 px-6"
                      disabled={isSubmitting || subscriptionState === "success" || !consentChecked}
                      hoverEffect="glow"
                      clickEffect="shrink"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Subscribing...
                        </span>
                      ) : (
                        "Subscribe"
                      )}
                    </AnimatedButton>
                  </div>

                  {/* GDPR Consent Checkbox */}
                  <div className="flex items-start space-x-2 mt-4">
                    <Checkbox
                      id="gdprConsent"
                      name="gdprConsent"
                      checked={consentChecked}
                      onCheckedChange={(checked) => setConsentChecked(checked === true)}
                      disabled={isSubmitting || subscriptionState === "success"}
                      className="mt-1"
                      required
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor="gdprConsent"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I consent to data processing
                      </label>
                      <p className="text-xs text-muted-foreground">
                        I agree to receive marketing emails and consent to the processing of my personal data in
                        accordance with the{" "}
                        <a href="/privacy-policy" className="underline hover:text-primary">
                          Privacy Policy
                        </a>
                        . You can unsubscribe at any time.
                      </p>
                    </div>
                  </div>

                  {/* GDPR Info Badge */}
                  <div className="flex items-center mt-2 text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                    <Shield className="h-3.5 w-3.5 mr-1.5 text-primary" />
                    <span>GDPR Compliant: Your data is securely stored and never shared with third parties.</span>
                  </div>

                  {subscriptionState === "success" && (
                    <div className="flex items-center text-green-500 text-sm mt-2 animate-fade-in">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      <span>Thank you for subscribing! We've sent a confirmation email.</span>
                    </div>
                  )}

                  {subscriptionState === "error" && (
                    <div className="flex items-center text-red-500 text-sm mt-2 animate-fade-in">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      <span>There was an error. Please try again later.</span>
                    </div>
                  )}
                </form>
              </div>
            </AnimatedElement>
          </div>

          <AnimatedElement type="fade-in" delay={0.3} className="mt-8 flex flex-wrap justify-center gap-6">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div className="text-sm">
                <p className="font-medium">Weekly Updates</p>
                <p className="text-muted-foreground">Stay informed with our weekly digest</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div className="text-sm">
                <p className="font-medium">Unsubscribe Anytime</p>
                <p className="text-muted-foreground">No commitment, cancel whenever you want</p>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </section>
  )
}
