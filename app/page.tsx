import { ArrowDown } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"
import type { Metadata } from "next"
import { HeroSection } from "@/components/hero-section"
import { FeaturedServices } from "@/components/featured-services"
import { ProductShowcase } from "@/components/product-showcase"
import { TestimonialSlider } from "@/components/testimonial-slider"
import { StatCounter } from "@/components/stat-counter"
import { CtaSection } from "@/components/cta-section"
import { BlogPreview } from "@/components/blog-preview"
import { NewsletterSubscription } from "@/components/newsletter-subscription"

export const metadata: Metadata = {
  title: "BSH Solutions - Digital Agency",
  description: "Professional digital solutions for your business",
}

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      {/* Modern Hero Section */}
      <HeroSection />

      {/* Scroll Indicator */}
      <div className="flex justify-center pb-8">
        <AnimatedElement type="fade-in" delay={1.5} className="animate-bounce">
          <ArrowDown className="h-6 w-6 text-primary" />
        </AnimatedElement>
      </div>

      {/* Stats Counter Section */}
      <StatCounter />

      {/* Featured Services Section */}
      <FeaturedServices />

      {/* Product Showcase */}
      <ProductShowcase />

      {/* Testimonial Slider */}
      <TestimonialSlider />

      {/* Blog Preview Section */}
      <BlogPreview />

      {/* Newsletter Subscription */}
      <NewsletterSubscription />

      {/* CTA Section */}
      <CtaSection />
    </main>
  )
}
