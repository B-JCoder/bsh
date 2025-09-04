"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function ThemeTest() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <Card className="w-full max-w-md mx-auto my-8">
      <CardHeader>
        <CardTitle>Theme Test</CardTitle>
        <CardDescription>Current theme: {theme}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>If you can see this card with the current theme displayed, the theme system is working correctly.</p>
      </CardContent>
    </Card>
  )
}
