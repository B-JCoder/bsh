"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Filter, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Breadcrumb } from "@/components/breadcrumb"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToCompareButton } from "@/components/add-to-compare-button"
import { AnimatedElement } from "@/components/animated-element"
import type { Product } from "@/data/products"
import type { Category } from "@/data/categories"

type SortOption = "featured" | "price-low" | "price-high" | "newest" | "name-asc" | "name-desc"

interface CategoryPageProps {
  products: Product[]
  category: Category
  subcategories?: Category[]
  breadcrumbs: { name: string; href: string }[]
}

export function CategoryPage({ products, category, subcategories = [], breadcrumbs }: CategoryPageProps) {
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
        sorted.sort((a, b) => Number.parseInt(b.id) - Number.parseInt(a.id))
        break
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name-desc":
        sorted.sort((a, b) => b.name.localeCompare(a.name))
        break
      default:
        // Featured - sort by featured flag
        sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    setSortedProducts(sorted)
  }

  return (
    <div className="container max-w-7xl py-12">
      <Breadcrumb items={breadcrumbs} />

      <AnimatedElement animation="fade-up" className="mb-8">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
          <div className="space-y-2">
            <Badge className="inline-block" variant="secondary">
              {category.name}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{category.name}</h1>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {category.description}
            </p>
          </div>
        </div>
      </AnimatedElement>

      {subcategories.length > 0 && (
        <AnimatedElement animation="fade-up" delay={0.1} className="mb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {subcategories.map((subcategory) => (
              <Link key={subcategory.id} href={`/shop/${subcategory.slug}`}>
                <Card className="h-full transition-all hover:shadow-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">{subcategory.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{subcategory.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </AnimatedElement>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}
        </p>
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="md:hidden">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Filter Products</SheetTitle>
                <SheetDescription>Filter products by price, category, and more.</SheetDescription>
              </SheetHeader>
              <div className="py-4">
                {/* Mobile filters go here */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Price Range</h3>
                    {/* Price range filter */}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-2">Tags</h3>
                    {/* Tags filter */}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <div className="hidden md:flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="text-sm font-medium">Sort:</span>
          </div>
          <Select defaultValue={sortBy} onValueChange={handleSort}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="name-asc">Name: A to Z</SelectItem>
              <SelectItem value="name-desc">Name: Z to A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sortedProducts.map((product) => (
          <AnimatedElement key={product.id} animation="fade-up" className="h-full">
            <Card className="h-full overflow-hidden flex flex-col">
              <div className="aspect-[4/3] relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform hover:scale-105"
                />
                {product.discount && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-primary text-primary-foreground">{product.discount}</Badge>
                  </div>
                )}
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="capitalize">
                    {product.subcategory || product.category}
                  </Badge>
                  <div className="text-right">
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through mr-2">${product.originalPrice}</span>
                    )}
                    <span className="font-bold">${product.price}</span>
                  </div>
                </div>
                <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>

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
              <CardFooter className="mt-auto flex flex-col gap-2">
                <div className="flex justify-between w-full">
                  <Link href={`/shop/${product.slug}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                  <AddToCartButton product={product} size="sm" />
                </div>
                <AddToCompareButton product={product} variant="ghost" className="w-full" />
              </CardFooter>
            </Card>
          </AnimatedElement>
        ))}
      </div>

      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium mb-2">No products found</h3>
          <p className="text-muted-foreground mb-6">We couldn't find any products in this category.</p>
          <Link href="/shop">
            <Button>Browse All Products</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
