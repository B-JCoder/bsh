"use client"

import { cn } from "@/lib/utils"

interface HamburgerMenuProps {
  isOpen?: boolean
  onToggle?: () => void
  controlled?: boolean
  className?: string
  size?: number
}

export function HamburgerMenu({
  isOpen = false,
  onToggle,
  controlled = false,
  className,
  size = 24,
}: HamburgerMenuProps) {
  const handleClick = () => {
    if (onToggle) {
      onToggle()
    }
  }

  const lineClasses = "h-0.5 bg-current transition-all duration-300 ease-in-out"

  return (
    <button
      type="button"
      className={cn("flex flex-col justify-center items-center", className)}
      onClick={handleClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      style={{ width: size, height: size }}
    >
      <span
        className={cn(lineClasses, "w-full", isOpen ? "rotate-45 translate-y-1.5" : "")}
        style={{ marginBottom: "5px" }}
      />
      <span className={cn(lineClasses, "w-full", isOpen ? "opacity-0" : "opacity-100")} />
      <span
        className={cn(lineClasses, "w-full", isOpen ? "-rotate-45 -translate-y-1.5" : "")}
        style={{ marginTop: "5px" }}
      />
    </button>
  )
}
