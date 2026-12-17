"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  LayoutDashboard,
  PenSquare,
  FileText,
  SquarePen,
  Users,
  Settings,
  ExternalLink,
  LogOut,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

export type DashboardSection =
  | "create-blog"
  | "total-blogs"
  | "edit-blog"
  | "users"
  | "settings"

type DashboardSidebarProps = {
  activeSection: DashboardSection
  onSelectSection: (section: DashboardSection) => void
  totalUsers: number
  totalBlogs: number
}

export function DashboardSidebar({
  activeSection,
  onSelectSection,
  totalUsers,
  totalBlogs,
}: DashboardSidebarProps) {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
    } finally {
      setIsLoggingOut(false)
      router.push("/admin")
      router.refresh()
    }
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b px-3 py-3">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-5 w-5 shrink-0" />
          <span className="truncate text-base font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            Blog Studio
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeSection === "create-blog"}
                  tooltip="Create Blog"
                  onClick={() => onSelectSection("create-blog")}
                >
                  <PenSquare className="h-4 w-4" />
                  <span>Create Blog</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeSection === "total-blogs"}
                  tooltip="Total Blogs"
                  onClick={() => onSelectSection("total-blogs")}
                >
                  <FileText className="h-4 w-4" />
                  <span>Total Blogs</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>{totalBlogs}</SidebarMenuBadge>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeSection === "edit-blog"}
                  tooltip="Edit Blog"
                  onClick={() => onSelectSection("edit-blog")}
                >
                  <SquarePen className="h-4 w-4" />
                  <span>Edit Blog</span>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeSection === "users"}
                  tooltip="Total Users"
                  onClick={() => onSelectSection("users")}
                >
                  <Users className="h-4 w-4" />
                  <span>Total Users</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>{totalUsers}</SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="View Front Blog"
              render={<Link href="/blog" />}
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Front Blog</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={activeSection === "settings"}
              tooltip="Settings"
              onClick={() => onSelectSection("settings")}
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Logout"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}