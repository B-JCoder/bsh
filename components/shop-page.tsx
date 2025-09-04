"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedElement } from "@/components/animated-element"
import { AddToCartButton } from "@/components/add-to-cart-button"
import type { Category } from "@/data/categories"
import type { Product } from "@/data/products"

interface ShopPageProps {
  categories: Category[]
  featuredProducts: Product[]
}

export function ShopPage({ categories, featuredProducts }: ShopPageProps) {
  return (
    <div className="container max-w-7xl py-12">
      <AnimatedElement animation="fade-up" className="mb-12">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge className="inline-block" variant="secondary">
              Our Products
            </Badge>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Shop Our Collection</h1>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Browse our collection of digital products, software, and hardware solutions
            </p>
          </div>
        </div>
      </AnimatedElement>

      <AnimatedElement animation="fade-up" delay={0.1} className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Product Categories</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/shop/${category.slug}`}>
              <Card className="h-full overflow-hidden hover:shadow-md transition-all">
                <div className="aspect-[16/9] relative">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="group w-full justify-between">
                    Browse {category.name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </AnimatedElement>

      <AnimatedElement animation="fade-up" delay={0.2}>
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="h-full overflow-hidden flex flex-col">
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
              </CardFooter>
            </Card>
          ))}
        </div>
      </AnimatedElement>
    </div>
  )
}
