import type { Metadata } from "next"
import SoftwareClient from "./SoftwareClient"

export const metadata: Metadata = {
  title: "Software Products - Digital Agency",
  description: "Browse our collection of software products and solutions",
}

export default function SoftwarePage() {
  return <SoftwareClient />
}
