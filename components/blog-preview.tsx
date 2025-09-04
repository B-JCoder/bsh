"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, User } from "lucide-react"
import { AnimatedElement } from "@/components/animated-element"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  category: string
  date: string
  author: string
  image: string
  slug: string
}

export function BlogPreview() {
  const blogPosts: BlogPost[] = [
    {
      id: "1",
      title: "10 Web Design Trends for 2023",
      excerpt: "Explore the latest trends in web design that are dominating the digital landscape this year.",
      category: "Web Development",
      date: "June 15, 2023",
      author: "Alex Johnson",
      image: "/placeholder.svg?height=200&width=400",
      slug: "web-design-trends",
    },
    {
      id: "2",
      title: "SEO Strategies That Actually Work",
      excerpt: "Learn effective SEO techniques that can significantly improve your website's visibility.",
      category: "Digital Marketing",
      date: "May 28, 2023",
      author: "Sophia Chen",
      image: "/placeholder.svg?height=200&width=400",
      slug: "seo-strategies",
    },
    {
      id: "3",
      title: "The Future of AI in Web Development",
      excerpt: "Discover how artificial intelligence is revolutionizing the web development industry.",
      category: "Technology",
      date: "June 5, 2023",
      author: "Marcus Williams",
      image: "/placeholder.svg?height=200&width=400",
      slug: "ai-web-development",
    },
  ]

  return (
    <section className="py-20">
      <div className="container">
        <AnimatedElement type="fade-in" className="text-center mb-12">
          <Badge className="mb-4" variant="outline">
            Latest Articles
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">From Our Blog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Insights, tips, and industry news to keep you informed
          </p>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <AnimatedElement key={post.id} type="fade-in" delay={index * 0.1} className="h-full">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-background/60 backdrop-blur-sm border-primary/10">
                <CardHeader className="p-0">
                  <div className="overflow-hidden rounded-t-lg">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-2" variant="secondary">
                      {post.category}
                    </Badge>
                    <CardTitle className="mb-2">{post.title}</CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="px-6 pb-0">
                  <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6">
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" size="sm">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </AnimatedElement>
          ))}
        </div>

        <AnimatedElement type="fade-in" delay={0.5} className="flex justify-center mt-12">
          <Link href="/blog">
            <Button size="lg">
              View All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </AnimatedElement>
      </div>
    </section>
  )
}
