"use client"

import React from "react"
import Link from "next/link"
import { ArrowUp } from "lucide-react"

const categoryColumns = [
  [
    { label: "Technology", href: "/category/technology" },
    { label: "Food", href: "/category/food" },
    { label: "Sports", href: "/category/sports" },
  ],
  [
    { label: "Lifestyle", href: "/category/lifestyle" },
    { label: "News", href: "/category/news" },
    { label: "Guides", href: "/category/guides" },
  ],
]

const siteLinkColumns = [
  [
    { label: "Latest Posts", href: "/" },
    { label: "Featured Stories", href: "/#featured" },
    { label: "Categories", href: "/#categories" },
  ],
  [
    { label: "Admin Dashboard", href: "/admin" },
    { label: "Create Account", href: "/sign-up" },
  ],
]

const bottomLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Ethics", href: "/ethics" },
]

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative w-full bg-[#0a3154] text-white">
      {/* UPPER FOOTER SECTION */}
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* LEFT COLUMN: BRAND + DESCRIPTION + SOCIAL ICONS */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-extrabold tracking-tight text-white uppercase"
            >
              RUNTIME
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-200">
              Modern digital publication covering technology, food culture,
              sports analysis, and everyday lifestyle stories.
            </p>

            {/* SQUARE WHITE SOCIAL BUTTONS */}
            <div className="mt-6 flex items-center gap-2.5">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center bg-white text-[#0a3154] transition-transform hover:-translate-y-0.5"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center bg-white text-[#0a3154] transition-transform hover:-translate-y-0.5"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center bg-white text-[#0a3154] transition-transform hover:-translate-y-0.5"
              >
                <svg
                  className="h-5 w-5 stroke-current"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center bg-white text-[#0a3154] transition-transform hover:-translate-y-0.5"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center bg-white text-[#0a3154] transition-transform hover:-translate-y-0.5"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* CENTER COLUMN: CATEGORIES (2 SUB-COLUMNS) */}
          <div className="md:col-span-4">
            <h3 className="text-lg font-bold tracking-wide text-white">
              Categories
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-6">
              {categoryColumns.map((col, colIndex) => (
                <ul key={colIndex} className="space-y-3.5 text-sm">
                  {col.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-slate-100 transition-colors hover:text-sky-300"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: SITE LINKS (2 SUB-COLUMNS) */}
          <div className="md:col-span-4">
            <h3 className="text-lg font-bold tracking-wide text-white">
              Site Links
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-6">
              {siteLinkColumns.map((col, colIndex) => (
                <ul key={colIndex} className="space-y-3.5 text-sm">
                  {col.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-slate-100 transition-colors hover:text-sky-300"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-4 text-xs text-slate-200 sm:flex-row sm:px-10">
          <p>© {new Date().getFullYear()} RUNTIME – All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-3 pr-10 sm:pr-12">
            {bottomLinks.map((link, index) => (
              <React.Fragment key={link.label}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-sky-300"
                >
                  {link.label}
                </Link>
                {index < bottomLinks.length - 1 && (
                  <span className="text-white/40">|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* SCROLL TO TOP BUTTON */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute right-4 bottom-3 flex h-10 w-10 items-center justify-center rounded-sm bg-zinc-100 text-zinc-700 shadow-md transition-colors hover:bg-white hover:text-zinc-900"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  )
}

export default Footer