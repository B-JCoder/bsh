export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image?: string
  featured?: boolean
  parent?: string
  subcategories?: string[]
}

export const categories: Category[] = [
  {
    id: "hardware",
    name: "Hardware",
    slug: "hardware",
    description: "High-quality hardware products for your digital needs",
    image: "/placeholder.svg?height=400&width=600&text=Hardware",
    featured: true,
    subcategories: [],
  },
  {
    id: "software",
    name: "Software",
    slug: "software",
    description: "Professional software solutions for businesses and individuals",
    image: "/placeholder.svg?height=400&width=600&text=Software",
    featured: true,
    subcategories: [],
  },
  {
    id: "digital-products",
    name: "Digital Products",
    slug: "digital-products",
    description: "Premium digital products to enhance your online presence",
    image: "/placeholder.svg?height=400&width=600&text=Digital+Products",
    featured: true,
    subcategories: ["plugins", "ebooks", "themes", "online-tools"],
  },
  {
    id: "plugins",
    name: "Plugins",
    slug: "plugins",
    description: "Extend functionality with our premium plugins",
    image: "/placeholder.svg?height=400&width=600&text=Plugins",
    parent: "digital-products",
  },
  {
    id: "ebooks",
    name: "E-books",
    slug: "ebooks",
    description: "Educational resources and guides for digital professionals",
    image: "/placeholder.svg?height=400&width=600&text=E-books",
    parent: "digital-products",
  },
  {
    id: "themes",
    name: "Themes",
    slug: "themes",
    description: "Beautiful themes for your website or application",
    image: "/placeholder.svg?height=400&width=600&text=Themes",
    parent: "digital-products",
  },
  {
    id: "online-tools",
    name: "Online Tools",
    slug: "online-tools",
    description: "Useful online tools to improve your workflow",
    image: "/placeholder.svg?height=400&width=600&text=Online+Tools",
    parent: "digital-products",
  },
]

export function getAllCategories(): Category[] {
  return categories
}

export function getMainCategories(): Category[] {
  return categories.filter((category) => !category.parent)
}

export function getSubcategories(parentId: string): Category[] {
  return categories.filter((category) => category.parent === parentId)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug)
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id)
}

export function getBreadcrumbsForCategory(slug: string): { name: string; href: string }[] {
  const category = getCategoryBySlug(slug)
  if (!category) return [{ name: "Home", href: "/" }]

  const breadcrumbs = [{ name: "Home", href: "/" }]

  if (category.parent) {
    const parentCategory = getCategoryById(category.parent)
    if (parentCategory) {
      breadcrumbs.push({
        name: parentCategory.name,
        href: `/shop/${parentCategory.slug}`,
      })
    }
  }

  breadcrumbs.push({
    name: category.name,
    href: `/shop/${category.slug}`,
  })

  return breadcrumbs
}
