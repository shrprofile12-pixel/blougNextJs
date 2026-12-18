import type {
  LoginInput,
  ResetPasswordInput,
  SignUpInput,
} from "./schema"

export interface ApiResponse {
  success: boolean
  message?: string
}

async function handleResponse(
  res: Response,
  fallbackError: string
): Promise<ApiResponse> {
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    return {
      success: false,
      message: typeof data.error === "string" ? data.error : fallbackError,
    }
  }
  return {
    success: true,
    message: typeof data.message === "string" ? data.message : undefined,
  }
}

export const authService = {
  async signup(payload: SignUpInput): Promise<ApiResponse> {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      return handleResponse(res, "Could not create account.")
    } catch {
      return { success: false, message: "Network error. Please try again." }
    }
  },

  async login(payload: LoginInput): Promise<ApiResponse> {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      return handleResponse(res, "Invalid name or password.")
    } catch {
      return { success: false, message: "Network error. Please try again." }
    }
  },

  async sendOtp(email: string): Promise<ApiResponse> {
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "SEND_OTP", email }),
      })
      return handleResponse(res, "Could not send OTP to this email.")
    } catch {
      return { success: false, message: "Network error. Please try again." }
    }
  },

  async resetPassword(
    email: string,
    payload: ResetPasswordInput
  ): Promise<ApiResponse> {
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "RESET_PASSWORD", email, ...payload }),
      })
      return handleResponse(res, "Invalid or expired OTP.")
    } catch {
      return { success: false, message: "Network error. Please try again." }
    }
  },
}