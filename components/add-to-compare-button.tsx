"use client"

import { Button } from "@/components/ui/button"
import { BarChart2 } from "lucide-react"
import { useComparison } from "@/contexts/comparison-context"
import { useState } from "react"
import { toast } from "@/components/ui/use-toast"

interface AddToCompareButtonProps {
  product: {
    id: number
    name: string
    price: number
    originalPrice?: number
    image: string
    category: string
    slug: string
    attributes?: Record<string, string>
    specifications?: Record<string, string>
  }
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
}

export function AddToCompareButton({
  product,
  variant = "default",
  size = "default",
  className = "",
}: AddToCompareButtonProps) {
  const { addProduct, removeProduct, isInComparison, isComparisonFull, maxProducts } = useComparison()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleToggleComparison = () => {
    setIsProcessing(true)

    // Simulate a small delay for better UX
    setTimeout(() => {
      if (isInComparison(product.id)) {
        removeProduct(product.id)
        toast({
          title: "Removed from comparison",
          description: `${product.name} has been removed from your comparison list.`,
        })
      } else {
        if (isComparisonFull) {
          toast({
            title: "Comparison list is full",
            description: `You can compare up to ${maxProducts} products at a time. Please remove a product before adding a new one.`,
            variant: "destructive",
          })
        } else {
          addProduct(product)
          toast({
            title: "Added to comparison",
            description: `${product.name} has been added to your comparison list.`,
          })
        }
      }
      setIsProcessing(false)
    }, 300)
  }

  const inComparison = isInComparison(product.id)

  return (
    <Button
      onClick={handleToggleComparison}
      disabled={isProcessing || (!inComparison && isComparisonFull)}
      variant={inComparison ? "secondary" : variant}
      size={size}
      className={className}
    >
      <BarChart2 className="mr-2 h-4 w-4" />
      {isProcessing
        ? "Processing..."
        : inComparison
          ? "Remove from Compare"
          : isComparisonFull
            ? "Comparison Full"
            : "Add to Compare"}
    </Button>
  )
}
