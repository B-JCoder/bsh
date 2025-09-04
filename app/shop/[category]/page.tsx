import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getCategoryBySlug, getSubcategories, getBreadcrumbsForCategory } from "@/data/categories"
import { getProductsByCategory } from "@/data/products"
import { CategoryPage } from "@/components/category-page"

interface CategoryPageProps {
  params: {
    category: string
  }
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.category)

  if (!category) {
    return {
      title: "Category Not Found",
      description: "The requested category could not be found.",
    }
  }

  return {
    title: `${category.name} - BSH Solutions`,
    description: category.description,
  }
}

export default function Page({ params }: CategoryPageProps) {
  const { category: slug } = params
  const category = getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = getProductsByCategory(category.id)
  const subcategories = category.subcategories ? getSubcategories(category.id) : []
  const breadcrumbs = getBreadcrumbsForCategory(slug)

  return (
    <CategoryPage products={products} category={category} subcategories={subcategories} breadcrumbs={breadcrumbs} />
  )
}
