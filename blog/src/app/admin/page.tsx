"use client"

import Image from "next/image"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  type LoginInput,
  type ForgotPasswordInput,
  type ResetPasswordInput,
  type AuthView,
} from "../../utils/auth/schema"
import { authService } from "../../utils/auth/service"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { PasswordInput } from "../../components/ui/password-input"

const VIEW_CONTENT: Record<AuthView, { title: string; description: string }> = {
  LOGIN: {
    title: "LOGIN",
    description: "Enter your credentials to access the admin panel",
  },
  FORGOT: {
    title: "FORGOT PASSWORD",
    description: "Enter your registered email to receive a Brevo verification OTP",
  },
  VERIFY: {
    title: "VERIFY OTP",
    description: "Enter the 6-digit OTP and set your new password",
  },
}

export default function AdminLoginPage() {
  const router = useRouter()
  const [view, setView] = useState<AuthView>("LOGIN")
  const [recoveryEmail, setRecoveryEmail] = useState("")
  const [statusMessage, setStatusMessage] = useState("")
  const [isError, setIsError] = useState(false)

  const loginForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { name: "", password: "" },
  })

  const forgotForm = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })

  const resetForm = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { otp: "", newPassword: "", confirmPassword: "" },
  })

  const switchView = (nextView: AuthView, message = "", error = false) => {
    setStatusMessage(message)
    setIsError(error)
    setView(nextView)
  }

  const handleLogin = async (values: LoginInput) => {
    setStatusMessage("")
    setIsError(false)

    const result = await authService.login(values)
    if (result.success) {
      router.push("/dashboard")
      router.refresh()
      return
    }

    setIsError(true)
    setStatusMessage(result.message ?? "Login failed.")
  }

  const handleSendOtp = async (values: ForgotPasswordInput) => {
    setStatusMessage("")
    setIsError(false)

    const result = await authService.sendOtp(values.email)
    if (result.success) {
      setRecoveryEmail(values.email)
      switchView("VERIFY", result.message || "OTP sent to your email via Brevo.", false)
      return
    }

    setIsError(true)
    setStatusMessage(result.message ?? "Failed to send OTP.")
  }

  const handleResetPassword = async (values: ResetPasswordInput) => {
    if (!recoveryEmail) {
      switchView("FORGOT", "Please enter your email first to receive an OTP.", true)
      return
    }

    setStatusMessage("")
    setIsError(false)

    const result = await authService.resetPassword(recoveryEmail, values)
    if (result.success) {
      resetForm.reset()
      loginForm.reset({ name: loginForm.getValues("name"), password: "" })
      switchView("LOGIN", result.message || "Password updated. You can log in now.", false)
      return
    }

    setIsError(true)
    setStatusMessage(result.message ?? "Reset failed.")
  }

  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-gray-400 p-6">
      <div className="flex w-full max-w-4xl flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
        <div className="flex w-full justify-center md:w-1/2">
          <Image
            src="/admin.png"
            alt="Admin"
            width={360}
            height={420}
            priority
            className="rounded-xl object-cover shadow-md"
          />
        </div>

        <div className="w-full md:w-1/2">
          <Card className="w-full shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">{VIEW_CONTENT[view].title}</CardTitle>
              <CardDescription>{VIEW_CONTENT[view].description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {statusMessage && (
                <p
                  role="alert"
                  className={`rounded-md px-3 py-2 text-sm ${
                    isError
                      ? "bg-destructive/15 text-destructive"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {statusMessage}
                </p>
              )}

              {view === "LOGIN" && (
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      {...loginForm.register("name")}
                    />
                    {loginForm.formState.errors.name && (
                      <p className="text-xs text-destructive">
                        {loginForm.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <PasswordInput
                    id="password"
                    label="Password"
                    placeholder="Enter your password"
                    error={loginForm.formState.errors.password?.message}
                    rightLabelSlot={
                      <button
                        type="button"
                        onClick={() => switchView("FORGOT")}
                        className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        Forgot password?
                      </button>
                    }
                    {...loginForm.register("password")}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={loginForm.formState.isSubmitting}
                  >
                    {loginForm.formState.isSubmitting ? "Signing in..." : "Login"}
                  </Button>
                </form>
              )}

              {view === "FORGOT" && (
                <form onSubmit={forgotForm.handleSubmit(handleSendOtp)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@example.com"
                      {...forgotForm.register("email")}
                    />
                    {forgotForm.formState.errors.email && (
                      <p className="text-xs text-destructive">
                        {forgotForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={forgotForm.formState.isSubmitting}
                  >
                    {forgotForm.formState.isSubmitting ? "Sending OTP..." : "Send OTP"}
                  </Button>
                </form>
              )}

              {view === "VERIFY" && (
                <form onSubmit={resetForm.handleSubmit(handleResetPassword)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp">OTP Code</Label>
                    <Input
                      id="otp"
                      placeholder="6-digit code"
                      maxLength={6}
                      {...resetForm.register("otp")}
                    />
                    {resetForm.formState.errors.otp && (
                      <p className="text-xs text-destructive">
                        {resetForm.formState.errors.otp.message}
                      </p>
                    )}
                  </div>

                  <PasswordInput
                    id="newPassword"
                    label="New Password"
                    placeholder="Enter new password"
                    error={resetForm.formState.errors.newPassword?.message}
                    {...resetForm.register("newPassword")}
                  />

                  <PasswordInput
                    id="confirmPassword"
                    label="Confirm Password"
                    placeholder="Re-enter new password"
                    error={resetForm.formState.errors.confirmPassword?.message}
                    {...resetForm.register("confirmPassword")}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={resetForm.formState.isSubmitting}
                  >
                    {resetForm.formState.isSubmitting ? "Verifying..." : "Verify & Reset Password"}
                  </Button>
                </form>
              )}
            </CardContent>

            <CardFooter className="flex justify-between text-xs text-muted-foreground">
              <span>Blog Admin Dashboard</span>
              {view !== "LOGIN" && (
                <button
                  type="button"
                  onClick={() => switchView("LOGIN")}
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  Back to Login
                </button>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}