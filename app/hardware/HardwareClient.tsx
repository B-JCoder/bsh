"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Filter, Search, X } from "lucide-react"
import { MobileFilters } from "@/components/mobile-filters"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { AddToCompareButton } from "@/components/add-to-compare-button"

// Sample hardware products data
const allProducts = [
  {
    id: 1,
    name: "Smart Home Hub Pro",
    description: "Control your entire smart home ecosystem from one central device with voice commands and automation",
    price: 149.99,
    category: "smart-home",
    image: "/placeholder.svg?height=300&width=400",
    inStock: true,
    slug: "smart-home-hub-pro",
  },
  {
    id: 2,
    name: "4K Security Camera System",
    description: "Complete security system with 4 wireless cameras, night vision, motion detection, and cloud storage",
    price: 399.99,
    category: "security",
    image: "/placeholder.svg?height=300&width=400",
    inStock: true,
    slug: "4k-security-camera-system",
  },
  {
    id: 3,
    name: "Smart Thermostat with Energy Saving",
    description: "AI-powered thermostat that learns your preferences and helps reduce energy costs by up to 23%",
    price: 129.99,
    category: "smart-home",
    image: "/placeholder.svg?height=300&width=400",
    inStock: true,
    slug: "smart-thermostat",
  },
  {
    id: 4,
    name: "Mesh WiFi System (3-Pack)",
    description:
      "Eliminate dead zones with this powerful mesh system covering up to 5,000 sq ft with blazing fast speeds",
    price: 249.99,
    category: "networking",
    image: "/placeholder.svg?height=300&width=400",
    inStock: true,
    slug: "mesh-wifi-system",
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    description: "Waterproof speaker with 24-hour battery life and exceptional 360° sound quality",
    price: 89.99,
    category: "audio",
    image: "/placeholder.svg?height=300&width=400",
    inStock: false,
    slug: "portable-bluetooth-speaker",
  },
  {
    id: 6,
    name: "2TB Portable SSD",
    description: "Ultra-fast external SSD with USB-C connectivity and military-grade encryption",
    price: 199.99,
    category: "storage",
    image: "/placeholder.svg?height=300&width=400",
    inStock: true,
    slug: "2tb-portable-ssd",
  },
]

type SortOption = "featured" | "price-low" | "price-high" | "newest"

export default function HardwareClient() {
  // State for filters
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 400])
  const [inStockOnly, setInStockOnly] = useState(false)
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

  // Handle search input
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  // Apply filters
  const applyFilters = () => {
    let filtered = [...allProducts]

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) => product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query),
      )
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => selectedCategories.includes(product.category))
    }

    // Filter by price range
    filtered = filtered.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

    // Filter by stock status
    if (inStockOnly) {
      filtered = filtered.filter((product) => product.inStock)
    }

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
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        // Featured - keep original order
        break
    }

    setFilteredProducts(filtered)
    setIsFiltersApplied(
      searchQuery !== "" ||
        selectedCategories.length > 0 ||
        priceRange[0] > minPrice ||
        priceRange[1] < maxPrice ||
        inStockOnly,
    )
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategories([])
    setPriceRange([minPrice, maxPrice])
    setInStockOnly(false)
    setIsFiltersApplied(false)
  }

  // Apply filters when filter state changes
  useEffect(() => {
    applyFilters()
  }, [searchQuery, selectedCategories, priceRange, inStockOnly, sortBy])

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
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="w-full bg-background pl-8"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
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
      <div>
        <h3 className="mb-4 text-lg font-medium">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={(checked) => setInStockOnly(checked === true)}
          />
          <Label htmlFor="in-stock" className="text-sm font-normal">
            In Stock Only
          </Label>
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
                Hardware Products
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Cutting-Edge Hardware Solutions</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Browse our collection of high-quality hardware products to enhance your digital experience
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
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                            <Badge variant="destructive">Out of Stock</Badge>
                          </div>
                        )}
                      </div>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="capitalize">
                            {product.category}
                          </Badge>
                          <span className="font-bold">${product.price}</span>
                        </div>
                        <CardTitle className="line-clamp-1">{product.name}</CardTitle>
                        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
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
    </div>
  )
}
