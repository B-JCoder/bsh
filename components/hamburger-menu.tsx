"use client"

import { cn } from "@/lib/utils"

interface HamburgerMenuProps {
  isOpen: boolean
  onClick: () => void
  className?: string
}

export function HamburgerMenu({ isOpen, onClick, className }: HamburgerMenuProps) {
  return (
    <button
      className={cn("relative w-8 h-8 flex flex-col justify-center items-center focus:outline-none", className)}
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label="Toggle menu"
    >
      <span
        className={cn(
          "block h-0.5 w-6 bg-current rounded-sm transition-all duration-300 ease-out",
          isOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1",
        )}
      />
      <span
        className={cn(
          "block h-0.5 w-6 bg-current rounded-sm transition-all duration-300 ease-out",
          isOpen ? "opacity-0" : "opacity-100",
        )}
      />
      <span
        className={cn(
          "block h-0.5 w-6 bg-current rounded-sm transition-all duration-300 ease-out",
          isOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1",
        )}
      />
    </button>
  )
}
