import type { SignUpPayload, SignUpResponse } from "./signup.types"

export async function signUpUser(payload: SignUpPayload): Promise<SignUpResponse> {
  const response = await fetch("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
    }),
  })

  const data: SignUpResponse = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || "Unable to create account. Please try again.")
  }

  return data
}