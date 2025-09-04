"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, ShoppingBag } from "lucide-react"
import Link from "next/link"

export default function ConfirmationPage() {
  const [orderNumber] = useState(`ORD-${Date.now().toString().slice(-6)}`)
  const [orderDate] = useState(new Date().toLocaleDateString())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="container max-w-3xl py-12 md:py-24 flex justify-center">
        <div className="animate-pulse space-y-4 w-full">
          <div className="h-8 bg-muted rounded w-1/3 mx-auto"></div>
          <div className="h-64 bg-muted rounded w-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-3xl py-12 md:py-24">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-8">
        <div className="rounded-full bg-green-100 p-3">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold">Order Confirmed!</h1>
        <p className="text-muted-foreground max-w-md">
          Thank you for your purchase. Your order has been confirmed and will be processed shortly.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="font-medium">{orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-medium">{orderDate}</p>
            </div>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Payment Method</p>
            <p className="font-medium">Direct Bank Transfer / PayPal</p>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Shipping Address</p>
            <p className="font-medium">
              123 Example Street
              <br />
              Cityville, State 12345
              <br />
              United States
            </p>
          </div>

          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Order Status</p>
            <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm inline-flex items-center">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Payment Confirmed
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href="/shop">
            <Button>
              <ShoppingBag className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </Link>
        </CardFooter>
      </Card>

      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">A confirmation email has been sent to your email address.</p>
        <p className="text-sm text-muted-foreground mt-1">
          If you have any questions about your order, please contact our customer support.
        </p>
      </div>
    </div>
  )
}
