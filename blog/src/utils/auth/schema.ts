import { z } from "zod"

export const loginSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  password: z.string().min(5, "Password must be at least 5 characters"),
})

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
})

export const resetPasswordSchema = z.object({
  otp: z.string().trim().length(6, "OTP must be 6 digits"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
})

export type LoginInput = z.infer<typeof loginSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type AuthView = "LOGIN" | "FORGOT" | "VERIFY"