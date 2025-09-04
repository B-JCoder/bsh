"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useComparison } from "@/contexts/comparison-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { BarChart2, X } from "lucide-react"

export function ComparisonDrawer() {
  const { products, removeProduct, clearProducts } = useComparison()
  const [isOpen, setIsOpen] = useState(false)

  if (products.length === 0) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button className="relative">
            <BarChart2 className="mr-2 h-4 w-4" />
            Compare Products
            <Badge className="ml-2 bg-secondary text-secondary-foreground">{products.length}</Badge>
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[400px] sm:h-[500px]">
          <SheetHeader>
            <SheetTitle className="flex justify-between items-center">
              <span>Products Comparison ({products.length})</span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => clearProducts()}>
                  Clear All
                </Button>
                <Link href="/comparison">
                  <Button size="sm" onClick={() => setIsOpen(false)}>
                    Compare Now
                  </Button>
                </Link>
              </div>
            </SheetTitle>
          </SheetHeader>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 overflow-x-auto">
            {products.map((product) => (
              <div key={product.id} className="relative border rounded-md p-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => removeProduct(product.id)}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove</span>
                </Button>
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-24 w-24 mb-2">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-medium text-sm line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
