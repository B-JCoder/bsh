import type { Metadata } from "next"
import HardwareClient from "./HardwareClient"

export const metadata: Metadata = {
  title: "Hardware Products - Digital Agency",
  description: "Browse our collection of hardware products and solutions",
}

export default function HardwarePage() {
  return <HardwareClient />
}
