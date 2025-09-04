import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container max-w-7xl py-24 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">Subcategory Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md">
        The subcategory you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link href="/shop">
          <Button>Browse All Categories</Button>
        </Link>
        <Link href="/">
          <Button variant="outline">Go Home</Button>
        </Link>
      </div>
    </div>
  )
}
