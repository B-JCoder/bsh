import type React from "react"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/contexts/cart-context"
import { ComparisonProvider } from "@/contexts/comparison-context"
import { Toaster } from "@/components/ui/toaster"
import Navbar from "@/components/navbar"
import { ErrorBoundary } from "@/components/error-boundary"
import "./globals.css"
import type { Metadata } from "next"

const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Optimize font loading
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "BSH Solutions - Digital Agency",
  description: "Professional digital solutions for your business",
  keywords: ["digital agency", "web development", "software", "hardware", "digital products"],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <CartProvider>
            <ComparisonProvider>
              <ErrorBoundary>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Toaster />
              </ErrorBoundary>
            </ComparisonProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
