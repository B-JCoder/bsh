import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Card as ShadcnCard,
  CardContent as ShadcnCardContent,
  CardDescription as ShadcnCardDescription,
  CardFooter as ShadcnCardFooter,
  CardHeader as ShadcnCardHeader,
  CardTitle as ShadcnCardTitle,
} from "@/components/ui/card"

// Card with transition
export const Card = React.forwardRef<
  React.ElementRef<typeof ShadcnCard>,
  React.ComponentPropsWithoutRef<typeof ShadcnCard>
>(({ className, ...props }, ref) => <ShadcnCard ref={ref} className={cn("card-transition", className)} {...props} />)
Card.displayName = "CardWithTransition"

// Card components with transitions
export const CardHeader = React.forwardRef<
  React.ElementRef<typeof ShadcnCardHeader>,
  React.ComponentPropsWithoutRef<typeof ShadcnCardHeader>
>(({ className, ...props }, ref) => (
  <ShadcnCardHeader ref={ref} className={cn("theme-transition", className)} {...props} />
))
CardHeader.displayName = "CardHeaderWithTransition"

export const CardTitle = React.forwardRef<
  React.ElementRef<typeof ShadcnCardTitle>,
  React.ComponentPropsWithoutRef<typeof ShadcnCardTitle>
>(({ className, ...props }, ref) => (
  <ShadcnCardTitle ref={ref} className={cn("theme-transition", className)} {...props} />
))
CardTitle.displayName = "CardTitleWithTransition"

export const CardDescription = React.forwardRef<
  React.ElementRef<typeof ShadcnCardDescription>,
  React.ComponentPropsWithoutRef<typeof ShadcnCardDescription>
>(({ className, ...props }, ref) => (
  <ShadcnCardDescription ref={ref} className={cn("theme-transition", className)} {...props} />
))
CardDescription.displayName = "CardDescriptionWithTransition"

export const CardContent = React.forwardRef<
  React.ElementRef<typeof ShadcnCardContent>,
  React.ComponentPropsWithoutRef<typeof ShadcnCardContent>
>(({ className, ...props }, ref) => (
  <ShadcnCardContent ref={ref} className={cn("theme-transition", className)} {...props} />
))
CardContent.displayName = "CardContentWithTransition"

export const CardFooter = React.forwardRef<
  React.ElementRef<typeof ShadcnCardFooter>,
  React.ComponentPropsWithoutRef<typeof ShadcnCardFooter>
>(({ className, ...props }, ref) => (
  <ShadcnCardFooter ref={ref} className={cn("theme-transition", className)} {...props} />
))
CardFooter.displayName = "CardFooterWithTransition"
