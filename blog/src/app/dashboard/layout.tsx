import type { Metadata } from "next"
import React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Create blog posts, manage users, and place images at Top, Center, or Bottom.",
}

export default function DashboardRouteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
        <SidebarInset className="bg-muted/40">
          <div className="flex justify-end border-b bg-background px-4 py-2">
            <ThemeToggle />
          </div>
          {children}
        </SidebarInset>
      </ThemeProvider>
    </SidebarProvider>
  )
}