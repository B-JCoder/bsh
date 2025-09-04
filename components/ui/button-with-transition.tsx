import * as React from "react"
import { cn } from "@/lib/utils"
import { Button as ShadcnButton } from "@/components/ui/button"

export const Button = React.forwardRef<
  React.ElementRef<typeof ShadcnButton>,
  React.ComponentPropsWithoutRef<typeof ShadcnButton>
>(({ className, ...props }, ref) => (
  <ShadcnButton ref={ref} className={cn("button-transition", className)} {...props} />
))
Button.displayName = "ButtonWithTransition"
