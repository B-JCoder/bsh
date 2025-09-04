"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/use-toast"
import type { Product } from "@/data/products"

// Define the form schemas for different product types
const digitalProductSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(5, { message: "Phone number is required" }),
})

const hardwareProductSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(5, { message: "Phone number is required" }),
  address: z.string().min(5, { message: "Delivery address is required" }),
  city: z.string().min(2, { message: "City is required" }),
  state: z.string().min(2, { message: "State/Province is required" }),
  postalCode: z.string().min(2, { message: "Postal code is required" }),
  country: z.string().min(2, { message: "Country is required" }),
  cashOnDelivery: z.boolean().default(false),
})

const softwareProductSchema = z.object({
  companyName: z.string().min(2, { message: "Company name is required" }),
  workEmail: z.string().email({ message: "Please enter a valid work email address" }),
  phone: z.string().min(5, { message: "Phone number is required" }),
  softwareType: z.string().min(2, { message: "Software type is required" }),
  description: z.string().optional(),
})

type DigitalProductFormValues = z.infer<typeof digitalProductSchema>
type HardwareProductFormValues = z.infer<typeof hardwareProductSchema>
type SoftwareProductFormValues = z.infer<typeof softwareProductSchema>

interface ProductPurchaseFormProps {
  product: Product
  onSuccess?: () => void
}

export function ProductPurchaseForm({ product, onSuccess }: ProductPurchaseFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Determine which form to show based on product category
  const isDigital = product.category === "digital" || product.category === "theme" || product.category === "plugin"
  const isHardware = product.category === "hardware"
  const isSoftware = product.category === "software"

  // Digital product form
  const digitalForm = useForm<DigitalProductFormValues>({
    resolver: zodResolver(digitalProductSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  })

  // Hardware product form
  const hardwareForm = useForm<HardwareProductFormValues>({
    resolver: zodResolver(hardwareProductSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      cashOnDelivery: false,
    },
  })

  // Software product form
  const softwareForm = useForm<SoftwareProductFormValues>({
    resolver: zodResolver(softwareProductSchema),
    defaultValues: {
      companyName: "",
      workEmail: "",
      phone: "",
      softwareType: "",
      description: "",
    },
  })

  // Form submission handlers
  const onDigitalSubmit = async (data: DigitalProductFormValues) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Purchase successful!",
        description: `Thank you for purchasing ${product.name}. We've sent the download link to your email.`,
      })

      digitalForm.reset()
      if (onSuccess) onSuccess()
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onHardwareSubmit = async (data: HardwareProductFormValues) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "Order placed successfully!",
        description: `Thank you for ordering ${product.name}. We'll deliver it to your address soon.`,
      })

      hardwareForm.reset()
      if (onSuccess) onSuccess()
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onSoftwareSubmit = async (data: SoftwareProductFormValues) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast({
        title: "License purchased successfully!",
        description: `Thank you for purchasing ${product.name}. We've sent the license key to your work email.`,
      })

      softwareForm.reset()
      if (onSuccess) onSuccess()
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render the appropriate form based on product type
  if (isDigital) {
    return (
      <Form {...digitalForm}>
        <form onSubmit={digitalForm.handleSubmit(onDigitalSubmit)} className="space-y-6">
          <FormField
            control={digitalForm.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={digitalForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={digitalForm.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+1 (555) 123-4567" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Processing..." : `Buy Now - $${product.price}`}
          </Button>
        </form>
      </Form>
    )
  }

  if (isHardware) {
    return (
      <Form {...hardwareForm}>
        <form onSubmit={hardwareForm.handleSubmit(onHardwareSubmit)} className="space-y-6">
          <FormField
            control={hardwareForm.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={hardwareForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={hardwareForm.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+1 (555) 123-4567" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={hardwareForm.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Delivery Address</FormLabel>
                <FormControl>
                  <Input placeholder="123 Main St, Apt 4B" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={hardwareForm.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="New York" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={hardwareForm.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State/Province</FormLabel>
                  <FormControl>
                    <Input placeholder="NY" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={hardwareForm.control}
              name="postalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Postal Code</FormLabel>
                  <FormControl>
                    <Input placeholder="10001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={hardwareForm.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="United States" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={hardwareForm.control}
            name="cashOnDelivery"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>Cash on Delivery</FormLabel>
                  <p className="text-sm text-muted-foreground">Pay when your order is delivered.</p>
                </div>
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Processing..." : `Buy Now - $${product.price}`}
          </Button>
        </form>
      </Form>
    )
  }

  if (isSoftware) {
    return (
      <Form {...softwareForm}>
        <form onSubmit={softwareForm.handleSubmit(onSoftwareSubmit)} className="space-y-6">
          <FormField
            control={softwareForm.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                  <Input placeholder="Acme Corporation" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={softwareForm.control}
            name="workEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Work Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@acme.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={softwareForm.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+1 (555) 123-4567" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={softwareForm.control}
            name="softwareType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Software Type</FormLabel>
                <FormControl>
                  <Input placeholder="CRM, ERP, etc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={softwareForm.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description (Optional)</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Please describe your specific requirements or use case..."
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Processing..." : `Buy Now - $${product.price}`}
          </Button>
        </form>
      </Form>
    )
  }

  // Fallback for unknown product types
  return (
    <div className="text-center py-8">
      <p className="text-muted-foreground">Purchase form not available for this product type.</p>
    </div>
  )
}
