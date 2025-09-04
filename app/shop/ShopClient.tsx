"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Filter, X } from "lucide-react"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToCompareButton } from "@/components/add-to-compare-button"
import { MobileFilters } from "@/components/mobile-filters"
import { AdvancedSearch, type SearchFilters } from "@/components/advanced-search"
import { products as allProducts } from "@/data/products"

type SortOption = "featured" | "price-low" | "price-high" | "newest"

export default function ShopClient() {
  // State for filters
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: "",
    tags: [],
    attributes: {},
  })
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200])
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [isFiltersApplied, setIsFiltersApplied] = useState(false)

  // Get unique categories from products
  const categories = Array.from(new Set(allProducts.map((product) => product.category)))

  // Find min and max prices
  const minPrice = Math.min(...allProducts.map((product) => product.price))
  const maxPrice = Math.max(...allProducts.map((product) => product.price))

  // Handle category selection
  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories((prev) => {
      if (checked) {
        return [...prev, category]
      } else {
        return prev.filter((c) => c !== category)
      }
    })
  }

  // Handle price range change
  const handlePriceRangeChange = (value: number[]) => {
    setPriceRange([value[0], value[1]])
  }

  // Handle advanced search
  const handleAdvancedSearch = (filters: SearchFilters) => {
    setSearchFilters(filters)
  }

  // Apply filters
  const applyFilters = () => {
    let filtered = [...allProducts]

    // Filter by search query
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase()
      filtered = filtered.filter(
        (product) => product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query),
      )
    }

    // Filter by tags
    if (searchFilters.tags.length > 0) {
      filtered = filtered.filter(
        (product) => product.tags && searchFilters.tags.some((tag) => product.tags?.includes(tag)),
      )
    }

    // Filter by attributes
    const attributeEntries = Object.entries(searchFilters.attributes)
    if (attributeEntries.length > 0) {
      filtered = filtered.filter((product) => {
        if (!product.attributes) return false

        return attributeEntries.every(([key, values]) => {
          if (values.length === 0) return true
          return values.includes(product.attributes![key])
        })
      })
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => selectedCategories.includes(product.category))
    }

    // Filter by price range
    filtered = filtered.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "newest":
        // Assuming newer products have higher IDs
        filtered.sort((a, b) => Number(b.id) - Number(a.id))
        break
      default:
        // Featured - keep original order or sort by featured flag
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    setFilteredProducts(filtered)
    setIsFiltersApplied(
      searchFilters.query !== "" ||
        searchFilters.tags.length > 0 ||
        attributeEntries.some(([_, values]) => values.length > 0) ||
        selectedCategories.length > 0 ||
        priceRange[0] > minPrice ||
        priceRange[1] < maxPrice,
    )
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchFilters({
      query: "",
      tags: [],
      attributes: {},
    })
    setSelectedCategories([])
    setPriceRange([minPrice, maxPrice])
    setIsFiltersApplied(false)
  }

  // Apply filters when filter state changes
  useEffect(() => {
    applyFilters()
  }, [searchFilters, selectedCategories, priceRange, sortBy])

  // Filter components to be used in both desktop and mobile views
  const filterComponents = (
    <>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium">Filters</h3>
          {isFiltersApplied && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2">
              <X className="h-4 w-4 mr-1" />
              Clear all
            </Button>
          )}
        </div>

        {/* Advanced Search Component */}
        <AdvancedSearch onSearch={handleAdvancedSearch} initialFilters={searchFilters} />
      </div>
      <div>
        <h3 className="mb-4 text-lg font-medium">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`${category}-filter`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => handleCategoryChange(category, checked === true)}
              />
              <Label htmlFor={`${category}-filter`} className="text-sm font-normal capitalize">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-lg font-medium">Price Range</h3>
        <div className="space-y-6">
          <Slider
            defaultValue={[minPrice, maxPrice]}
            min={minPrice}
            max={maxPrice}
            step={5}
            value={priceRange}
            onValueChange={handlePriceRangeChange}
            className="py-4"
          />
          <div className="flex items-center justify-between">
            <div className="border rounded-md px-2 py-1 w-24">
              <p className="text-xs text-muted-foreground">Min</p>
              <p className="font-medium">${priceRange[0]}</p>
            </div>
            <div className="border rounded-md px-2 py-1 w-24">
              <p className="text-xs text-muted-foreground">Max</p>
              <p className="font-medium">${priceRange[1]}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Digital Products
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Shop Our Digital Products</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Browse our collection of high-quality digital products to enhance your business
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Products</h2>
              <p className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} of {allProducts.length} products
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MobileFilters>{filterComponents}</MobileFilters>
              <Select defaultValue={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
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
          </div>

          <div className="grid gap-6 lg:grid-cols-4 lg:gap-12">
            {/* Filters Sidebar - Desktop */}
            <div className="hidden lg:block space-y-6">
              {filterComponents}
              <Button variant="outline" className="w-full" onClick={applyFilters}>
                <Filter className="mr-2 h-4 w-4" />
                Apply Filters
              </Button>
            </div>

            {/* Products Grid */}
            <div className="col-span-full lg:col-span-3">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
                  <Button onClick={clearFilters}>Clear Filters</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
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
                            <Badge className="bg-primary text-primary-foreground">{product.discount}</Badge>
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
                        <CardDescription className="line-clamp-2">{product.description}</CardDescription>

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
    <AddToCartButton product={product} size="sm" />
  </div>
  <AddToCompareButton product={product} variant="ghost" className="w-full" />
</CardFooter>

                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Featured
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Best Sellers</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our most popular digital products loved by customers
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2">
            <Card className="overflow-hidden">
              <div className="aspect-[16/9] relative">
                <Image src="/images/ai-reels-bundle.png" alt="AI Viral Reels Bundle" fill className="object-contain" />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary text-primary-foreground">Best Seller</Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Bundle</Badge>
                  <div>
                    <span className="text-sm text-muted-foreground line-through mr-2">$99.99</span>
                    <span className="font-bold">$69.99</span>
                  </div>
                </div>
                <CardTitle>AI Viral Reels Bundle</CardTitle>
                <CardDescription>
                  1000+ templates for creating viral content on TikTok, YouTube, and Instagram. Perfect for social media
                  marketers, content creators, and businesses looking to boost their online presence.
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex flex-col gap-2">
                <div className="flex justify-between w-full">
                  <Link href="/shop/ai-viral-reels-bundle">
                    <Button variant="outline">View Details</Button>
                  </Link>
                  <AddToCartButton product={allProducts.find((p) => p.slug === "ai-viral-reels-bundle")!} />
                </div>
                <AddToCompareButton
                  product={allProducts.find((p) => p.slug === "ai-viral-reels-bundle")!}
                  variant="ghost"
                  className="w-full"
                />
              </CardFooter>
            </Card>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Why Choose Our AI Reels Bundle?</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>Over 1000 professionally designed templates</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>Compatible with TikTok, Instagram, and YouTube</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>Proven to increase engagement by up to 300%</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>Easy to customize with no design skills required</span>
                </li>
              </ul>
              <div className="pt-4">
                <Link href="/shop/ai-viral-reels-bundle">
                  <Button size="lg" className="w-full">
                    Learn More About The Bundle
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
