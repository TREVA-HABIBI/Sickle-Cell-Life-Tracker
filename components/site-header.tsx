"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, Heart, Home, ClipboardList, Calculator, HelpCircle, Users, Info, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/screening", label: "Start Screening", icon: ClipboardList },
  { href: "/how-it-works", label: "How It Works", icon: HelpCircle },
  { href: "/calculator", label: "Calculator", icon: Calculator },
  { href: "/testing", label: "Find Testing", icon: Heart },
  { href: "/counseling", label: "Counseling", icon: MessageCircle },
  { href: "/community", label: "Community", icon: Users },
  { href: "/about", label: "About", icon: Info },
]

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Disclaimer banner */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-1.5 px-4 leading-snug">
        This is a screening tool for educational purposes only. It does not replace professional medical advice.
      </div>

      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen?.(false)}>
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-sm text-foreground leading-none block">Sickle Cell</span>
              <span className="text-xs text-muted-foreground leading-none">Life Tracker</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <nav className="lg:hidden border-t border-border bg-card">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                  <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen?.(false)}
                  className={cn(
                    "flex items-center gap-3 px-6 py-3.5 text-sm font-medium border-b border-border transition-colors",
                    pathname === item.href
                      ? "bg-secondary text-primary"
                      : "text-foreground hover:bg-secondary/50"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        )}
      </header>
    </>
  )
}
