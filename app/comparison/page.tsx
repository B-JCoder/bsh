"use client"

import { useComparison } from "@/contexts/comparison-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart2, ChevronLeft, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function ComparisonPage() {
  const { products, removeProduct, clearProducts } = useComparison()
  const router = useRouter()
  const [highlightDifferences, setHighlightDifferences] = useState(true)

  // Get all unique specification keys from all products
  const allSpecKeys = Array.from(
    new Set(products.flatMap((product) => (product.specifications ? Object.keys(product.specifications) : []))),
  ).sort()

  // Get all unique attribute keys from all products
  const allAttributeKeys = Array.from(
    new Set(products.flatMap((product) => (product.attributes ? Object.keys(product.attributes) : []))),
  ).sort()

  // Check if a value is different among products
  const isDifferent = (key: string, accessor: (product: any, key: string) => any) => {
    if (products.length <= 1) return false

    const values = products.map((product) => accessor(product, key)).filter((value) => value !== undefined)
    if (values.length <= 1) return false

    return new Set(values).size > 1
  }

  // Accessor functions
  const getSpecValue = (product: any, key: string) => product.specifications?.[key]
  const getAttributeValue = (product: any, key: string) => product.attributes?.[key]

  if (products.length === 0) {
    return (
      <div className="container max-w-6xl py-12 md:py-24">
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <div className="rounded-full bg-muted p-6">
            <BarChart2 className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">No Products to Compare</h1>
            <p className="text-muted-foreground">You haven&apos;t added any products to your comparison list yet.</p>
          </div>
          <Link href="/shop">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-7xl py-12 md:py-24">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <Button variant="ghost" onClick={() => router.back()} className="mr-4">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Product Comparison</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="highlight-differences"
              checked={highlightDifferences}
              onChange={(e) => setHighlightDifferences(e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="highlight-differences" className="text-sm">
              Highlight Differences
            </label>
          </div>
          <Button variant="outline" onClick={() => clearProducts()}>
            Clear All
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="w-1/4 min-w-[200px] p-4 text-left">Product</th>
              {products.map((product) => (
                <th key={product.id} className="w-1/4 min-w-[200px] p-4 text-center">
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background"
                      onClick={() => removeProduct(product.id)}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Remove</span>
                    </Button>
                    <div className="flex flex-col items-center">
                      <div className="relative h-32 w-32 mb-2">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <h3 className="font-medium">{product.name}</h3>
                      <div className="mt-1">
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through mr-2">
                            ${product.originalPrice}
                          </span>
                        )}
                        <span className="font-bold">${product.price}</span>
                      </div>
                      <Badge variant="outline" className="mt-2 capitalize">
                        {product.category}
                      </Badge>
                      <Link href={`/shop/${product.slug}`} className="mt-4 block w-full">
                        <Button variant="outline" size="sm" className="w-full">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Basic Information */}
            <tr>
              <td colSpan={products.length + 1} className="bg-muted/50 p-4">
                <h3 className="font-semibold">Basic Information</h3>
              </td>
            </tr>
            <tr>
              <td className="border p-4">Category</td>
              {products.map((product) => (
                <td
                  key={product.id}
                  className={`border p-4 text-center ${
                    highlightDifferences && isDifferent("category", (p) => p.category) ? "bg-yellow-50" : ""
                  }`}
                >
                  <span className="capitalize">{product.category}</span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="border p-4">Price</td>
              {products.map((product) => (
                <td
                  key={product.id}
                  className={`border p-4 text-center ${
                    highlightDifferences && isDifferent("price", (p) => p.price) ? "bg-yellow-50" : ""
                  }`}
                >
                  <div>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through block">${product.originalPrice}</span>
                    )}
                    <span className="font-bold">${product.price}</span>
                  </div>
                </td>
              ))}
            </tr>

            {/* Specifications */}
            {allSpecKeys.length > 0 && (
              <>
                <tr>
                  <td colSpan={products.length + 1} className="bg-muted/50 p-4">
                    <h3 className="font-semibold">Specifications</h3>
                  </td>
                </tr>
                {allSpecKeys.map((key) => (
                  <tr key={key}>
                    <td className="border p-4">{key}</td>
                    {products.map((product) => (
                      <td
                        key={product.id}
                        className={`border p-4 text-center ${
                          highlightDifferences && isDifferent(key, getSpecValue) ? "bg-yellow-50" : ""
                        }`}
                      >
                        {product.specifications?.[key] || "-"}
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            )}

            {/* Attributes */}
            {allAttributeKeys.length > 0 && (
              <>
                <tr>
                  <td colSpan={products.length + 1} className="bg-muted/50 p-4">
                    <h3 className="font-semibold">Attributes</h3>
                  </td>
                </tr>
                {allAttributeKeys.map((key) => (
                  <tr key={key}>
                    <td className="border p-4">{key}</td>
                    {products.map((product) => (
                      <td
                        key={product.id}
                        className={`border p-4 text-center ${
                          highlightDifferences && isDifferent(key, getAttributeValue) ? "bg-yellow-50" : ""
                        }`}
                      >
                        {product.attributes?.[key] || "-"}
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
