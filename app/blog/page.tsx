import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowRight, Calendar, Clock, Search, User } from "lucide-react"

export const metadata = {
  title: "Blog - Digital Agency",
  description: "Insights, tips, and industry news from our digital agency experts",
}

// Sample blog posts data
const blogPosts = [
  {
    id: "web-design-trends",
    title: "10 Web Design Trends for 2023",
    excerpt: "Explore the latest trends in web design that are dominating the digital landscape this year.",
    category: "Web Development",
    author: "Alex Johnson",
    date: "June 15, 2023",
    readTime: "5 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "seo-strategies",
    title: "SEO Strategies That Actually Work",
    excerpt: "Learn effective SEO techniques that can significantly improve your website's visibility.",
    category: "Digital Marketing",
    author: "Sarah Williams",
    date: "May 28, 2023",
    readTime: "8 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "ai-web-development",
    title: "The Future of AI in Web Development",
    excerpt: "Discover how artificial intelligence is revolutionizing the web development industry.",
    category: "Technology",
    author: "Michael Chen",
    date: "May 10, 2023",
    readTime: "6 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "mobile-first-design",
    title: "Why Mobile-First Design Is Essential",
    excerpt: "Understand the importance of mobile-first design in today's smartphone-dominated world.",
    category: "UI/UX Design",
    author: "Emily Rodriguez",
    date: "April 22, 2023",
    readTime: "4 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "content-marketing-guide",
    title: "The Ultimate Guide to Content Marketing",
    excerpt: "A comprehensive guide to creating and implementing an effective content marketing strategy.",
    category: "Digital Marketing",
    author: "David Wilson",
    date: "April 15, 2023",
    readTime: "10 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "ecommerce-optimization",
    title: "E-commerce Optimization Techniques",
    excerpt: "Learn how to optimize your e-commerce store for better conversions and sales.",
    category: "E-commerce",
    author: "Jessica Lee",
    date: "March 30, 2023",
    readTime: "7 min read",
    image: "/placeholder.svg?height=200&width=400",
  },
]

export default function BlogPage() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Our Blog
              </Badge>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Insights & Resources</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Stay updated with the latest trends, tips, and insights in the digital world
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search articles..." className="w-full bg-background pl-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Featured Post
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Latest Article</h2>
            </div>
          </div>
          <div className="mx-auto max-w-5xl pt-8">
            <Card className="overflow-hidden">
              <div className="relative aspect-video">
                <Image
                  src="/placeholder.svg?height=400&width=800"
                  alt="Featured Blog Post"
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Badge>{blogPosts[0].category}</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-1 h-3 w-3" />
                    {blogPosts[0].date}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-1 h-3 w-3" />
                    {blogPosts[0].readTime}
                  </div>
                </div>
                <CardTitle className="text-2xl md:text-3xl">{blogPosts[0].title}</CardTitle>
                <CardDescription className="text-base md:text-lg">{blogPosts[0].excerpt}</CardDescription>
              </CardHeader>
              <CardFooter className="flex justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full bg-muted p-1">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="text-sm">{blogPosts[0].author}</span>
                </div>
                <Link href={`/blog/${blogPosts[0].id}`}>
                  <Button>
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">All Articles</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Browse our collection of articles on web development, design, marketing, and more
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden">
                <div className="aspect-[16/9] relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{post.category}</Badge>
                  </div>
                  <CardTitle className="line-clamp-1">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <User className="mr-1 h-3 w-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/blog/${post.id}`} className="w-full">
                    <Button variant="outline" className="w-full">
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <Button variant="outline" className="mx-2">
              Previous
            </Button>
            <Button variant="outline" className="mx-2">
              Next
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge className="inline-block" variant="secondary">
                Categories
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Browse by Topic</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Find articles related to your specific interests
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-8 md:grid-cols-3 lg:grid-cols-4">
            <Link href="/blog/category/web-development">
              <div className="flex flex-col items-center rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                <div className="rounded-full bg-primary/10 p-2 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="m18 16 4-4-4-4"></path>
                    <path d="m6 8-4 4 4 4"></path>
                    <path d="m14.5 4-5 16"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium">Web Development</h3>
                <p className="text-sm text-muted-foreground">12 Articles</p>
              </div>
            </Link>
            <Link href="/blog/category/ui-ux-design">
              <div className="flex flex-col items-center rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                <div className="rounded-full bg-primary/10 p-2 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" x2="9.01" y1="9" y2="9"></line>
                    <line x1="15" x2="15.01" y1="9" y2="9"></line>
                  </svg>
                </div>
                <h3 className="text-lg font-medium">UI/UX Design</h3>
                <p className="text-sm text-muted-foreground">8 Articles</p>
              </div>
            </Link>
            <Link href="/blog/category/digital-marketing">
              <div className="flex flex-col items-center rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                <div className="rounded-full bg-primary/10 p-2 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M12 20V10"></path>
                    <path d="M18 20V4"></path>
                    <path d="M6 20v-6"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium">Digital Marketing</h3>
                <p className="text-sm text-muted-foreground">15 Articles</p>
              </div>
            </Link>
            <Link href="/blog/category/technology">
              <div className="flex flex-col items-center rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                <div className="rounded-full bg-primary/10 p-2 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <rect width="18" height="12" x="3" y="4" rx="2"></rect>
                    <line x1="2" x2="22" y1="20" y2="20"></line>
                  </svg>
                </div>
                <h3 className="text-lg font-medium">Technology</h3>
                <p className="text-sm text-muted-foreground">10 Articles</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Subscribe to Our Newsletter</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Get the latest articles, resources, and updates delivered directly to your inbox.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex space-x-2">
                <Input type="email" placeholder="Enter your email" className="max-w-lg flex-1" />
                <Button type="submit">Subscribe</Button>
              </form>
              <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
