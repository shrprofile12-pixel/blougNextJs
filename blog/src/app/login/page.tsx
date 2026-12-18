"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "@/components/ui/password-input"

const loginPageSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
})

type LoginPageInput = z.infer<typeof loginPageSchema>

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-9.37z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.11C3.23 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.61H1.26A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.02-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.61l4.02 3.11c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  )
}

function getSafeRedirectTarget(rawTarget: string | null): string {
  if (!rawTarget) return "/"
  if (!rawTarget.startsWith("/") || rawTarget.startsWith("//")) return "/"
  if (rawTarget === "/admin" || rawTarget.startsWith("/admin/")) return "/"
  return rawTarget
}

export default function LoginPage() {
  const [errorMessage, setErrorMessage] = useState("")
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [redirectTo, setRedirectTo] = useState("/")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setRedirectTo(getSafeRedirectTarget(params.get("next") || params.get("callbackUrl")))

    const oauthError = params.get("error")
    if (oauthError) {
      const messages: Record<string, string> = {
        oauth_state: "Google sign-in expired or failed verification. Please try again.",
        oauth_config: "Google sign-in is not configured properly.",
        token_exchange: "Could not complete Google sign-in. Please try again.",
        userinfo: "Could not fetch your Google profile details.",
        unverified_email: "Your Google email address is not verified.",
      }
      setErrorMessage(messages[oauthError] || "Google sign-in failed. Please try again.")
    }
  }, [])

  const form = useForm<LoginPageInput>({
    resolver: zodResolver(loginPageSchema),
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = async (values: LoginPageInput) => {
    setErrorMessage("")

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrorMessage(data.error || "Invalid email or password.")
        return
      }

      window.location.replace(redirectTo)
    } catch {
      setErrorMessage("Network error. Please try again.")
    }
  }

  const handleGoogleLogin = () => {
    setIsGoogleLoading(true)
    const target = encodeURIComponent(redirectTo)
    window.location.href = `/api/auth/google?next=${target}`
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-12 text-zinc-900">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-zinc-900">
            RUNTIME
          </Link>
          <h1 className="mt-3 text-2xl font-bold text-zinc-900">Welcome back</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Sign in to continue reading or managing your stories.
          </p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {errorMessage}
          </div>
        )}

        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleLogin}
          disabled={isGoogleLoading || form.formState.isSubmitting}
          className="mb-5 flex w-full items-center justify-center gap-2.5 border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50"
        >
          {isGoogleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <GoogleIcon />
          )}
          <span>{isGoogleLoading ? "Redirecting to Google..." : "Continue with Google"}</span>
        </Button>

        <div className="relative mb-5">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-zinc-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-zinc-400">Or with email</span>
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-red-600">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <PasswordInput
            id="password"
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            error={form.formState.errors.password?.message}
            {...form.register("password")}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting || isGoogleLoading}
            className="w-full bg-zinc-900 text-white hover:bg-zinc-800"
          >
            {form.formState.isSubmitting ? "Signing in..." : "Log In"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-sky-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  )
}