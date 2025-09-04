export type Product = {
  id: string
  name: string
  description: string
  longDescription?: string
  price: number
  originalPrice?: number
  category: string
  subcategory?: string
  image: string
  discount?: string
  featured?: boolean
  slug: string
  gallery?: string[]
  specifications?: {
    [key: string]: string
  }
  features?: string[]
  relatedProducts?: string[]
  tags?: string[]
  attributes?: {
    [key: string]: string
  }
}

export const products: Product[] = [
  {
    id: "1",
    name: "Astra WordPress Theme",
    description: "Premium WordPress theme with lightning-fast performance and customizable designs",
    longDescription: `
      Astra is one of the most popular WordPress themes available today, known for its exceptional speed, lightweight design, and extensive customization options. Built with SEO best practices in mind, Astra helps your website rank higher in search results.

      This premium theme comes with dozens of pre-built website templates suitable for businesses, blogs, e-commerce stores, portfolios, and more. Its compatibility with popular page builders like Elementor, Beaver Builder, and the WordPress Block Editor makes it incredibly versatile for any project.

      Astra's performance-focused approach ensures your website loads in under 0.5 seconds, providing an optimal user experience and helping with conversion rates. The theme is also fully responsive, ensuring your site looks great on all devices from desktops to smartphones.
    `,
    price: 39.99,
    originalPrice: 99.99,
    category: "digital-products",
    subcategory: "themes",
    image: "/images/astra-theme.png",
    discount: "60% OFF",
    featured: true,
    slug: "astra-wordpress-theme",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=Astra+Theme+Screenshot+1",
      "/placeholder.svg?height=600&width=800&text=Astra+Theme+Screenshot+2",
      "/placeholder.svg?height=600&width=800&text=Astra+Theme+Screenshot+3",
      "/placeholder.svg?height=600&width=800&text=Astra+Theme+Screenshot+4",
    ],
    specifications: {
      Version: "4.1.5",
      Released: "January 15, 2023",
      Framework: "WordPress",
      "Compatible With": "WordPress 5.0+, WooCommerce, Elementor, Beaver Builder, Gutenberg",
      "Browser Compatibility": "Chrome, Firefox, Safari, Edge, Opera",
      Documentation: "Comprehensive",
      Support: "Premium Support for 1 Year",
      Updates: "Lifetime Updates",
    },
    features: [
      "Lightweight and fast-loading (less than 50KB)",
      "Fully customizable with no coding required",
      "SEO optimized structure",
      "WooCommerce ready for e-commerce",
      "Translation ready for global audiences",
      "RTL support for right-to-left languages",
      "Accessibility compliant for all users",
      "Custom layouts for headers and footers",
      "Advanced typography options",
      "Custom colors and branding options",
    ],
    relatedProducts: ["2", "5"],
    tags: ["wordpress", "theme", "fast", "seo", "responsive", "customizable", "elementor"],
    attributes: {
      Performance: "High",
      Customization: "Advanced",
      Difficulty: "Beginner",
      "Use Case": "Business, Blog, E-commerce",
      "Support Level": "Premium",
    },
  },
  {
    id: "2",
    name: "Divi WordPress Theme",
    description: "The ultimate WordPress theme and visual page builder for any website project",
    longDescription: `
      Divi is more than just a WordPress theme - it's a complete website building platform that replaces the standard WordPress post editor with a vastly superior visual editor. With Divi, you can build your website visually, seeing your changes instantly as you make them.

      The Divi Builder includes over 40 content modules that you can use to build virtually any type of website. From image galleries and sliders to pricing tables and contact forms, Divi has everything you need to create professional websites without writing a single line of code.

      One of Divi's most powerful features is its ability to save your designs to a library for reuse across your site or even on future projects. This, combined with its extensive customization options, makes it an incredibly versatile tool for web designers and agencies.
    `,
    price: 49.99,
    originalPrice: 124.99,
    category: "digital-products",
    subcategory: "themes",
    image: "/images/divi-theme.png",
    discount: "60% OFF",
    featured: true,
    slug: "divi-wordpress-theme",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=Divi+Theme+Screenshot+1",
      "/placeholder.svg?height=600&width=800&text=Divi+Theme+Screenshot+2",
      "/placeholder.svg?height=600&width=800&text=Divi+Theme+Screenshot+3",
      "/placeholder.svg?height=600&width=800&text=Divi+Theme+Screenshot+4",
    ],
    specifications: {
      Version: "4.20.2",
      Released: "February 10, 2023",
      Framework: "WordPress",
      "Compatible With": "WordPress 5.0+, WooCommerce, Major Plugins",
      "Browser Compatibility": "Chrome, Firefox, Safari, Edge, Opera",
      Documentation: "Extensive with Video Tutorials",
      Support: "Premium Support for 1 Year",
      Updates: "Lifetime Updates",
    },
    features: [
      "Visual drag-and-drop builder",
      "40+ content modules",
      "100+ pre-designed layouts",
      "Global elements and styles",
      "Custom CSS control",
      "Responsive editing controls",
      "Split testing for optimization",
      "Role editor for team management",
      "WooCommerce integration",
      "Advanced design settings",
    ],
    relatedProducts: ["1", "5"],
    tags: ["wordpress", "theme", "visual builder", "drag-and-drop", "responsive", "customizable"],
    attributes: {
      Performance: "Medium",
      Customization: "Advanced",
      Difficulty: "Beginner",
      "Use Case": "Business, Portfolio, E-commerce",
      "Support Level": "Premium",
    },
  },
  {
    id: "3",
    name: "AI Viral Reels Bundle",
    description: "1000+ templates for creating viral content on TikTok, YouTube, and Instagram",
    longDescription: `
      The AI Viral Reels Bundle is a comprehensive collection of professionally designed templates specifically created for short-form video content. With over 1,000 templates, this bundle provides everything you need to create engaging, scroll-stopping content for TikTok, Instagram Reels, and YouTube Shorts.

      Each template in this bundle has been designed based on data-driven research of viral trends and engagement patterns across major social platforms. The templates are categorized by industry, content type, and platform to help you quickly find the perfect match for your content strategy.

      The bundle includes customizable text animations, transition effects, music recommendations, and content prompts to help you create videos that capture attention in the first few seconds - a critical factor in the success of short-form video content.
    `,
    price: 69.99,
    originalPrice: 99.99,
    category: "digital-products",
    subcategory: "online-tools",
    image: "/images/ai-reels-bundle.png",
    discount: "30% OFF",
    featured: true,
    slug: "ai-viral-reels-bundle",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=Reels+Bundle+Preview+1",
      "/placeholder.svg?height=600&width=800&text=Reels+Bundle+Preview+2",
      "/placeholder.svg?height=600&width=800&text=Reels+Bundle+Preview+3",
      "/placeholder.svg?height=600&width=800&text=Reels+Bundle+Preview+4",
    ],
    specifications: {
      Templates: "1000+",
      Formats: "Vertical (9:16), Square (1:1)",
      "Compatible With": "CapCut, Adobe Premiere Pro, Final Cut Pro, DaVinci Resolve",
      "File Types": "Project Files, MOV with Alpha Channel",
      Resolution: "1080p Full HD",
      Updates: "Quarterly New Templates",
      License: "Commercial Use Allowed",
    },
    features: [
      "1000+ professionally designed templates",
      "Categorized by industry and content type",
      "Trending audio suggestions included",
      "Easy-to-customize text and colors",
      "Data-driven designs based on viral content analysis",
      "Compatible with major video editing software",
      "Regular updates with new templates",
      "Step-by-step tutorial videos",
      "Content calendar suggestions",
      "Analytics guide for tracking performance",
    ],
    relatedProducts: ["4", "6"],
    tags: ["social media", "video", "templates", "tiktok", "instagram", "youtube", "viral", "marketing"],
    attributes: {
      "Content Type": "Video Templates",
      "Skill Level": "Beginner to Intermediate",
      Platform: "TikTok, Instagram, YouTube",
      Updates: "Quarterly",
      "License Type": "Commercial",
    },
  },
  {
    id: "4",
    name: "SEO Toolkit Pro",
    description: "Comprehensive SEO tools to improve your website's ranking and visibility",
    longDescription: `
      SEO Toolkit Pro is a comprehensive suite of search engine optimization tools designed to help businesses and marketers improve their website's visibility in search engine results. This all-in-one solution provides everything you need to develop, implement, and monitor an effective SEO strategy.

      The toolkit includes an advanced keyword research module that helps you discover high-value keywords with low competition, perfect for creating content that ranks well. The on-page SEO analyzer scans your website pages and provides actionable recommendations to optimize your content for better search engine rankings.

      With the backlink analysis tool, you can monitor your link profile, identify toxic links that might be harming your rankings, and discover new link-building opportunities. The rank tracker allows you to monitor your position in search results for your target keywords across different search engines and locations.
    `,
    price: 89.99,
    category: "software",
    image: "/placeholder.svg?height=300&width=400&text=SEO+Toolkit",
    slug: "seo-toolkit-pro",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=SEO+Toolkit+Screenshot+1",
      "/placeholder.svg?height=600&width=800&text=SEO+Toolkit+Screenshot+2",
      "/placeholder.svg?height=600&width=800&text=SEO+Toolkit+Screenshot+3",
      "/placeholder.svg?height=600&width=800&text=SEO+Toolkit+Screenshot+4",
    ],
    specifications: {
      Version: "3.5.2",
      Platform: "Web-based, Cloud Hosted",
      "API Access": "Yes, with Developer Plan",
      "Data Updates": "Daily",
      "Keyword Database": "500+ million keywords",
      Reporting: "PDF, CSV, API",
      Users: "Up to 5 team members",
      Projects: "Unlimited",
    },
    features: [
      "Advanced keyword research with competition analysis",
      "On-page SEO analyzer with actionable recommendations",
      "Backlink analysis and monitoring",
      "Rank tracking across multiple search engines",
      "Site audit with technical SEO recommendations",
      "Competitor analysis tools",
      "Content optimization suggestions",
      "Mobile SEO analysis",
      "Local SEO tools and citation tracking",
      "Automated weekly reports",
    ],
    relatedProducts: ["3", "6"],
    tags: ["seo", "marketing", "analytics", "keyword research", "backlinks", "rank tracking", "website optimization"],
    attributes: {
      "Tool Type": "SEO Suite",
      Subscription: "Monthly/Annual",
      "Data Freshness": "Daily Updates",
      Reporting: "Advanced",
      "Team Size": "Small to Medium",
      Visualization: "Advanced",
    },
  },
  {
    id: "5",
    name: "E-commerce Plugin Bundle",
    description: "Essential plugins for your online store including payment gateways and inventory management",
    longDescription: `
      The E-commerce Plugin Bundle is a carefully curated collection of premium plugins designed to transform your basic online store into a powerful e-commerce platform. This comprehensive bundle includes everything you need to enhance functionality, improve user experience, and increase conversions.

      The bundle includes advanced payment gateway integrations that go beyond basic PayPal and credit card processing, allowing you to offer multiple payment options to customers worldwide. The inventory management system provides real-time stock tracking, automated low-stock alerts, and supplier management tools.

      Customer experience is enhanced with plugins for product recommendations, abandoned cart recovery, and loyalty programs. The analytics suite provides detailed insights into customer behavior, sales patterns, and marketing campaign performance, helping you make data-driven decisions to grow your business.
    `,
    price: 79.99,
    category: "digital-products",
    subcategory: "plugins",
    image: "/placeholder.svg?height=300&width=400&text=E-commerce+Bundle",
    slug: "ecommerce-plugin-bundle",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=E-commerce+Plugin+Screenshot+1",
      "/placeholder.svg?height=600&width=800&text=E-commerce+Plugin+Screenshot+2",
      "/placeholder.svg?height=600&width=800&text=E-commerce+Plugin+Screenshot+3",
      "/placeholder.svg?height=600&width=800&text=E-commerce+Plugin+Screenshot+4",
    ],
    specifications: {
      "Compatible With": "WooCommerce, Shopify, Magento, BigCommerce",
      "Plugins Included": "15 Premium Plugins",
      Updates: "1 Year of Updates",
      Support: "Priority Support for 1 Year",
      Installation: "One-click installation",
      Documentation: "Comprehensive guides for each plugin",
    },
    features: [
      "Advanced payment gateway integrations",
      "Real-time inventory management",
      "Abandoned cart recovery system",
      "Customer loyalty program",
      "Product recommendation engine",
      "Advanced shipping calculator",
      "Tax management for global sales",
      "Discount and coupon management",
      "Customer reviews and ratings system",
      "Analytics and reporting dashboard",
    ],
    relatedProducts: ["1", "2"],
    tags: ["e-commerce", "plugins", "woocommerce", "shopify", "magento", "payment gateways", "inventory"],
    attributes: {
      Platform: "Multiple",
      Integration: "Easy",
      Features: "Comprehensive",
      "Business Size": "Small to Large",
      Support: "Priority",
    },
  },
  {
    id: "6",
    name: "Marketing Analytics Dashboard",
    description: "Track and analyze your marketing campaigns in real-time with advanced reporting",
    longDescription: `
      The Marketing Analytics Dashboard is a powerful tool designed to give marketers and business owners complete visibility into their marketing performance across all channels. This comprehensive solution aggregates data from multiple sources to provide a unified view of your marketing efforts, helping you make informed decisions and optimize your campaigns for better results.

      The dashboard connects to all major marketing platforms including Google Analytics, Google Ads, Facebook Ads, Instagram, Twitter, LinkedIn, and email marketing services. It automatically pulls data from these sources and presents it in an intuitive interface with customizable widgets and reports.

      With the Marketing Analytics Dashboard, you can track key performance indicators such as conversion rates, cost per acquisition, return on ad spend, and customer lifetime value. The advanced attribution modeling helps you understand which marketing channels are driving the most value, allowing you to allocate your budget more effectively.
    `,
    price: 99.99,
    category: "software",
    image: "/placeholder.svg?height=300&width=400&text=Analytics+Dashboard",
    slug: "marketing-analytics-dashboard",
    gallery: [
      "/placeholder.svg?height=600&width=800&text=Analytics+Dashboard+Screenshot+1",
      "/placeholder.svg?height=600&width=800&text=Analytics+Dashboard+Screenshot+2",
      "/placeholder.svg?height=600&width=800&text=Analytics+Dashboard+Screenshot+3",
      "/placeholder.svg?height=600&width=800&text=Analytics+Dashboard+Screenshot+4",
    ],
    specifications: {
      Platform: "Cloud-based SaaS",
      "Data Connections": "25+ marketing platforms",
      "Data Refresh": "Real-time and scheduled options",
      Users: "Up to 10 team members",
      "Custom Reports": "Unlimited",
      "Data Export": "CSV, PDF, API",
      "White Labeling": "Available with Agency Plan",
      "Historical Data": "Up to 3 years",
    },
    features: [
      "Unified dashboard for all marketing channels",
      "Automated data aggregation and processing",
      "Custom KPI tracking and goal setting",
      "Advanced attribution modeling",
      "Campaign ROI calculator",
      "Automated report generation and scheduling",
      "Anomaly detection and alerts",
      "Competitor benchmarking",
      "Predictive analytics for trend forecasting",
      "Integration with CRM systems",
    ],
    relatedProducts: ["3", "4"],
    tags: ["analytics", "marketing", "dashboard", "reporting", "data", "campaigns", "roi", "attribution"],
    attributes: {
      "Data Sources": "25+",
      Reporting: "Real-time",
      "Analytics Type": "Marketing",
      "Team Size": "Medium",
      Visualization: "Advanced",
    },
  },
  {
    id: "7",
    name: "Professional Camera Kit",
    description: "Complete camera kit for professional photography and videography",
    longDescription: `
      This professional camera kit includes everything you need for high-quality photography and videography. The kit features a high-resolution DSLR camera with multiple lenses, a sturdy tripod, lighting equipment, and accessories.
    `,
    price: 1299.99,
    originalPrice: 1599.99,
    category: "hardware",
    image: "/placeholder.svg?height=300&width=400&text=Camera+Kit",
    discount: "20% OFF",
    featured: true,
    slug: "professional-camera-kit",
    specifications: {
      "Camera Type": "DSLR",
      Sensor: "Full-frame CMOS",
      Resolution: "24.2 MP",
      Video: "4K at 60fps",
      "Lenses Included": "18-55mm, 70-200mm, 50mm f/1.8",
      Storage: "Dual SD card slots",
      "Battery Life": "Up to 1,200 shots per charge",
    },
    tags: ["camera", "photography", "videography", "professional", "hardware"],
  },
  {
    id: "8",
    name: "Wireless Noise-Cancelling Headphones",
    description: "Premium wireless headphones with active noise cancellation",
    longDescription: `
      Experience immersive sound with these premium wireless headphones featuring active noise cancellation technology. Perfect for work, travel, or enjoying your favorite music without distractions.
    `,
    price: 249.99,
    originalPrice: 299.99,
    category: "hardware",
    image: "/placeholder.svg?height=300&width=400&text=Headphones",
    discount: "17% OFF",
    slug: "wireless-noise-cancelling-headphones",
    specifications: {
      Type: "Over-ear",
      Connectivity: "Bluetooth 5.0",
      "Battery Life": "Up to 30 hours",
      "Noise Cancellation": "Active",
      Charging: "USB-C",
      Weight: "250g",
      Foldable: "Yes",
    },
    tags: ["headphones", "audio", "wireless", "noise-cancellation", "hardware"],
  },
  {
    id: "9",
    name: "Digital Marketing E-book",
    description: "Comprehensive guide to digital marketing strategies and tactics",
    longDescription: `
      This comprehensive e-book covers all aspects of digital marketing, from SEO and content marketing to social media and paid advertising. Learn proven strategies and tactics to grow your online presence and drive results.
    `,
    price: 19.99,
    category: "digital-products",
    subcategory: "ebooks",
    image: "/placeholder.svg?height=300&width=400&text=Marketing+E-book",
    slug: "digital-marketing-ebook",
    specifications: {
      Pages: "350",
      Format: "PDF, EPUB, MOBI",
      Published: "2023",
      Language: "English",
      Updates: "Free lifetime updates",
    },
    tags: ["marketing", "e-book", "digital", "education", "business"],
  },
  {
    id: "10",
    name: "Website Speed Optimizer",
    description: "Tool to analyze and optimize your website's loading speed",
    longDescription: `
      This powerful tool analyzes your website's performance and provides actionable recommendations to improve loading speed. Faster websites lead to better user experience, higher conversion rates, and improved search engine rankings.
    `,
    price: 49.99,
    category: "digital-products",
    subcategory: "online-tools",
    image: "/placeholder.svg?height=300&width=400&text=Speed+Optimizer",
    slug: "website-speed-optimizer",
    specifications: {
      Type: "Web-based tool",
      Reports: "Detailed PDF reports",
      Analysis: "100+ performance metrics",
      Recommendations: "Prioritized action items",
      Monitoring: "Real-time performance tracking",
    },
    tags: ["website", "performance", "speed", "optimization", "tool"],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getRelatedProducts(productId: string): Product[] {
  const product = getProductById(productId)
  if (!product || !product.relatedProducts) return []

  return product.relatedProducts.map((id) => getProductById(id)).filter(Boolean) as Product[]
}

export function getProductsByCategory(category: string, subcategory?: string): Product[] {
  return products.filter((product) => {
    if (subcategory) {
      return product.category === category && product.subcategory === subcategory
    }
    return product.category === category
  })
}

export function getFeaturedProducts(limit = 6): Product[] {
  return products.filter((product) => product.featured).slice(0, limit)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      (product.subcategory && product.subcategory.toLowerCase().includes(lowercaseQuery)) ||
      product.tags?.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
  )
}

export function getAllTags(): string[] {
  const allTags = products.flatMap((product) => product.tags || [])
  return Array.from(new Set(allTags)).sort()
}

export function getAllAttributeKeys(): string[] {
  const allKeys = products.flatMap((product) => (product.attributes ? Object.keys(product.attributes) : []))
  return Array.from(new Set(allKeys)).sort()
}

export function getAttributeValues(key: string): string[] {
  const allValues = products.map((product) => product.attributes?.[key]).filter(Boolean) as string[]
  return Array.from(new Set(allValues)).sort()
}

export function getCategoryDetails(): { name: string; slug: string; description: string; count: number }[] {
  const categoryCounts: { [key: string]: number } = {}

  products.forEach((product) => {
    categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1
  })

  return Object.entries(categoryCounts).map(([category, count]) => {
    const sampleProduct = products.find((p) => p.category === category)
    return {
      name: category,
      slug: category.toLowerCase().replace(/ /g, "-"),
      description: sampleProduct?.description || "Description not available",
      count: count,
    }
  })
}

export function getAllCategories(): string[] {
  return Array.from(new Set(products.map((product) => product.category)))
}
