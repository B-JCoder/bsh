import { notFound } from "next/navigation"
import { getProductsByCategory, getAllCategories } from "@/data/products"
import CategoryClient from "./CategoryClient"

type Props = {
  params: {
    category: string
  }
}

// Generate metadata for the page
export function generateMetadata({ params }: Props) {
  const category = params.category
  const formattedCategory = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return {
    title: `${formattedCategory} Products - Digital Agency`,
    description: `Browse our collection of ${formattedCategory.toLowerCase()} products and solutions`,
  }
}

// Generate static params for all categories
export function generateStaticParams() {
  const categories = getAllCategories()
  return categories.map((category) => ({
    category,
  }))
}

export default function CategoryPage({ params }: Props) {
  const { category } = params
  const products = getProductsByCategory(category)

  // If category doesn't exist, return 404
  if (products.length === 0) {
    notFound()
  }

  // Format category name for display
  const formattedCategory = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return <CategoryClient category={category} formattedCategory={formattedCategory} products={products} />
}
