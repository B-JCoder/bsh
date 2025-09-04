"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavDropdownItem {
  label: string
  href: string
  items?: NavDropdownItem[]
}

interface NavDropdownProps {
  label: string
  items: NavDropdownItem[]
  className?: string
}

export function NavDropdown({ label, items, className }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      <button
        className={cn(
          "flex items-center text-sm font-medium transition-colors hover:text-primary relative animated-underline",
          className,
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200" />
      </button>
      {isOpen && (
        <div className="absolute left-0 mt-2 w-48 rounded-md bg-background shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="py-1" role="menu" aria-orientation="vertical">
            {items.map((item) => (
              <div key={item.href}>
                {item.items ? (
                  <div className="relative group">
                    <Link
                      href={item.href}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                        pathname.includes(item.href) ? "text-primary" : "text-foreground",
                      )}
                      role="menuitem"
                    >
                      <div className="flex items-center justify-between">
                        <span>{item.label}</span>
                        <ChevronDown className="h-4 w-4 -rotate-90" />
                      </div>
                    </Link>
                    <div className="absolute left-full top-0 hidden w-48 rounded-md bg-background shadow-lg ring-1 ring-black ring-opacity-5 group-hover:block">
                      <div className="py-1">
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={cn(
                              "block px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                              pathname.includes(subItem.href) ? "text-primary" : "text-foreground",
                            )}
                            role="menuitem"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "block px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                      pathname.includes(item.href) ? "text-primary" : "text-foreground",
                    )}
                    role="menuitem"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
