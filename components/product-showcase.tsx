"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingCart, ArrowRight } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
}

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("all")

  const products: Product[] = [
    {
      id: "1",
      name: "Premium WordPress Theme",
      description: "Professional theme for businesses, blogs, and e-commerce",
      price: 59.99,
      category: "digital",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "2",
      name: "SEO Toolkit",
      description: "Comprehensive SEO tools to improve your website's ranking",
      price: 89.99,
      category: "digital",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "3",
      name: "Smart Home Hub",
      description: "Control your smart home devices from one central location",
      price: 129.99,
      category: "hardware",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "4",
      name: "Marketing Analytics Dashboard",
      description: "Real-time analytics and reporting for your marketing campaigns",
      price: 149.99,
      category: "digital",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "5",
      name: "Wireless Charging Station",
      description: "Fast wireless charging for all your devices",
      price: 79.99,
      category: "hardware",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "6",
      name: "Content Creation Bundle",
      description: "Templates and tools for creating engaging content",
      price: 119.99,
      category: "digital",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  const filteredProducts = activeTab === "all" ? products : products.filter((product) => product.category === activeTab)

  return (
    <section className="py-20">
      <div className="container">
        <AnimatedElement type="fade-in" className="text-center mb-12">
          <Badge className="mb-4" variant="outline">
            Our Products
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Digital & Hardware Solutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our range of digital and hardware products designed to enhance your business
          </p>
        </AnimatedElement>

        <Tabs defaultValue="all" className="w-full mb-8">
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
                All Products
              </TabsTrigger>
              <TabsTrigger value="digital" onClick={() => setActiveTab("digital")}>
                Digital
              </TabsTrigger>
              <TabsTrigger value="hardware" onClick={() => setActiveTab("hardware")}>
                Hardware
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <AnimatedElement key={product.id} type="fade-in" delay={index * 0.1} className="h-full">
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background/60 backdrop-blur-sm border-primary/10">
                    <CardHeader className="p-0">
                      <div className="overflow-hidden rounded-t-lg">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <Badge className="mb-2" variant="secondary">
                          {product.category === "digital" ? "Digital" : "Hardware"}
                        </Badge>
                        <CardTitle className="mb-2">{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex justify-between p-6 pt-0">
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                      <Link href={`/shop/${product.id}`}>
                        <Button size="sm">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Shop Now
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </AnimatedElement>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="digital" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <AnimatedElement key={product.id} type="fade-in" delay={index * 0.1} className="h-full">
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background/60 backdrop-blur-sm border-primary/10">
                    <CardHeader className="p-0">
                      <div className="overflow-hidden rounded-t-lg">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <Badge className="mb-2" variant="secondary">
                          {product.category === "digital" ? "Digital" : "Hardware"}
                        </Badge>
                        <CardTitle className="mb-2">{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex justify-between p-6 pt-0">
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                      <Link href={`/shop/${product.id}`}>
                        <Button size="sm">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Shop Now
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </AnimatedElement>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hardware" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <AnimatedElement key={product.id} type="fade-in" delay={index * 0.1} className="h-full">
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background/60 backdrop-blur-sm border-primary/10">
                    <CardHeader className="p-0">
                      <div className="overflow-hidden rounded-t-lg">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <Badge className="mb-2" variant="secondary">
                          {product.category === "digital" ? "Digital" : "Hardware"}
                        </Badge>
                        <CardTitle className="mb-2">{product.name}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardFooter className="flex justify-between p-6 pt-0">
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                      <Link href={`/shop/${product.id}`}>
                        <Button size="sm">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Shop Now
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </AnimatedElement>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <AnimatedElement type="fade-in" delay={0.5} className="flex flex-wrap justify-center gap-4 mt-12">
          <Link href="/shop">
            <Button size="lg" variant="outline">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </AnimatedElement>
      </div>
    </section>
  )
}
