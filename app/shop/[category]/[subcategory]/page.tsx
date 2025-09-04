import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getCategoryBySlug, getBreadcrumbsForCategory } from "@/data/categories"
import { getProductsByCategory } from "@/data/products"
import { CategoryPage } from "@/components/category-page"

interface SubcategoryPageProps {
  params: {
    category: string
    subcategory: string
  }
}

export async function generateMetadata({ params }: SubcategoryPageProps): Promise<Metadata> {
  const subcategory = getCategoryBySlug(params.subcategory)

  if (!subcategory) {
    return {
      title: "Subcategory Not Found",
      description: "The requested subcategory could not be found.",
    }
  }

  return {
    title: `${subcategory.name} - BSH Solutions`,
    description: subcategory.description,
  }
}

export default function Page({ params }: SubcategoryPageProps) {
  const { category: parentSlug, subcategory: slug } = params
  const parentCategory = getCategoryBySlug(parentSlug)
  const subcategory = getCategoryBySlug(slug)

  if (!parentCategory || !subcategory) {
    notFound()
  }

  const products = getProductsByCategory(parentCategory.id, subcategory.id)
  const breadcrumbs = getBreadcrumbsForCategory(slug)

  return <CategoryPage products={products} category={subcategory} breadcrumbs={breadcrumbs} />
}
