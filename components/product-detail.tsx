"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToCompareButton } from "@/components/add-to-compare-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ProductPurchaseForm } from "@/components/product-purchase-form"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Product } from "@/data/products"

interface ProductDetailProps {
  product: Product
  relatedProducts: Product[]
}

export default function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const [currentImage, setCurrentImage] = useState(0)
  const [purchaseDialogOpen, setPurchaseDialogOpen] = useState(false)
  const images = product.gallery || [product.image]

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="container px-4 md:px-6 py-6 md:py-12">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-lg border bg-background aspect-square relative">
            <Image
              src={images[currentImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {images.length > 1 && (
              <>
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-background/80"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="sr-only">Previous image</span>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-background/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                  <span className="sr-only">Next image</span>
                </Button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex items-center space-x-2 overflow-auto pb-2">
              {images.map((image, i) => (
                <button
                  key={i}
                  className={`relative h-16 w-16 rounded-lg border ${i === currentImage ? "ring-2 ring-primary" : ""}`}
                  onClick={() => setCurrentImage(i)}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="capitalize">
                {product.category}
              </Badge>
              {product.discount && <Badge className="bg-primary text-primary-foreground">{product.discount}</Badge>}
            </div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold">${product.price}</div>
              {product.originalPrice && (
                <div className="text-sm text-muted-foreground line-through">${product.originalPrice}</div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-base text-muted-foreground">{product.description}</p>

            {/* Display tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col space-y-4">
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
              <Dialog open={purchaseDialogOpen} onOpenChange={setPurchaseDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="group">
                    Buy Now
                    <svg
                      className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Purchase {product.name}</DialogTitle>
                  </DialogHeader>
                  <ProductPurchaseForm product={product} onSuccess={() => setPurchaseDialogOpen(false)} />
                </DialogContent>
              </Dialog>
              <AddToCartButton product={product} />
              <Button variant="outline">Add to Wishlist</Button>
            </div>
            <AddToCompareButton product={product} variant="outline" className="w-full sm:w-auto" />
          </div>

          {/* Product Details Tabs */}
          <Tabs defaultValue="details" className="mt-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="pt-4">
              <div className="space-y-4">
                <p>{product.longDescription || product.description}</p>
              </div>
            </TabsContent>
            <TabsContent value="specifications" className="pt-4">
              {product.specifications ? (
                <div className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 gap-2 py-2 border-b">
                      <div className="font-medium">{key}</div>
                      <div>{value}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No specifications available for this product.</p>
              )}
            </TabsContent>
            <TabsContent value="features" className="pt-4">
              {product.features && product.features.length > 0 ? (
                <ul className="space-y-2 list-disc pl-5">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No features listed for this product.</p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold">Related Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <Card key={relatedProduct.id} className="overflow-hidden">
                <div className="aspect-[4/3] relative">
                  <Image
                    src={relatedProduct.image || "/placeholder.svg"}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  {relatedProduct.discount && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-primary text-primary-foreground">{relatedProduct.discount}</Badge>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="capitalize">
                      {relatedProduct.category}
                    </Badge>
                    <div className="text-right">
                      {relatedProduct.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through mr-2">
                          ${relatedProduct.originalPrice}
                        </span>
                      )}
                      <span className="font-bold">${relatedProduct.price}</span>
                    </div>
                  </div>
                  <CardTitle className="line-clamp-1">{relatedProduct.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{relatedProduct.description}</CardDescription>
                </CardHeader>
                <CardFooter className="flex flex-col gap-2">
                  <div className="flex justify-between w-full">
                    <Link href={`/shop/${relatedProduct.slug}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                    <AddToCartButton product={relatedProduct} size="sm" />
                  </div>
                  <AddToCompareButton product={relatedProduct} variant="ghost" size="sm" className="w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
