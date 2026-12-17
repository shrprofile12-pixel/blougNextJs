"use client"

import React from "react"
import Link from "next/link"
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSignUp } from "./useSignUp"

export function SignUpForm() {
  const {
    register,
    errors,
    isSubmitting,
    showPassword,
    serverError,
    togglePasswordVisibility,
    onSubmit,
  } = useSignUp()

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
      <div className="mb-8 text-center">
        <Link
          href="/"
          className="text-3xl font-bold tracking-tight text-zinc-900"
        >
          RUNTIME
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900">
          Create an account
        </h1>
        <p className="mt-1.5 text-sm text-zinc-500">
          Sign up to get started with your account
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Full Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
              className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
              className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
              className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pr-10 pl-10 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.confirmPassword)}
              {...register("confirmPassword")}
              className="w-full rounded-lg border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
            />
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-11 w-full bg-sky-600 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Sign Up"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-sky-600 hover:text-sky-700 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  )
}