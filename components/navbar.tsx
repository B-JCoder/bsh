"use client"

import React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils"
import { ShoppingCart, Menu } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { Badge } from "@/components/ui/badge"
import { NavDropdown } from "@/components/nav-dropdown"
import { MobileNav } from "@/components/mobile-nav"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { totalItems } = useCart()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const shopItems = [
    { label: "Hardware", href: "/shop/hardware" },
    { label: "Software", href: "/shop/software" },
    {
      label: "Digital Products",
      href: "/shop/digital-products",
      items: [
        { label: "Plugins", href: "/shop/digital-products/plugins" },
        { label: "E-books", href: "/shop/digital-products/ebooks" },
        { label: "Themes", href: "/shop/digital-products/themes" },
        { label: "Online Tools", href: "/shop/digital-products/online-tools" },
      ],
    },
  ]

  const simpleRoutes = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm transition-all duration-300",
        scrolled ? "shadow-md border-primary/10" : "shadow-none",
      )}
    >
      <div className="container flex h-16 items-center justify-center">
        <div className="flex items-center justify-between w-full max-w-6xl">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[350px] pr-0">
                <MobileNav onClose={() => setIsOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo - Updated to use transparent logo */}
          <Link href="/" className="flex items-center mr-4">
            <div className="relative h-10 w-10">
              <Image
                src="/bsh-logo.png"
                alt="BSH Solutions"
                fill
                className="object-contain"
                style={{ objectFit: "contain" }}
                priority
              />
            </div>
            <span className="font-bold text-xl ml-2 hidden sm:inline-block">Solutions</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 mx-auto">
            {simpleRoutes.map((route) =>
              route.href === "/services" ? (
                <React.Fragment key={route.href}>
                  <Link
                    href={route.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary relative animated-underline",
                      pathname === route.href ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {route.label}
                  </Link>
                  <NavDropdown
                    label="Shop"
                    items={shopItems}
                    className={cn(
                      pathname.includes("/shop") ||
                        pathname.includes("/hardware") ||
                        pathname.includes("/software") ||
                        pathname.includes("/categories")
                        ? "text-primary"
                        : "text-muted-foreground",
                    )}
                  />
                </React.Fragment>
              ) : (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary relative animated-underline",
                    pathname === route.href ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {route.label}
                </Link>
              ),
            )}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-2">
            <Link href="/cart">
              <div className="relative inline-flex">
                <Button variant="ghost" size="icon">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="sr-only">Shopping Cart</span>
                </Button>
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {totalItems}
                  </Badge>
                )}
              </div>
            </Link>
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
