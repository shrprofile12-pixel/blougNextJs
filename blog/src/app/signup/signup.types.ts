export type SignUpPayload = {
  name: string
  email: string
  password: string
}

export type SignUpFormValues = SignUpPayload & {
  confirmPassword: string
}

export type SignUpResponse = {
  message?: string
  error?: string
  user?: {
    id: string
    name: string
    email: string
  }
}