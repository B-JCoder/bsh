"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type ComparisonProduct = {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  slug: string
  attributes?: Record<string, string>
  specifications?: Record<string, string>
}

type ComparisonContextType = {
  products: ComparisonProduct[]
  addProduct: (product: ComparisonProduct) => void
  removeProduct: (id: number) => void
  clearProducts: () => void
  isInComparison: (id: number) => boolean
  isComparisonFull: boolean
  maxProducts: number
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined)

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const maxProducts = 4
  const [products, setProducts] = useState<ComparisonProduct[]>([])

  // Load comparison from localStorage on initial render
  useEffect(() => {
    const savedComparison = localStorage.getItem("comparison")
    if (savedComparison) {
      try {
        setProducts(JSON.parse(savedComparison))
      } catch (error) {
        console.error("Failed to parse comparison from localStorage:", error)
      }
    }
  }, [])

  // Save comparison to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("comparison", JSON.stringify(products))
  }, [products])

  const addProduct = (product: ComparisonProduct) => {
    if (products.length >= maxProducts) {
      return
    }

    setProducts((currentProducts) => {
      const existingProduct = currentProducts.find((p) => p.id === product.id)

      if (existingProduct) {
        return currentProducts
      }

      return [...currentProducts, product]
    })
  }

  const removeProduct = (id: number) => {
    setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id))
  }

  const clearProducts = () => {
    setProducts([])
  }

  const isInComparison = (id: number) => {
    return products.some((product) => product.id === id)
  }

  const isComparisonFull = products.length >= maxProducts

  return (
    <ComparisonContext.Provider
      value={{
        products,
        addProduct,
        removeProduct,
        clearProducts,
        isInComparison,
        isComparisonFull,
        maxProducts,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  )
}

export function useComparison() {
  const context = useContext(ComparisonContext)
  if (context === undefined) {
    throw new Error("useComparison must be used within a ComparisonProvider")
  }
  return context
}
