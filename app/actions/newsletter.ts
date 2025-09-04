"use server"

import { z } from "zod"

// Form validation schema
const NewsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  gdprConsent: z
    .enum(["on"])
    .optional()
    .transform((val) => val === "on"),
})

type SubscribeResult = {
  success: boolean
  message: string
}

export async function subscribeToNewsletter(
  formData: FormData
): Promise<SubscribeResult> {
  try {
    // Extract data from form
    const email = formData.get("email")
    const gdprConsent = formData.get("gdprConsent")

    // Validate form data
    const result = NewsletterSchema.safeParse({ email, gdprConsent })

    if (!result.success) {
      // ✅ TypeScript now knows result.error exists here
      return {
        success: false,
        message: result.error.issues[0].message, // use `.issues` instead of `.errors`
      }
    }

    // Check for GDPR consent
    if (!result.data.gdprConsent) {
      return {
        success: false,
        message: "You must consent to data processing to subscribe.",
      }
    }

    console.log(
      `Newsletter subscription: ${result.data.email} (GDPR consent: ${result.data.gdprConsent})`
    )

    return {
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    }
  } catch (error) {
    console.error("Newsletter subscription error:", error)

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred",
    }
  }
}
