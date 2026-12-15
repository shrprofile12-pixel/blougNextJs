"use client"

import React from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const CATEGORIES = [
  { label: "All Posts", href: "/blog" },
  { label: "Sports", href: "/blog?category=sports" },
  { label: "Food", href: "/blog?category=food" },
  { label: "Tech", href: "/blog?category=tech" },
  { label: "Lifestyle", href: "/blog?category=lifestyle" },
]

const Navbar = () => {
  return (
    <header className="border-b bg-gray-800 text-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-5xl font-bold leading-none tracking-tight">
          RUNTIME
        </Link>

        <div className="flex flex-wrap items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-medium leading-none transition-colors hover:text-sky-300"
          >
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 text-2xl font-medium leading-none transition-colors hover:text-sky-300 focus:outline-none data-[state=open]:text-sky-300"
              >
                <span>Category</span>
                <ChevronDown className="h-5 w-5 shrink-0" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-48">
              {CATEGORIES.map((category) => (
                <DropdownMenuItem
                  key={category.href}
                  asChild
                  className="cursor-pointer text-base transition-colors hover:bg-sky-100 hover:text-sky-900 focus:bg-sky-100 focus:text-sky-900 dark:hover:bg-sky-950 dark:hover:text-sky-200 dark:focus:bg-sky-950 dark:focus:text-sky-200"
                >
                  <Link href={category.href}>{category.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/#about"
            className="text-2xl font-medium leading-none transition-colors hover:text-sky-300"
          >
            About
          </Link>
        </div>

        <div className="flex items-center">
          <Button
            asChild
            variant="secondary"
            className="h-auto px-6 py-3 text-2xl font-medium leading-none"
          >
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar