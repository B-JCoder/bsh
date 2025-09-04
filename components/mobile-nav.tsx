"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronDown } from "lucide-react"

interface MobileNavProps {
  onClose: () => void
}

export function MobileNav({ onClose }: MobileNavProps) {
  const pathname = usePathname()
  const [openCategory, setOpenCategory] = useState<string | null>(null)

  const toggleCategory = (category: string) => {
    setOpenCategory(openCategory === category ? null : category)
  }

  const mainLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ]

  const shopCategories = [
    {
      label: "Shop",
      items: [
        { href: "/shop", label: "All Products" },
        { href: "/shop/hardware", label: "Hardware" },
        { href: "/shop/software", label: "Software" },
      ],
    },
    {
      label: "Digital Products",
      items: [
        { href: "/shop/digital-products/plugins", label: "Plugins" },
        { href: "/shop/digital-products/ebooks", label: "E-books" },
        { href: "/shop/digital-products/themes", label: "Themes" },
        { href: "/shop/digital-products/online-tools", label: "Online Tools" },
      ],
    },
  ]

  return (
    <div className="flex flex-col h-full pt-6 pb-20">
      <div className="px-6 mb-6">
        <h2 className="text-lg font-bold">Menu</h2>
      </div>
      <nav className="flex-1">
        <ul className="space-y-2 px-2">
          {mainLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className={cn(
                  "flex items-center py-3 px-4 rounded-md transition-colors",
                  pathname === link.href ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* Shop Categories */}
          {shopCategories.map((category) => (
            <li key={category.label}>
              <button
                onClick={() => toggleCategory(category.label)}
                className={cn(
                  "flex items-center justify-between w-full py-3 px-4 rounded-md transition-colors",
                  openCategory === category.label ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted",
                )}
              >
                <span>{category.label}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    openCategory === category.label && "transform rotate-180",
                  )}
                />
              </button>
              {openCategory === category.label && (
                <ul className="pl-4 mt-1 space-y-1">
                  {category.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center py-2 px-4 rounded-md transition-colors text-sm",
                          pathname === item.href
                            ? "text-primary font-medium"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
