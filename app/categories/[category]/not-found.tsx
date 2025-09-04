import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Layers } from "lucide-react"

export default function CategoryNotFound() {
  return (
    <div className="container max-w-6xl py-12 md:py-24">
      <div className="flex flex-col items-center justify-center space-y-6 text-center">
        <div className="rounded-full bg-muted p-6">
          <Layers className="h-12 w-12 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Category Not Found</h1>
          <p className="text-muted-foreground">The category you're looking for doesn't exist or has been removed.</p>
        </div>
        <Link href="/categories">
          <Button>Browse All Categories</Button>
        </Link>
      </div>
    </div>
  )
}
