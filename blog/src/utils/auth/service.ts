import type { LoginInput, ResetPasswordInput } from "./auth.schema"

interface ApiResponse {
  success: boolean
  message?: string
}

async function handleResponse(res: Response, fallbackError: string): Promise<ApiResponse> {
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    return { success: false, message: data.error || fallbackError }
  }
  return { success: true, message: data.message }
}

export const authService = {
  async login(payload: LoginInput): Promise<ApiResponse> {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    return handleResponse(res, "Invalid name or password.")
  },

  async sendOtp(email: string): Promise<ApiResponse> {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "SEND_OTP", email }),
    })
    return handleResponse(res, "Could not send OTP to this email.")
  },

  async resetPassword(email: string, payload: ResetPasswordInput): Promise<ApiResponse> {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "RESET_PASSWORD", email, ...payload }),
    })
    return handleResponse(res, "Invalid or expired OTP.")
  },
}