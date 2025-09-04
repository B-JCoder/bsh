"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { formatCurrency } from "@/lib/utils"
import { ShoppingBag, AlertCircle, CheckCircle2, Copy } from "lucide-react"
import Link from "next/link"
import { toast } from "@/components/ui/use-toast"

export default function PaymentPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()
  const searchParams = useSearchParams()
  const paymentMethod = searchParams.get("method") || "bank-transfer"

  const [isProcessing, setIsProcessing] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  // Bank transfer details
  const bankDetails = {
    bankName: "Example Bank",
    accountName: "Digital Agency Inc.",
    accountNumber: "1234567890",
    routingNumber: "987654321",
    swift: "EXAMPLEXXX",
    reference: `ORDER-${Date.now().toString().slice(-6)}`,
  }

  const handlePayment = () => {
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setIsCompleted(true)
      clearCart() // Clear the cart after successful payment
    }, 2000)
  }

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: "The information has been copied to your clipboard.",
    })
  }

  // Redirect to confirmation page after payment is completed
  useEffect(() => {
    if (isCompleted) {
      const timer = setTimeout(() => {
        router.push("/checkout/confirmation")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isCompleted, router])

  if (items.length === 0 && !isCompleted) {
    return (
      <div className="container max-w-6xl py-12 md:py-24">
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <div className="rounded-full bg-muted p-6">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Your cart is empty</h1>
            <p className="text-muted-foreground">You need to add products to your cart before proceeding to payment.</p>
          </div>
          <Link href="/shop">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-6xl py-12 md:py-24">
      <h1 className="text-3xl font-bold mb-8">Payment</h1>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          {isCompleted ? (
            <Card className="border-green-500">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                  <div className="rounded-full bg-green-100 p-3">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold">Payment Successful!</h2>
                    <p className="text-muted-foreground">
                      Thank you for your purchase. Your order has been processed successfully.
                    </p>
                    <p className="text-muted-foreground">Redirecting to order confirmation...</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : paymentMethod === "bank-transfer" ? (
            <Card>
              <CardHeader>
                <CardTitle>Direct Bank Transfer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Important</AlertTitle>
                  <AlertDescription>
                    Please make the payment to the bank account below. Your order will be processed once the payment is
                    confirmed.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4 bg-muted p-4 rounded-md">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Bank Name:</span>
                    <div className="flex items-center">
                      <span>{bankDetails.bankName}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.bankName)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy bank name</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Account Name:</span>
                    <div className="flex items-center">
                      <span>{bankDetails.accountName}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.accountName)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy account name</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Account Number:</span>
                    <div className="flex items-center">
                      <span>{bankDetails.accountNumber}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.accountNumber)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy account number</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Routing Number:</span>
                    <div className="flex items-center">
                      <span>{bankDetails.routingNumber}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.routingNumber)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy routing number</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">SWIFT/BIC:</span>
                    <div className="flex items-center">
                      <span>{bankDetails.swift}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.swift)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy SWIFT code</span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-medium">Payment Reference:</span>
                    <div className="flex items-center">
                      <span className="font-bold">{bankDetails.reference}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 ml-2"
                        onClick={() => handleCopyToClipboard(bankDetails.reference)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy reference</span>
                      </Button>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  After making the payment, please click the "Complete Order" button below to finalize your purchase. We
                  will process your order as soon as we confirm the payment.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Link href="/checkout">
                  <Button variant="outline">Back</Button>
                </Link>
                <Button onClick={handlePayment} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Complete Order"}
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>PayPal Payment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>PayPal Integration</AlertTitle>
                  <AlertDescription>
                    In a real application, this would redirect to PayPal for payment processing. For this demo, we'll
                    simulate the payment process.
                  </AlertDescription>
                </Alert>

                <div className="flex justify-center py-8">
                  <div className="bg-[#0070ba] text-white py-3 px-6 rounded-md font-bold text-lg flex items-center">
                    Pay<span className="text-[#0070ba] bg-white rounded-sm px-1 ml-1">Pal</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground text-center">
                  Click the "Pay with PayPal" button below to proceed with your payment.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Link href="/checkout">
                  <Button variant="outline">Back</Button>
                </Link>
                <Button onClick={handlePayment} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Pay with PayPal"}
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>

        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>{formatCurrency(subtotal * 0.1)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>{formatCurrency(subtotal * 1.1)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
