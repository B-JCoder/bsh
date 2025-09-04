import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Layers } from "lucide-react"
import { getCategoryDetails } from "@/data/products"

export const metadata = {
  title: "Product Categories - Digital Agency",
  description: "Browse our products by category to find exactly what you need",
}

export default function CategoriesPage() {
  const categories = getCategoryDetails()

  return (
    <div className="container max-w-6xl py-12 md:py-24">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <div className="space-y-2">
          <Badge className="inline-block" variant="secondary">
            Categories
          </Badge>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Browse by Category</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Explore our products organized by category to find exactly what you need
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Card key={category.slug} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{category.count} Products</Badge>
                <div className="rounded-full bg-primary/10 p-2">
                  <Layers className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardTitle className="mt-2">{category.name}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Link href={`/categories/${category.slug}`} className="w-full">
                <Button className="w-full">
                  Browse {category.name}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
