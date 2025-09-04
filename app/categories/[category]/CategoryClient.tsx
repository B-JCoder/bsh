"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Breadcrumb } from "@/components/breadcrumb"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToCompareButton } from "@/components/add-to-compare-button"
import type { Product } from "@/data/products"

type SortOption = "featured" | "price-low" | "price-high" | "newest"

interface CategoryClientProps {
  category: string
  formattedCategory: string
  products: Product[]
}

export default function CategoryClient({
  category,
  formattedCategory,
  products,
}: CategoryClientProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [sortedProducts, setSortedProducts] = useState<Product[]>(products)

  // Handle sorting
  const handleSort = (value: string) => {
    const option = value as SortOption
    setSortBy(option)

    const sorted = [...products]
    switch (option) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "newest":
        // Assuming newer products have higher IDs
        sorted.sort((a, b) => Number(b.id) - Number(a.id))
        break
      default:
        // Featured - sort by featured flag
        sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    setSortedProducts(sorted)
  }

  return (
    <div className="container max-w-6xl py-12">
      <Breadcrumb
        items={[
          { label: "Categories", href: "/categories" },
          { label: formattedCategory },
        ]}
      />

      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
        <div className="space-y-2">
          <Badge className="inline-block" variant="secondary">
            {formattedCategory}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            {formattedCategory} Products
          </h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Browse our collection of {formattedCategory.toLowerCase()} products
            and solutions
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {sortedProducts.length}{" "}
          {sortedProducts.length === 1 ? "product" : "products"}
        </p>
        <Select defaultValue={sortBy} onValueChange={handleSort}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <div className="aspect-[4/3] relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform hover:scale-105"
              />
              {product.discount && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary text-primary-foreground">
                    {product.discount}
                  </Badge>
                </div>
              )}
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="capitalize">
                  {product.category}
                </Badge>
                <div className="text-right">
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through mr-2">
                      ${product.originalPrice}
                    </span>
                  )}
                  <span className="font-bold">${product.price}</span>
                </div>
              </div>
              <CardTitle className="line-clamp-1">{product.name}</CardTitle>
              <CardDescription className="line-clamp-2">
                {product.description}
              </CardDescription>

              {/* Display tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {product.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {product.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{product.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}
            </CardHeader>
            <CardFooter className="flex flex-col gap-2">
              <div className="flex justify-between w-full">
                <Link href={`/shop/${product.slug}`}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
                <AddToCartButton product={{ ...product, id: Number(product.id) }} size="sm" />
              </div>
              <AddToCompareButton
                product={{ ...product, id: Number(product.id) }}
                variant="ghost"
                className="w-full"
              />
            </CardFooter>
          </Card>
        ))}
      </div>

      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium mb-2">No products found</h3>
          <p className="text-muted-foreground mb-6">
            We couldn't find any products in this category.
          </p>
          <Link href="/categories">
            <Button>Browse All Categories</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
