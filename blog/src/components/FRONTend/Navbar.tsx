"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ChevronDown,
  LayoutDashboard,
  Loader2,
  LogOut,
  Search,
  X,
} from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { label: "All Posts", sectionId: null, href: "/blog" },
  {
    label: "Technology",
    sectionId: "category-technology",
    href: "/#category-technology",
  },
  { label: "Food", sectionId: "category-food", href: "/#category-food" },
  {
    label: "Sports",
    sectionId: "category-sports",
    href: "/#category-sports",
  },
  {
    label: "Lifestyle",
    sectionId: "category-lifestyle",
    href: "/#category-lifestyle",
  },
]

type SearchResult = {
  id: string
  title: string
  slug: string
  category?: { name: string } | null
}

type SessionUser = {
  id?: string | number
  name: string
  email?: string
}

function getInitials(user: SessionUser) {
  const source = (user.email || user.name || "").trim()
  if (!source) return "U"

  if (source.includes("@")) {
    const localPart = source.split("@")[0].replace(/[^a-zA-Z0-9]/g, "")
    return localPart.slice(0, 2).toUpperCase() || "U"
  }

  const parts = source.split(/\s+/)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

function NavbarUserAvatar({ pathname }: { pathname: string }) {
  const router = useRouter()
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    setLoading(true)

    fetch("/api/auth/me", { cache: "no-store", credentials: "include" })
      .then((res) => (res.ok ? res.json() : { user: null }))
      .then((data) => {
        if (active) setUser(data?.user ?? null)
      })
      .catch(() => {
        if (active) setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [pathname])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", onDocClick)
    return () => document.removeEventListener("mousedown", onDocClick)
  }, [])

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)

    try {
      const res = await fetch("/api/auth/logout", {
        method: "POST",
        cache: "no-store",
        credentials: "include",
      })

      if (!res.ok) {
        console.error(
          `Logout failed with status: ${res.status}. Make sure src/app/api/auth/logout/route.ts exists.`
        )
        setLoggingOut(false)
        return
      }

      setUser(null)
      setMenuOpen(false)
      router.refresh()
      window.location.replace("/")
    } catch (err) {
      console.error("Logout request failed:", err)
      setLoggingOut(false)
    }
  }

  if (loading) {
    return <div className="h-10 w-10 animate-pulse rounded-full bg-gray-700/80" />
  }

  if (!user) {
    return (
      <Link
        href="/signup"
        className={cn(
          buttonVariants({ variant: "secondary" }),
          "h-auto shrink-0 px-5 py-2.5 text-lg font-medium leading-none sm:text-xl"
        )}
      >
        Sign Up
      </Link>
    )
  }

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label="Open user menu"
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-sky-500 text-sm font-bold text-gray-950 transition-opacity hover:opacity-90 focus:outline-none"
      >
        {getInitials(user)}
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-zinc-200 bg-white p-1.5 text-zinc-900 shadow-2xl"
        >
          <div className="border-b border-zinc-100 px-3 py-2">
            <p className="truncate text-sm font-semibold text-zinc-900">
              {user.email || user.name}
            </p>
            {user.email && user.name !== user.email && (
              <p className="truncate text-xs text-zinc-500">{user.name}</p>
            )}
          </div>

          <Link
            href="/dashboard"
            onClick={() => setMenuOpen(false)}
            className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </Link>

          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            <span>{loggingOut ? "Logging out..." : "Log out"}</span>
          </button>
        </div>
      )}
    </div>
  )
}

const Navbar = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchBoxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!searchOpen) return

    const timer = setTimeout(() => {
      inputRef.current?.focus()
    }, 50)

    return () => clearTimeout(timer)
  }, [searchOpen])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`)
        if (res.ok) {
          const data: SearchResult[] = await res.json()
          setResults(data)
        }
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleCategoryClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string | null,
    href: string
  ) => {
    if (!sectionId) return

    if (pathname === "/") {
      const targetEl = document.getElementById(sectionId)
      if (targetEl) {
        e.preventDefault()
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" })
        window.history.replaceState(null, "", href)
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    setSearchOpen(false)
    router.push(`/blog?search=${encodeURIComponent(trimmed)}`)
  }

  return (
    <header className="border-b border-gray-700 bg-gray-800 text-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="text-4xl font-bold leading-none tracking-tight sm:text-5xl"
        >
          RUNTIME
        </Link>

        <div className="flex flex-wrap items-center gap-6 lg:gap-8">
          <Link
            href="/"
            className="text-xl font-medium leading-none transition-colors hover:text-sky-300 sm:text-2xl"
          >
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex cursor-pointer items-center gap-1.5 text-xl font-medium leading-none transition-colors hover:text-sky-300 focus:outline-none data-[state=open]:text-sky-300 sm:text-2xl">
              <span>Category</span>
              <ChevronDown className="h-5 w-5 shrink-0" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-48">
              {CATEGORIES.map((category) => (
                <DropdownMenuItem
                  key={category.label}
                  className="p-0 text-base transition-colors hover:bg-sky-100 hover:text-sky-900 focus:bg-sky-100 focus:text-sky-900 dark:hover:bg-sky-950 dark:hover:text-sky-200 dark:focus:bg-sky-950 dark:focus:text-sky-200"
                >
                  <Link
                    href={category.href}
                    onClick={(e) =>
                      handleCategoryClick(e, category.sectionId, category.href)
                    }
                    className="block w-full cursor-pointer px-2 py-1.5"
                  >
                    {category.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/#about"
            className="text-xl font-medium leading-none transition-colors hover:text-sky-300 sm:text-2xl"
          >
            About
          </Link>
        </div>

        {/* RIGHT SIDE: AVATAR (OR SIGN UP) + ROUNDED SEARCH ICON BUTTON */}
        <div ref={searchBoxRef} className="relative flex items-center gap-3">
          <NavbarUserAvatar pathname={pathname} />

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Open search"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-sky-400/70 bg-gray-900 text-sky-300 transition-colors hover:border-sky-300 hover:bg-sky-400 hover:text-gray-950"
          >
            <Search className="h-5 w-5" />
          </button>

          {searchOpen && (
            <div className="absolute top-14 right-0 z-50 w-80 rounded-xl border border-zinc-200 bg-white p-3 text-zinc-900 shadow-2xl sm:w-96">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 focus-within:border-sky-600 focus-within:bg-white"
              >
                <Search className="h-4 w-4 shrink-0 text-zinc-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title or category..."
                  aria-label="Search blogs by title or category"
                  className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
                />
                {loading ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-sky-600" />
                ) : query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("")
                      setResults([])
                    }}
                    aria-label="Clear search"
                    className="text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                    className="text-zinc-400 hover:text-zinc-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </form>

              {query.trim() && (
                <div className="mt-2 max-h-72 overflow-y-auto rounded-lg border border-zinc-100">
                  {results.length === 0 ? (
                    <div className="p-4 text-center text-xs text-zinc-500">
                      No blogs found for &ldquo;{query}&rdquo;
                    </div>
                  ) : (
                    <ul className="divide-y divide-zinc-100">
                      {results.map((post) => (
                        <li key={post.id}>
                          <Link
                            href={`/blog/${post.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="block px-3.5 py-2.5 transition-colors hover:bg-zinc-50"
                          >
                            <span className="text-[11px] font-semibold text-sky-600 capitalize">
                              {post.category?.name || "General"}
                            </span>
                            <p className="line-clamp-1 text-sm font-medium text-zinc-900">
                              {post.title}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar