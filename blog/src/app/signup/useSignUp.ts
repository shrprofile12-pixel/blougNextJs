"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { signUpSchema } from "./signup.schema"
import { signUpUser } from "./auth.service"
import type { SignUpFormValues } from "./signup.types"

export function useSignUp() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  })

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev)
  }

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null)

    try {
      await signUpUser({
        name: values.name,
        email: values.email,
        password: values.password,
      })
      router.push("/login")
      router.refresh()
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again."
      )
    }
  })

  return {
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    showPassword,
    serverError,
    togglePasswordVisibility,
    onSubmit,
  }
}