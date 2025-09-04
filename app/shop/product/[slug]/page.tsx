import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getProductBySlug, getRelatedProducts } from "@/data/products"
import ProductDetail from "@/components/product-detail"

type Props = {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    }
  }

  return {
    title: `${product.name} - Digital Agency Shop`,
    description: product.description,
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product.id)

  return <ProductDetail product={product} relatedProducts={relatedProducts} />
}
